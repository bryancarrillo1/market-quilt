/**
 * The refresh pipeline for one stored filing: extract evidence (code) → draft
 * (template or any drafter that fits the schema) → assemble a candidate with
 * excerpts resolved in code → verify against the stored filings.
 */
import {
  assembleCandidate,
  templateDrafter,
  TEMPLATE_DRAFTER,
  validateDraftOutput,
  type Drafter,
  type DraftInput,
} from "./draft.ts";
import { calculate, documentPeriod, extractCompanyFacts, extractRelease } from "./extract.ts";
import type { FixtureStore } from "./fixtures.ts";
import type { EvidenceRecord, RefreshCandidate, VerificationReport } from "./types.ts";
import { verifyCandidate } from "./verify.ts";

export interface BuildOptions {
  drafter?: Drafter;
  drafterName?: string;
  /** Lets a test swap in different evidence (e.g. the wrong-period regression case). */
  editEvidence?: (evidence: EvidenceRecord[]) => EvidenceRecord[];
}

/** A drafter returned output outside the schema (e.g. an invented evidence ID). Nothing is assembled from it. */
export class DraftSchemaError extends Error {
  readonly problems: string[];
  constructor(problems: string[]) {
    super(`Draft rejected: ${problems.join("; ")}`);
    this.problems = problems;
  }
}

export function draftInputFor(store: FixtureStore, documentKey: string): DraftInput {
  const doc = store.documents.get(documentKey);
  if (!doc) throw new Error(`No stored document "${documentKey}"`);
  const own = documentPeriod(doc);
  if (!own) throw new Error(`${documentKey}: no reporting period found in the dateline`);
  const evidence = [...extractRelease(doc), ...extractCompanyFacts(store.companyFacts, doc.spec.cik, own.period)];
  return {
    ticker: doc.spec.ticker,
    filing: {
      cik: doc.spec.cik,
      accession: doc.spec.accession,
      form: doc.spec.form,
      exhibit: doc.spec.exhibit,
      documentUrl: doc.spec.url,
      documentKey: doc.spec.key,
      filed: doc.spec.filed,
      period: own.period,
    },
    evidence,
    calculations: calculate(evidence),
  };
}

export function buildCandidate(store: FixtureStore, documentKey: string, options: BuildOptions = {}): RefreshCandidate {
  const base = draftInputFor(store, documentKey);
  const evidence = options.editEvidence ? options.editEvidence(base.evidence) : base.evidence;
  const input: DraftInput = { ...base, evidence, calculations: options.editEvidence ? calculate(evidence) : base.calculations };
  const drafter = options.drafter ?? templateDrafter;
  const draft = drafter(input);
  const knownIds = new Set([...input.evidence.map((e) => e.id), ...input.calculations.map((c) => c.id)]);
  const problems = validateDraftOutput(draft, knownIds);
  if (problems.length > 0) throw new DraftSchemaError(problems);
  return assembleCandidate(store.documents.get(documentKey)!, input, draft, options.drafterName ?? TEMPLATE_DRAFTER);
}

export function buildAndVerify(
  store: FixtureStore,
  documentKey: string,
  options: BuildOptions = {},
): { candidate: RefreshCandidate; verification: VerificationReport } {
  const candidate = buildCandidate(store, documentKey, options);
  return { candidate, verification: verifyCandidate(candidate, store) };
}

/**
 * The regression case: the Q2 2026 release's real procedure-growth sentence
 * ("grew approximately 16% compared with the second quarter of 2025"),
 * labelled as third-quarter 2026 evidence and fed into the Q3 draft. It must
 * fail verification on its period.
 */
export function wrongPeriodCase(store: FixtureStore) {
  const q2 = draftInputFor(store, "isrg-2026-q2-release").evidence.find((e) => e.id === "E-procedures");
  if (!q2) throw new Error("Q2 procedures evidence not found");
  return buildAndVerify(store, "isrg-2026-q3-release", {
    editEvidence: (evidence) =>
      evidence.map((e) => (e.id === "E-procedures" ? { ...q2, period: e.period } : e)),
  });
}
