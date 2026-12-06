import type { Metadata } from "next";
import Link from "next/link";
import { PilotEventsPanel } from "@/components/demo/DemoClient";
import { DiscoveryModule } from "@/components/demo/DiscoveryModule";
import { getSummaries, getThemeCoverage } from "@/data/catalog";
import { demoIdeaHref, FEATURED_THEME } from "@/data/demo";

export const metadata: Metadata = { title: "Discover" };

export default function DemoBrokerageHome() {
  const coverage = getThemeCoverage(getSummaries());
  const featured = coverage.find((c) => c.theme.id === FEATURED_THEME);
  const others = coverage.filter((c) => c.theme.id !== FEATURED_THEME);

  return (
    <>
      <div className="demo-home__top">
        <h1>Discover</h1>
        <div className="demo-placeholder" data-testid="portfolio-placeholder">
          <p className="demo-placeholder__label">Your funds</p>
          <p>A brokerage would show the account here. This demo has no accounts or holdings.</p>
        </div>
      </div>

      {featured && <DiscoveryModule coverage={featured} />}

      {others.length > 0 && (
        <section className="demo-more" aria-labelledby="demo-more-heading">
          <h2 id="demo-more-heading">More ideas to browse</h2>
          <ul className="demo-list">
            {others.map(({ theme, members }) => (
              <li key={theme.id}>
                <Link href={demoIdeaHref(theme.id)} data-testid="demo-idea-link">
                  {theme.name}
                </Link>
                <span className="demo-list__meta">
                  {" "}
                  · {members.length} companies · {theme.label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <PilotEventsPanel />
    </>
  );
}
