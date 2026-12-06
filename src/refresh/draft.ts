/**
 * Drafting, kept separate from extraction. A drafter sees evidence records and
 * calculations and returns a `DraftOutput`: text plus the IDs it relies on, or
 * "insufficient_evidence". It never returns excerpts; `buildCandidate`
 * resolves those from the evidence records in code.
 *
 * The drafter here is a deterministic template, so the replay and its tests
 * need no model or API key. A model-based drafter could replace it as long as
 * its output passes `validateDraftOutput` (same schema, known IDs only); the
 * verifier then treats its text exactly like the template's.
 */
import type { Source } from "../data/types";
import { CHANGE_WORDS, directionOf } from "./claims.ts";
import { formatLongDate, ORDINALS } from "./extract.ts";
import type { StoredDocument } from "./fixtures.ts";
import {
  REFRESH_FIELDS,
  type Calculation,
  type CandidateField,
  type DraftField,
  type DraftOutput,
  type EvidenceRecord,
  type FilingRef,
  type RefreshCandidate,
  type RefreshField,
} from "./types.ts";

export const TEMPLATE_DRAFTER = "isrg-release-template@1";

export interface DraftInput {
  ticker: string;
  filing: FilingRef;
  evidence: EvidenceRecord[];
  calculations: Calculation[];
}

export type Drafter = (input: DraftInput) => DraftOutput;

