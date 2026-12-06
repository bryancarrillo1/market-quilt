import Link from "next/link";
import { IdeaTiles, SectorCoverageNote, SectorNav } from "@/components/BrowseNav";
import { CompanyCard } from "@/components/CompanyCard";
import { ExploreSearch } from "@/components/ExploreSearch";
import { getSectorCoverage, getSummaries, getThemeCoverage } from "@/data/catalog";
import { FEATURED_STORY } from "@/data/featured";
import { sectors } from "@/data/sectors";
import { groupBySector } from "@/lib/group";

export default function ExplorePage() {
  const summaries = getSummaries();
  const coverage = getSectorCoverage(summaries);
  const groups = groupBySector(summaries, sectors);

  // The featured theme leads, with its two featured companies when both are published.
  const allIdeas = getThemeCoverage(summaries);
  const ideas = [
    ...allIdeas.filter((i) => i.theme.id === FEATURED_STORY.theme),
    ...allIdeas.filter((i) => i.theme.id !== FEATURED_STORY.theme),
  ];
  const pair = FEATURED_STORY.tickers.flatMap((t) => summaries.filter((s) => s.ticker === t));
  const featured =
    ideas[0]?.theme.id === FEATURED_STORY.theme && pair.length === 2
      ? { shared: FEATURED_STORY.shared, companies: pair }
      : undefined;

  return (
    <div className="explore">
      <div className="explore__intro">
        <h1>Find a business worth a closer look</h1>
        <p className="explore__lead">
          No company in mind? Start with a theme that links businesses across sectors, or a sector you know.
        </p>
        <nav className="jump-row" aria-label="Ways to browse">
          <span className="jump-row__label">Jump to</span>
          <a href="#ideas">By theme</a>
          <a href="#sectors">By sector</a>
          <a href="#all-companies-heading">All {summaries.length} companies</a>
        </nav>
      </div>
      <ExploreSearch
        companies={summaries}
        returnLabel="Explore"
        aside={<SectorNav coverage={coverage} totalCompanies={summaries.length} showCoverage={false} />}
      >
        <IdeaTiles ideas={ideas} featured={featured} />
        <section className="all-companies" aria-labelledby="all-companies-heading">
          <div className="section-head">
            <h2 id="all-companies-heading" tabIndex={-1}>
              All {summaries.length} companies, by sector
            </h2>
          </div>
          {groups.map(({ sector, companies }) => (
            <section key={sector.id} className="sector-group" aria-labelledby={`group-${sector.id}`}>
              <div className="sector-group__head">
                <h3 id={`group-${sector.id}`}>
                  <Link href={`/sectors/${sector.id}`}>{sector.name}</Link>
                </h3>
                <p className="sector-group__description">{sector.description}</p>
              </div>
              <ul className="card-grid">
                {companies.map((company) => (
                  <li key={company.ticker}>
                    <CompanyCard company={company} headingLevel={4} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <SectorCoverageNote coverage={coverage} totalCompanies={summaries.length} />
        </section>
      </ExploreSearch>
    </div>
  );
}
