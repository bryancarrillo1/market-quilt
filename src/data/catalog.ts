import "server-only";
import { companies as allCompanies, isBriefReady } from "./companies";
import { sectors } from "./sectors";
import { themes } from "./themes";
import type { Company, CompanySummary, Sector, Theme } from "./types";

/**
 * The publishing gate and the lightweight catalog.
 *
 * Production builds show only ready briefs: on Explore, on sector and theme
 * pages, on direct /company/[ticker] URLs and in the Shortlist. Drafts appear
 * (labelled "Brief in progress") under `next dev`, or in a production build
 * only when SHOW_DRAFT_BRIEFS=1 is set on purpose for a preview.
 */
export const showDrafts =
  process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFT_BRIEFS === "1";

export function isPublished(company: Company, drafts: boolean = showDrafts): boolean {
  return drafts || isBriefReady(company);
}

/** Published companies, A–Z by name. */
export function getPublishedCompanies(
  list: readonly Company[] = allCompanies,
  drafts: boolean = showDrafts,
): Company[] {
  return list.filter((c) => isPublished(c, drafts)).sort((a, b) => a.name.localeCompare(b.name, "en"));
}

/** The published company for a ticker (any case), or undefined for unknown tickers and unpublished drafts. */
export function getPublishedCompany(
  ticker: string,
  list: readonly Company[] = allCompanies,
  drafts: boolean = showDrafts,
): Company | undefined {
  const wanted = ticker.toUpperCase();
  const company = list.find((c) => c.ticker === wanted);
  return company && isPublished(company, drafts) ? company : undefined;
}

export function toSummary(company: Company): CompanySummary {
  return {
    ticker: company.ticker,
    name: company.name,
    sector: company.sector,
    oneLiner: company.oneLiner,
    hook: company.hook?.text ?? null,
    themes: company.themes.map(({ theme, mechanism, reason }) => ({ theme, mechanism, reason })),
    ready: isBriefReady(company),
  };
}

/** Card and search data for every published company, A–Z. Never includes brief bodies. */
export function getSummaries(list: readonly Company[] = allCompanies, drafts: boolean = showDrafts): CompanySummary[] {
  return getPublishedCompanies(list, drafts).map(toSummary);
}

export interface SectorCoverage {
  sector: Sector;
  count: number;
}

/** Every sector, A–Z, with how many published companies it covers (possibly zero). */
export function getSectorCoverage(summaries: readonly CompanySummary[]): SectorCoverage[] {
  return sectors.map((sector) => ({ sector, count: summaries.filter((s) => s.sector === sector.id).length }));
}

export interface ThemeCoverage {
  theme: Theme;
  members: CompanySummary[];
}

/** Themes in display order with their published members, A–Z. Themes with no published members are left out. */
export function getThemeCoverage(summaries: readonly CompanySummary[]): ThemeCoverage[] {
  return themes
    .map((theme) => ({ theme, members: summaries.filter((s) => s.themes.some((m) => m.theme === theme.id)) }))
    .filter((t) => t.members.length > 0);
}

/** Tickers the Shortlist shows. Saved entries for other tickers stay in storage, hidden. */
export function getPublishedTickers(): string[] {
  return getPublishedCompanies().map((c) => c.ticker);
}
