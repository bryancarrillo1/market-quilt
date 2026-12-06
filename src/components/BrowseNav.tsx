import Link from "next/link";
import type { SectorCoverage, ThemeCoverage } from "@/data/catalog";
import type { CompanySummary, SectorId, ThemeId } from "@/data/types";
import { CompanyLogo } from "./CompanyLogo";

/**
 * Sector links with counts. One scrollable row on phones, wrapping pills on
 * wider screens. `id="sectors"` is the jump target.
 */
export function SectorNav({
  coverage,
  current,
  totalCompanies,
  headingLevel = 2,
  showCoverage = true,
}: {
  coverage: SectorCoverage[];
  current?: SectorId;
  totalCompanies: number;
  headingLevel?: 2 | 3;
  /** Set false where the page states coverage elsewhere (see SectorCoverageNote). */
  showCoverage?: boolean;
}) {
  const covered = coverage.filter((c) => c.count > 0);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <nav className="sector-nav" aria-labelledby="sector-nav-heading" id="sectors" tabIndex={-1}>
      <Heading id="sector-nav-heading" className="sector-nav__heading">
        Browse by sector
      </Heading>
      <ul className="sector-grid">
        {covered.map(({ sector, count }) => (
          <li key={sector.id}>
            <Link
              href={`/sectors/${sector.id}`}
              className="sector-grid__link"
              aria-current={current === sector.id ? "page" : undefined}
              data-testid="sector-link"
            >
              <span className="sector-grid__name">{sector.name}</span>
              <span className="sector-grid__count" aria-hidden="true">
                {count}
              </span>
              <span className="visually-hidden">
                , {count} {count === 1 ? "company" : "companies"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {showCoverage && <SectorCoverageNote coverage={coverage} totalCompanies={totalCompanies} />}
    </nav>
  );
}

/** How many companies and sectors are covered, and which sectors aren't yet. */
export function SectorCoverageNote({
  coverage,
  totalCompanies,
}: {
  coverage: SectorCoverage[];
  totalCompanies: number;
}) {
  const covered = coverage.filter((c) => c.count > 0);
  const notCovered = coverage.filter((c) => c.count === 0);
  return (
    <p className="sector-nav__coverage">
      {totalCompanies} companies in {covered.length} sectors so far, each with a sourced brief.
      {notCovered.length > 0 && <> Not covered yet: {notCovered.map((c) => c.sector.name).join(", ")}.</>}
    </p>
  );
}

function mechanismsOf({ theme, members }: ThemeCoverage): string[] {
  return [
    ...new Set(members.map((m) => m.themes.find((t) => t.theme === theme.id)?.mechanism).filter(Boolean)),
  ] as string[];
}

export interface FeaturedPairView {
  shared: string;
  companies: CompanySummary[];
}

/**
 * The themes, the first way to browse. The first theme can lead as a story:
 * two real members side by side and what they share. Every theme row names the
 * different ways its companies fit, so people can tell what they'll find before
 * clicking. `id="ideas"` is the jump target.
 */
export function IdeaTiles({
  ideas,
  current,
  headingLevel = 2,
  title = "Explore by theme",
  hideTitle = false,
  intro = "Themes group companies from different sectors by how they make money.",
  featured,
}: {
  ideas: ThemeCoverage[];
  current?: ThemeId;
  headingLevel?: 2 | 3;
  title?: string;
  intro?: string | null;
  /** Keep the heading for screen readers only, when the theme headline itself should lead. */
  hideTitle?: boolean;
  /** Shown inside the first theme: two of its companies and what they share. */
  featured?: FeaturedPairView;
}) {
  if (ideas.length === 0) return null;
  const SectionHeading = headingLevel === 2 ? "h2" : "h3";
  const TileHeading = headingLevel === 2 ? "h3" : "h4";
  const CompanyHeading = headingLevel === 2 ? "h4" : "h5";

  return (
    <section id="ideas" className="ideas" aria-labelledby="ideas-heading" tabIndex={-1}>
      <div className="section-head">
        <SectionHeading id="ideas-heading" className={hideTitle ? "visually-hidden" : undefined}>
          {title}
        </SectionHeading>
        {intro && <p className="section-head__intro">{intro}</p>}
      </div>
      <ul className="idea-tiles">
        {ideas.map((coverage, index) => {
          const { theme, members } = coverage;
          const mechanisms = mechanismsOf(coverage);
          const lead = index === 0 && featured ? featured : null;
          return (
            <li key={theme.id}>
              <article
                className={lead ? "idea-tile idea-tile--lead" : "idea-tile"}
                aria-current={current === theme.id ? "page" : undefined}
                data-testid="idea-tile"
                data-theme={theme.id}
              >
                <div className="idea-tile__text">
                  <TileHeading className="idea-tile__name">
                    <Link href={`/themes/${theme.id}`} className="idea-tile__link" data-testid="idea-link">
                      {theme.name}
                    </Link>
                  </TileHeading>
                  <p className="idea-tile__meta">
                    {theme.label} · {members.length} companies
                  </p>
                  {lead ? (
                    <p className="idea-tile__example" data-testid="idea-shared">
                      {lead.shared}
                    </p>
                  ) : (
                    <p className="idea-tile__example" data-testid="idea-example">
                      {theme.example.text}
                    </p>
                  )}
                  <p className="idea-tile__mechanisms">
                    <span className="idea-tile__mechanisms-label">{theme.mechanismLabel}:</span>{" "}
                    {mechanisms.join(" · ")}
                  </p>
                  <p className="idea-tile__cta">
                    <Link href={`/themes/${theme.id}`} tabIndex={-1} aria-hidden="true">
                      See all {members.length} companies
                      <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  </p>
                </div>
                {lead && (
                  <ul className="pair-list" aria-label={`Two companies in ${theme.label}`}>
                    {lead.companies.map((company) => {
                      const fit = company.themes.find((t) => t.theme === theme.id);
                      return (
                        <li key={company.ticker}>
                          <article className="pick" data-testid="featured-company" data-ticker={company.ticker}>
                            <div className="pick__head">
                              <CompanyLogo ticker={company.ticker} name={company.name} size="md" />
                              <CompanyHeading className="pick__name">
                                <Link className="pick__link" href={`/company/${company.ticker}?idea=${theme.id}`}>
                                  {company.name}
                                </Link>{" "}
                                <span className="ticker" aria-label={`Ticker ${company.ticker}`}>
                                  {company.ticker}
                                </span>
                              </CompanyHeading>
                            </div>
                            {fit && <p className="pick__fit">{fit.mechanism}</p>}
                            <p className="pick__line">{company.hook ?? fit?.reason ?? company.oneLiner}</p>
                            <p className="pick__cta" aria-hidden="true">
                              Read the brief →
                            </p>
                          </article>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
