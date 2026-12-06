/**
 * Editorial data model.
 *
 * Every claim on a brief is a `Sourced<T>`: either a verified value that
 * carries its primary source, or an explicit unavailable state with a reason.
 * A brief cannot render a metric, event or risk without a source.
 */

/** Broad sectors, named the way fund fact sheets name them. Assignments are our own editorial choice. */
export type SectorId =
  | "communication-services"
  | "consumer-discretionary"
  | "consumer-staples"
  | "energy"
  | "financials"
  | "health-care"
  | "industrials"
  | "materials"
  | "real-estate"
  | "technology"
  | "utilities";

export interface Sector {
  id: SectorId;
  name: string;
  /** One plain-language sentence that says what kind of businesses the sector holds. */
  description: string;
}

/** Editorial discovery ideas that connect companies across sectors. */
export type ThemeId = "behind-other-businesses" | "repeat-revenue";

export interface Theme {
  id: ThemeId;
  /** Short label, e.g. "Repeat revenue". */
  label: string;
  /** Plain-language heading, e.g. "Companies that get paid again and again". */
  name: string;
  /** The plain question the idea answers, e.g. "Which businesses get paid again and again?" */
  question: string;
  /** What the companies in this idea have in common. */
  description: string;
  /** The published rule a company's filings must support to be included. */
  criterion: string;
  /** What each member's `mechanism` label describes, e.g. "How it repeats" or "Who pays". */
  mechanismLabel: string;
  /** One concrete, verified fact from a member's brief, shown before anyone clicks. */
  example: { text: string; ticker: string };
  /** Optional honest note about how the members compare, e.g. when two work the same way. */
  note?: string;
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

/** A reporting period as ISO dates (YYYY-MM-DD), e.g. a fiscal quarter. */
export interface ReportingPeriod {
  start: string;
  end: string;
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
  /** The reporting period the value covers, as ISO dates. Lets a filing refresh tell newer data from older. */
  reportingPeriod?: ReportingPeriod;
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
  /** The reporting period the development covers (e.g. the quarter an earnings release reports), as ISO dates. */
  reportingPeriod?: ReportingPeriod;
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

/**
 * Why a company belongs to a theme. Each membership states its own company-specific
 * reason and the primary source that supports it, so one company can sit in several
 * themes for different reasons.
 */
export interface ThemeMembership {
  theme: ThemeId;
  /**
   * A short label naming how this company fits, so members can be told apart
   * at a glance, e.g. "Membership fees" or "Paid by banks". Editorial summary of `reason`.
   */
  mechanism: string;
  /** One sentence explaining how the company fits, shown on the theme page and the brief. */
  reason: string;
  source: Source;
}

/**
 * Optional "What stands out" line on home and sector cards. Leave it out when the
 * one-liner already gives the reason to open the brief.
 */
export interface CardHook {
  text: string;
  source: Source;
}

export interface Company {
  ticker: string;
  name: string;
  /** SEC Central Index Key, zero-padded to 10 digits. Stable even if the ticker changes. */
  cik: string;
  sector: SectorId;
  /** Plain industry label shown on the brief, e.g. "Payment networks". */
  industry: string;
  /** One-sentence business description shown on Explore. */
  oneLiner: string;
  hook?: CardHook;
  themes: ThemeMembership[];
  /** ISO date the brief was last checked against its sources; null until reviewed. */
  lastReviewed: string | null;
  howItMakesMoney: Sourced<MoneyExplainer>;
  metric: Sourced<Metric>;
  update: Sourced<CompanyUpdate>;
  risk: Sourced<Risk>;
  nextQuestion: Sourced<NextQuestion>;
}

/**
 * The only company data sent to the browser for Explore: enough for a card and
 * for search, never the brief itself.
 */
export interface CompanySummary {
  ticker: string;
  name: string;
  sector: SectorId;
  oneLiner: string;
  hook: string | null;
  themes: { theme: ThemeId; mechanism: string; reason: string }[];
  /** False only for drafts, which appear only when drafts are shown (development). */
  ready: boolean;
}
