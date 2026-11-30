/**
 * Editorial data model.
 *
 * Every claim on a brief is a `Sourced<T>`: either a verified value that
 * carries its primary source, or an explicit unavailable state with a reason.
 * A brief cannot render a metric, event or risk without a source.
 */

export type CategoryId = "technology" | "retail" | "payments";

export interface Category {
  id: CategoryId;
  name: string;
  /** One plain-language sentence that helps a beginner choose where to start. */
  description: string;
}

export interface Source {
  /** Exact title of the document as published. */
  title: string;
  /** Who published it and what kind of document it is. */
  publisher: string;
  url: string;
  /** ISO date (YYYY-MM-DD) the document was published or filed. */
  publishedDate: string;
  /** Where in the document the claim is supported, e.g. "Item 1A. Risk Factors". */
  location?: string;
}

export interface Unavailable {
  status: "unavailable";
  /** Shown to readers, e.g. "Brief in progress". */
  reason: string;
}

export type Verified<T> = { status: "verified" } & T;
export type Sourced<T> = Verified<T> | Unavailable;

export interface Term {
  term: string;
  definition: string;
}

export interface MoneyExplainer {
  /** Two or three plain-language sentences or short paragraphs. */
  paragraphs: string[];
  /** Unfamiliar terms used above, defined in plain language. */
  terms: Term[];
  source: Source;
}

export interface Metric {
  /** The metric's exact name as the source labels it. */
  name: string;
  /** A short label readers can scan, e.g. "Comparable sales". */
  shortName: string;
  /** Plain-language lead sentence that includes the value. */
  headline: string;
  /** Neutral explanation of what the number does and doesn't tell you. */
  howToRead: string;
  value: string;
  units: string;
  period: string;
  /** Optional extra figure from the same source that puts the value in context. */
  context?: string;
  /** Label for `context` in the details list, e.g. "Before adjustments". Defaults to "Context". */
  contextLabel?: string;
  whyItMatters: string;
  source: Source;
}

export interface CompanyUpdate {
  publishedDate: string;
  headline: string;
  whatHappened: string;
  whyInvestigate: string;
  source: Source;
  /** Other documents that support part of the update, e.g. a filing behind "why look closer". */
  additionalSources?: Source[];
}

export interface Risk {
  /** The risk factor heading, verbatim from the filing. */
  heading: string;
  summary: string;
  source: Source;
}

export interface NextQuestion {
  question: string;
  howToStart: string;
  /** Optional follow-up that introduces one investing concept readers look up on their own. */
  conceptQuestion?: { question: string; concept: string };
  startHere: Source;
}

export interface Company {
  ticker: string;
  name: string;
  /** SEC Central Index Key, zero-padded to 10 digits. Stable even if the ticker changes. */
  cik: string;
  category: CategoryId;
  /** One-sentence business description shown on Explore. */
  oneLiner: string;
  /** ISO date the brief was last checked against its sources; null until reviewed. */
  lastReviewed: string | null;
  howItMakesMoney: Sourced<MoneyExplainer>;
  metric: Sourced<Metric>;
  update: Sourced<CompanyUpdate>;
  risk: Sourced<Risk>;
  nextQuestion: Sourced<NextQuestion>;
}
