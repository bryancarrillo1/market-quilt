/**
 * Types for the auditable filing refresh (prototype).
 *
 * Flow: stored filings → evidence records (extraction, code only) → a draft
 * that cites evidence IDs (drafting) → a candidate whose excerpts are resolved
 * from the evidence records in code → verification → human approval tied to the
 * candidate's exact revision → the publishing gate.
 *
 * No runtime dependencies, so it can be imported anywhere.
 */
import type { Source } from "../data/types";

/** A fiscal quarter, e.g. { year: 2026, quarter: 3 } for the three months ended September 30, 2026. */
export interface QuarterPeriod {
  kind: "quarter";
  year: number;
  quarter: 1 | 2 | 3 | 4;
  /** ISO dates. */
  start: string;
  end: string;
}

/** A full-year outlook, e.g. guidance for 2026. */
export interface OutlookPeriod {
  kind: "full-year-outlook";
  year: number;
}

export type EvidencePeriod = QuarterPeriod | OutlookPeriod;

/** How a figure is measured, so the verifier can find it in the excerpt with its unit. */
export type UnitKind =
  | "percent"
  | "usd-billions"
  | "usd-millions"
  | "usd-per-diluted-share"
  | "usd"
  | "count"
  | "date";

/** GAAP and non-GAAP figures must never be mixed up; operating figures (procedures, placements) are neither. */
export type AccountingBasis = "GAAP" | "non-GAAP" | "operating" | "not-applicable";

/**
 * Which period a value describes. A release sentence such as "$1.49 per
 * diluted share, compared with $1.95" holds both, so each value carries its
 * own role and drafted text is checked against it.
 */
export type ValueRole = "current" | "prior-year" | "outlook-low" | "outlook-high";

export interface EvidenceValue {
  value: number;
  unit: UnitKind;
  /** What the value measures, e.g. "eps.gaap" or "revenue". The same metric from two sources shares a name. */
  metric: string;
  role: ValueRole;
  /** How the figure appears in the excerpt, e.g. "15" for "15%", "3.05" for "$3.05 billion". */
  display: string;
}

/**
 * One piece of evidence, pulled from a stored filing by code. Everything a
 * reviewer needs to find it again: the filing, the document, the section or
 * table, the period, units, accounting basis and the exact excerpt.
 */
export interface EvidenceRecord {
  id: string;
  /** What this evidence is about, e.g. "procedures" or "revenue". */
  topic: string;
  sourceKind: "filing-document" | "company-facts";
  cik: string;
  /** SEC accession number of the filing the figure comes from. */
  accession: string;
  form: string;
  /** The URL of the exact document (or the Company Facts API URL). */
  documentUrl: string;
  /** Key of the stored copy under fixtures/sec. */
  documentKey: string;
  /** Section heading or table in the document, or the XBRL concept for Company Facts. */
  section: string;
  period: EvidencePeriod;
  /** Whether this is the filing's own period, the year-earlier comparison, or guidance. */
  role: "current" | "prior-year" | "outlook";
  basis: AccountingBasis;
  /** The exact text from the document (or the exact Company Facts JSON object). */
  excerpt: string;
  values: Record<string, EvidenceValue>;
}

/** A value derived in code, with its inputs recorded so it can be recomputed. */
export interface Calculation {
  id: string;
  kind: "growth-percent" | "millions-to-billions";
  /** What the result measures, and for which period, like an evidence value. */
  metric: string;
  role: ValueRole;
  description: string;
  inputs: { evidenceId: string; valueKey: string; value: number }[];
  /** Unrounded result. */
  result: number;
  /** As shown in the draft, e.g. "22%" or "3.05". */
  display: string;
  /** A figure the document states directly that the result must agree with. */
  crossCheck?: { evidenceId: string; valueKey: string };
}

/** The fields a refresh may change: the key metric and the recent development. Nothing else. */
export const REFRESH_FIELDS = [
  "metric.value",
  "metric.headline",
  "metric.period",
  "metric.context",
  "metric.whyItMatters",
  "update.publishedDate",
  "update.headline",
  "update.whatHappened",
  "update.whyInvestigate",
] as const;
export type RefreshField = (typeof REFRESH_FIELDS)[number];

/**
 * What a drafter returns. Deliberately narrow, so a model could fill it too:
 * text plus the evidence and calculation IDs it relies on, or an explicit
 * "insufficient_evidence" state. Drafters never return excerpts; code
 * resolves those from the evidence records.
 */
export type DraftField =
  | { field: RefreshField; status: "drafted"; text: string; evidenceIds: string[] }
  | { field: RefreshField; status: "insufficient_evidence"; reason: string; evidenceIds: string[] };

export interface DraftOutput {
  ticker: string;
  accession: string;
  fields: DraftField[];
}

/** A drafted field with the excerpts it cites, resolved from the evidence records by code. */
export type CandidateField = DraftField & {
  citations: { id: string; excerpt: string }[];
};

export interface FilingRef {
  cik: string;
  accession: string;
  form: string;
  exhibit: string;
  documentUrl: string;
  documentKey: string;
  filed: string;
  period: QuarterPeriod;
}

/** A proposed change, kept outside the published catalog until approved. */
export interface RefreshCandidate {
  kind: "refresh-candidate";
  schemaVersion: 1;
  ticker: string;
  filing: FilingRef;
  drafter: string;
  fields: CandidateField[];
  /** Sources the brief will show, built from the filing in code. */
  sources: { metric: Source; update: Source };
  evidence: EvidenceRecord[];
  calculations: Calculation[];
}

export type CheckName =
  | "fixture-integrity"
  | "excerpt"
  | "section"
  | "period"
  | "units"
  | "basis"
  | "calculation"
  | "schema"
  | "traceability"
  | "binding"
  | "completeness";

export interface CheckResult {
  check: CheckName;
  /** Evidence ID, calculation ID or field name the check is about. */
  target: string;
  ok: boolean;
  detail: string;
}

export interface VerificationReport {
  kind: "refresh-verification";
  ticker: string;
  /** The candidate revision these results apply to. */
  revision: string;
  passed: boolean;
  checks: CheckResult[];
}

/** A person's explicit approval of one exact candidate revision. */
export interface RefreshApproval {
  kind: "refresh-approval";
  ticker: string;
  accession: string;
  revision: string;
  reviewer: string;
  /** ISO date; becomes the brief's `lastReviewed` when the refresh is applied. */
  approvedOn: string;
  note?: string;
}

/** Everything the publishing side needs to decide whether to apply a refresh. */
export interface RefreshRecord {
  candidate: RefreshCandidate;
  verification: VerificationReport;
  approval: RefreshApproval | null;
}