/** Deterministic template drafter for Intuitive Surgical's key metric and recent development. */
export const templateDrafter: Drafter = ({ ticker, filing, evidence, calculations }) => {
  const ev = new Map(evidence.map((e) => [e.id, e]));
  const calc = new Map(calculations.map((c) => [c.id, c]));
  const val = (id: string, key: string) => ev.get(id)?.values[key]?.display;
  const has = (...ids: string[]) => ids.every((id) => ev.has(id) || calc.has(id));
  const fields: DraftField[] = [];

  const add = (field: RefreshField, needs: string[], text: () => string) => {
    if (has(...needs)) fields.push({ field, status: "drafted", text: text(), evidenceIds: needs });
    else
      fields.push({
        field,
        status: "insufficient_evidence",
        reason: `Missing evidence: ${needs.filter((id) => !has(id)).join(", ")}`,
        evidenceIds: needs.filter((id) => has(id)),
      });
  };

  const { quarter, year, end } = filing.period;
  const ordinal = ORDINALS[quarter - 1];

  add("metric.value", ["E-procedures"], () => `${val("E-procedures", "worldwide")}%`);
  add(
    "metric.headline",
    ["E-procedures"],
    () => `Procedures performed on Intuitive's systems grew about ${val("E-procedures", "worldwide")}% from a year earlier.`,
  );
  add("metric.period", ["E-dateline"], () => `${ordinal} quarter of ${year}: the three months ended ${formatLongDate(end)}`);
  add(
    "metric.context",
    ["E-procedures"],
    () => `Da Vinci procedures grew about ${val("E-procedures", "daVinci")}%, and Ion procedures about ${val("E-procedures", "ion")}%.`,
  );
  add(
    "metric.whyItMatters",
    ["E-instruments-revenue", "E-procedure-outlook"],
    () =>
      `In the same quarter, instruments and accessories revenue rose ${val("E-instruments-revenue", "growth")}% to $${val("E-instruments-revenue", "current")} billion, which Intuitive attributes primarily to procedure growth. For all of ${year} it expects worldwide da Vinci procedures to grow about ${val("E-procedure-outlook", "low")}% to ${val("E-procedure-outlook", "high")}%.`,
  );

  const published = ev.get("E-dateline")?.values.published;
  add("update.publishedDate", ["E-dateline"], () => new Date(published!.value).toISOString().slice(0, 10));
  add("update.headline", ["E-dateline"], () => `${ordinal}-quarter ${year} results`);

  // Revenue growth comes from Company Facts when the 10-Q is filed, cross-checked against the release; otherwise from the release alone.
  const growthIds = has("C-revenue-growth")
    ? ["C-revenue-growth", "F-revenue-current", "F-revenue-prior-year"]
    : [];
  const epsIds = has("F-eps-current", "F-eps-prior-year") ? ["F-eps-current", "F-eps-prior-year"] : [];
  add("update.whatHappened", ["E-dateline", "E-revenue", ...growthIds, "E-placements", "E-gaap-eps", ...epsIds], () => {
    const growth = growthIds.length ? calc.get("C-revenue-growth")!.display : `${val("E-revenue", "growth")}%`;
    const revenue = ev.get("E-revenue")!.values;
    const placed = ev.get("E-placements")!.values;
    const eps = ev.get("E-gaap-eps")!.values;
    // Every direction word is derived from the current and prior-year values, the same way the verifier derives it.
    const revenueDir = directionOf(revenue.current.value, revenue.prior.value);
    const placedDir = directionOf(placed.current.value, placed.prior.value);
    const epsDir = directionOf(eps.current.value, eps.prior.value);
    const revenueClause =
      revenueDir === "unchanged"
        ? `revenue ${CHANGE_WORDS.revenue.unchanged} at $${revenue.current.display} billion`
        : `revenue ${CHANGE_WORDS.revenue[revenueDir]} ${growth} to $${revenue.current.display} billion`;
    const epsClause =
      epsDir === "unchanged"
        ? `GAAP earnings ${CHANGE_WORDS.earnings.unchanged} at $${eps.current.display} per diluted share`
        : `GAAP earnings ${CHANGE_WORDS.earnings[epsDir]} to $${eps.current.display} per diluted share from $${eps.prior.display}`;
    return (
      `For the quarter ended ${formatLongDate(end)}, ${revenueClause}, ` +
      `and Intuitive placed ${placed.current.display} da Vinci systems, ${CHANGE_WORDS.placements[placedDir]} from ${placed.prior.display} a year earlier. ` +
      `${epsClause}.`
    );
  });

  // "Why look closer" is only drafted from something the release itself flags: a one-time charge, or the GAAP/non-GAAP gap.
  if (has("E-settlement-charge", "E-settlement-approval", "E-non-gaap-eps")) {
    add(
      "update.whyInvestigate",
      ["E-settlement-charge", "E-settlement-approval", "E-non-gaap-eps"],
      () => {
        const ng = ev.get("E-non-gaap-eps")!.values;
        const dir = directionOf(ng.current.value, ng.prior.value);
        const change =
          dir === "unchanged"
            ? `${CHANGE_WORDS.earnings.unchanged} at $${ng.current.display}`
            : `${CHANGE_WORDS.earnings[dir]} to $${ng.current.display} from $${ng.prior.display}`;
        return `GAAP earnings include a $${val("E-settlement-charge", "preTaxCharge")} million pre-tax charge to settle antitrust class action litigation, $${val("E-settlement-charge", "perShare")} per diluted share after tax, and the settlement still needs court approval. Excluding that and other items, non-GAAP earnings ${change}.`;
      },
    );
  } else {
    add(
      "update.whyInvestigate",
      ["E-non-gaap-eps", "E-gaap-eps", "E-non-gaap-reconciliation"],
      () =>
        `Non-GAAP earnings were $${val("E-non-gaap-eps", "current")} per diluted share, compared with $${val("E-non-gaap-eps", "prior")} a year earlier, against GAAP earnings of $${val("E-gaap-eps", "current")}. The reconciliation at the end of the release shows which items Intuitive excludes.`,
    );
  }

  return { ticker, accession: filing.accession, fields };
};

/**
 * Checks a drafter's output against the schema: every refresh field exactly
 * once, a known status, only known evidence or calculation IDs, and at least
 * one citation for drafted text. Returns the problems found (empty if valid).
 * This is what would stop a model inventing an evidence ID.
 */
