import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IdeaTiles, SectorNav } from "@/components/BrowseNav";
import { CompanyCard } from "@/components/CompanyCard";
import { ExploreSearch } from "@/components/ExploreSearch";
import { getSectorCoverage, getSummaries, getThemeCoverage } from "@/data/catalog";
import { getSector } from "@/data/sectors";

/** Covered sectors are prerendered; anything else resolves from local data and 404s. */
export const instant = false;

export function generateStaticParams() {
  return getSectorCoverage(getSummaries())
    .filter((c) => c.count > 0)
    .map((c) => ({ sector: c.sector.id }));
}

function load(id: string) {
  const sector = getSector(id);
  const summaries = getSummaries();
  const members = sector ? summaries.filter((s) => s.sector === sector.id) : [];
  return { sector, summaries, members };
}

export async function generateMetadata({ params }: PageProps<"/sectors/[sector]">): Promise<Metadata> {
  const { sector, members } = load((await params).sector);
  return { title: sector && members.length > 0 ? sector.name : "Sector not found" };
}

export default async function SectorPage({ params }: PageProps<"/sectors/[sector]">) {
  const { sector, summaries, members } = load((await params).sector);
  // Unknown sectors, and sectors with no published company, have no page.
  if (!sector || members.length === 0) notFound();

  const ideas = getThemeCoverage(summaries);
  const ideasHere = ideas.filter(({ members: m }) => m.some((c) => c.sector === sector.id));

  return (
    <>
      <p className="back-link">
        <Link href="/">
          <span aria-hidden="true">← </span>Back to Explore
        </Link>
      </p>
      <header className="lens-header">
        <h1>{sector.name}</h1>
        <p className="lens-header__kind">
          Sector · {members.length} {members.length === 1 ? "company" : "companies"} covered so far, A–Z
        </p>
        <p className="lens-header__lead">{sector.description}</p>
      </header>
      <ExploreSearch companies={summaries} returnLabel={sector.name}>
        <ul className="card-grid lens-cards">
          {members.map((company) => (
            <li key={company.ticker}>
              <CompanyCard company={company} headingLevel={2} />
            </li>
          ))}
        </ul>
        {ideasHere.length > 0 && (
          <p className="lens-related">
            Themes that include {members.length === 1 ? "this company" : "these companies"}:{" "}
            {ideasHere.map(({ theme }, i) => (
              <span key={theme.id}>
                {i > 0 ? " · " : null}
                <Link href={`/themes/${theme.id}`}>{theme.label}</Link>
              </span>
            ))}
          </p>
        )}
        <SectorNav coverage={getSectorCoverage(summaries)} current={sector.id} totalCompanies={summaries.length} />
        <IdeaTiles ideas={ideas} title="Explore by theme" />
      </ExploreSearch>
    </>
  );
}
