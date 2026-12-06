import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IdeaTiles, SectorNav } from "@/components/BrowseNav";
import { CompanyCard } from "@/components/CompanyCard";
import { ExploreSearch } from "@/components/ExploreSearch";
import { getSectorCoverage, getSummaries, getThemeCoverage } from "@/data/catalog";
import { getSector } from "@/data/sectors";

/** Themes with published members are prerendered; anything else resolves from local data and 404s. */
export const instant = false;

export function generateStaticParams() {
  return getThemeCoverage(getSummaries()).map(({ theme }) => ({ theme: theme.id }));
}

function load(id: string) {
  const summaries = getSummaries();
  const ideas = getThemeCoverage(summaries);
  return { summaries, ideas, entry: ideas.find((t) => t.theme.id === id) };
}

export async function generateMetadata({ params }: PageProps<"/themes/[theme]">): Promise<Metadata> {
  const { entry } = load((await params).theme);
  return { title: entry ? entry.theme.name : "Idea not found" };
}

export default async function ThemePage({ params }: PageProps<"/themes/[theme]">) {
  const { summaries, ideas, entry } = load((await params).theme);
  // Unknown themes, and themes with no published member, have no page.
  if (!entry) notFound();
  const { theme, members } = entry;
  const sectorNames = [...new Set(members.map((m) => getSector(m.sector)?.name ?? m.sector))].sort();
  const fitOf = (company: (typeof members)[number]) => company.themes.find((m) => m.theme === theme.id);
  // Members grouped by how they fit, in first-seen (A–Z) order, so differences show at a glance.
  const groups = new Map<string, typeof members>();
  for (const company of members) {
    const mechanism = fitOf(company)?.mechanism ?? "";
    groups.set(mechanism, [...(groups.get(mechanism) ?? []), company]);
  }
  const otherIdeas = ideas.filter((i) => i.theme.id !== theme.id);

  return (
    <>
      <p className="back-link">
        <Link href="/">
          <span aria-hidden="true">← </span>Back to Explore
        </Link>
      </p>
      <header className="lens-header">
        <h1>{theme.name}</h1>
        <p className="lens-header__kind">
          Theme · {theme.label} · {members.length} {members.length === 1 ? "company" : "companies"} from{" "}
          {sectorNames.join(", ")}
        </p>
        <p className="lens-header__lead">{theme.description}</p>
        <p className="lens-header__meta">
          <strong>Included when:</strong> {theme.criterion} Being in this group describes how a company earns money,
          not whether its stock is a good buy.
        </p>
      </header>
      <ExploreSearch companies={summaries} returnLabel={theme.label}>
        <div>
          <section className="at-a-glance" aria-labelledby="glance-heading">
            <h2 id="glance-heading">At a glance: {theme.mechanismLabel.toLowerCase()}</h2>
            <dl className="at-a-glance__list" data-testid="at-a-glance">
              {[...groups].map(([mechanism, companies]) => (
                <div key={mechanism} className="at-a-glance__row">
                  <dt>
                    <span className="mechanism-tag">{mechanism}</span>
                  </dt>
                  <dd>
                    {companies.map((c, i) => (
                      <span key={c.ticker}>
                        {i > 0 ? ", " : null}
                        <a href={`#fit-${c.ticker}`}>{c.name}</a>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            {theme.note && <p className="at-a-glance__note">{theme.note}</p>}
          </section>

          <div className="section-head">
            <h2>How each company fits</h2>
          </div>
          <ul className="card-grid lens-cards">
            {members.map((company) => (
              <li key={company.ticker}>
                <CompanyCard
                  company={company}
                  headingLevel={3}
                  variant="theme"
                  themeId={theme.id}
                  mechanism={fitOf(company)?.mechanism ?? ""}
                  reason={fitOf(company)?.reason ?? ""}
                />
              </li>
            ))}
          </ul>
        </div>
        <p className="lens-related">
          Each line is a fact from the company&rsquo;s brief, where you&rsquo;ll find its source.{" "}
          <Link href="/#all-companies-heading">See all {summaries.length} companies</Link>
        </p>
        <IdeaTiles ideas={otherIdeas} title="Another theme to explore" intro={null} hideTitle />
        <SectorNav coverage={getSectorCoverage(summaries)} totalCompanies={summaries.length} />
      </ExploreSearch>
    </>
  );
}