export function validateDraftOutput(
  output: unknown,
  knownIds: ReadonlySet<string>,
  /** True when checking an assembled candidate, whose fields carry citations resolved by code. */
  { resolved = false }: { resolved?: boolean } = {},
): string[] {
  const errors: string[] = [];
  if (typeof output !== "object" || output === null) return ["output is not an object"];
  const o = output as Record<string, unknown>;
  if (typeof o.ticker !== "string") errors.push("ticker must be a string");
  if (typeof o.accession !== "string") errors.push("accession must be a string");
  if (!Array.isArray(o.fields)) return [...errors, "fields must be an array"];
  const seen = new Set<string>();
  for (const [i, raw] of o.fields.entries()) {
    const f = raw as Record<string, unknown>;
    const at = `fields[${i}]`;
    // A drafter may not supply excerpts or citations of its own: code resolves them from the evidence records.
    const allowed = new Set(["field", "status", "text", "reason", "evidenceIds", ...(resolved ? ["citations"] : [])]);
    for (const key of Object.keys(f ?? {})) if (!allowed.has(key)) errors.push(`${at}: unexpected property "${key}"`);
    if (!REFRESH_FIELDS.includes(f?.field as RefreshField)) {
      errors.push(`${at}: unknown field "${String(f?.field)}"`);
      continue;
    }
    if (seen.has(f.field as string)) errors.push(`${at}: duplicate field "${String(f.field)}"`);
    seen.add(f.field as string);
    if (!Array.isArray(f.evidenceIds) || f.evidenceIds.some((id) => typeof id !== "string")) {
      errors.push(`${at}: evidenceIds must be an array of IDs`);
      continue;
    }
    for (const id of f.evidenceIds as string[]) if (!knownIds.has(id)) errors.push(`${at}: unknown evidence ID "${id}"`);
    if (f.status === "drafted") {
      if (typeof f.text !== "string" || f.text.trim() === "") errors.push(`${at}: drafted text is empty`);
      if ((f.evidenceIds as string[]).length === 0) errors.push(`${at}: drafted text cites no evidence`);
    } else if (f.status === "insufficient_evidence") {
      if (typeof f.reason !== "string" || f.reason.trim() === "") errors.push(`${at}: insufficient_evidence needs a reason`);
    } else {
      errors.push(`${at}: unknown status "${String(f.status)}"`);
    }
  }
  for (const field of REFRESH_FIELDS) if (!seen.has(field)) errors.push(`missing field "${field}"`);
  return errors;
}

/** The text that stands in for a calculation when it's cited, built from its recorded inputs. */
export function describeCalculation(c: Calculation): string {
  const fmt = (n: number) => n.toLocaleString("en-US");
  const inputs = c.inputs.map((i) => fmt(i.value));
  const formula =
    c.kind === "growth-percent"
      ? `(${inputs[0]} − ${inputs[1]}) ÷ ${inputs[1]} = ${(c.result * 100).toFixed(2)}%`
      : `${inputs[0]} ÷ 1,000,000,000 = ${c.result.toFixed(4)}`;
  return `${c.description}: ${formula}, shown as ${c.display}`;
}

/** Resolves each cited ID to its excerpt, in code. Unknown IDs resolve to nothing and fail verification. */
export function resolveCitations(
  fields: DraftField[],
  evidence: EvidenceRecord[],
  calculations: Calculation[],
): CandidateField[] {
  const ev = new Map(evidence.map((e) => [e.id, e.excerpt]));
  const calc = new Map(calculations.map((c) => [c.id, describeCalculation(c)]));
  return fields.map((f) => ({
    ...f,
    citations: f.evidenceIds.flatMap((id) => {
      const excerpt = ev.get(id) ?? calc.get(id);
      return excerpt === undefined ? [] : [{ id, excerpt }];
    }),
  }));
}

function sourceFor(doc: StoredDocument, published: string, sections: string[]): Source {
  return {
    title: doc.spec.title,
    publisher: doc.spec.publisher,
    url: doc.spec.url,
    publishedDate: published,
    location: [...new Set(sections)].join("; "),
  };
}

/** Assembles a candidate from extracted evidence and a drafter's output. */
export function assembleCandidate(
  doc: StoredDocument,
  input: DraftInput,
  draft: DraftOutput,
  drafter: string,
): RefreshCandidate {
  const ev = new Map(input.evidence.map((e) => [e.id, e]));
  const sectionsFor = (prefix: "metric." | "update.") =>
    draft.fields
      .filter((f) => f.field.startsWith(prefix))
      .flatMap((f) => f.evidenceIds)
      .map((id) => ev.get(id))
      .filter((e): e is EvidenceRecord => !!e && e.sourceKind === "filing-document" && e.topic !== "dateline")
      .map((e) => e.section);
  const published = new Date(ev.get("E-dateline")?.values.published.value ?? Date.parse(input.filing.filed))
    .toISOString()
    .slice(0, 10);

  return {
    kind: "refresh-candidate",
    schemaVersion: 1,
    ticker: input.ticker,
    filing: input.filing,
    drafter,
    fields: resolveCitations(draft.fields, input.evidence, input.calculations),
    sources: {
      metric: sourceFor(doc, published, sectionsFor("metric.")),
      update: sourceFor(doc, published, sectionsFor("update.")),
    },
    evidence: input.evidence,
    calculations: input.calculations,
  };
}
