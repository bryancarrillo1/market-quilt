import { SourceLine } from "@/components/SourceLine";
import type { ThemeCoverage } from "@/data/catalog";
import { getPublishedCompany } from "@/data/catalog";
import { demoCompanyHref, FEATURED_TITLE, FEATURED_THEME, getFeaturedPair } from "@/data/demo";
import { TrackedLink } from "./DemoClient";

/**
 * The discovery module a brokerage would embed: one idea, the companies in it
 * and how each fits, with sources. For the featured idea it opens with a pair
 * of companies that look unrelated but fit the same way. Every fact comes from
 * the published, reviewed briefs; the publishing gate applies as usual.
 */
export function DiscoveryModule({ coverage }: { coverage: ThemeCoverage }) {
  const { theme, members } = coverage;
  const featured = theme.id === FEATURED_THEME;
  const pair = getFeaturedPair(theme.id);
  const pairCompanies = pair
    ? pair.tickers.flatMap((t) => {
        const company = getPublishedCompany(t);
        const membership = company?.themes.find((m) => m.theme === theme.id);
        return company && membership ? [{ company, membership }] : [];
      })
    : [];
  const headingId = `module-${theme.id}`;

  return (
    <section
      className={`discovery-module idea-accent--${theme.id}`}
      aria-labelledby={headingId}
      data-testid="discovery-module"
      data-theme={theme.id}
    >
      <p className="discovery-module__kicker">
        <span>Discover · {theme.label}</span>
        <span className="discovery-module__provider">Sourced company research · editorially reviewed</span>
      </p>
      <h2 id={headingId}>{featured ? FEATURED_TITLE : theme.name}</h2>
      <p className="discovery-module__lede">{theme.description}</p>

      {pair && pairCompanies.length === 2 && (
        <div className="pair" data-testid="featured-pair">
          <h3 className="pair__heading">Why {pairCompanies[0].company.name} and {pairCompanies[1].company.name} belong together</h3>
          <div className="pair__grid">
            {pairCompanies.map(({ company, membership }) => (
              <article key={company.ticker} className="pair__card" data-testid="pair-card" data-ticker={company.ticker}>
                <p className="pair__company">
                  {company.name} <span className="ticker">{company.ticker}</span>
                </p>
                <p>
                  <span className="mechanism-tag">{membership.mechanism}</span>
                </p>
                <p className="pair__reason">{membership.reason}</p>
                <SourceLine source={membership.source} compact />
                <TrackedLink
                  href={demoCompanyHref(company.ticker, theme.id)}
                  event="discovery_company_open"
                  ticker={company.ticker}
                  idea={theme.id}
                  className="pair__link"
                >
                  Explore {company.name}
                  <span aria-hidden="true"> →</span>
                </TrackedLink>
              </article>
            ))}
          </div>
          <p className="pair__shared" data-testid="shared-pattern">
            <strong>What they share:</strong> {pair.sharedPattern}
          </p>
        </div>
      )}

      <h3 className="discovery-module__list-heading">
        {members.length} companies · {theme.mechanismLabel.toLowerCase()}
      </h3>
      <ul className="discovery-list">
        {members.map((member) => {
          const fit = member.themes.find((m) => m.theme === theme.id);
          return (
            <li key={member.ticker} className="discovery-list__item" data-testid="module-member" data-ticker={member.ticker}>
              <TrackedLink
                href={demoCompanyHref(member.ticker, theme.id)}
                event="discovery_company_open"
                ticker={member.ticker}
                idea={theme.id}
                className="discovery-list__link"
              >
                {member.name} <span className="ticker">{member.ticker}</span>
              </TrackedLink>
              {fit && (
                <>
                  <span className="mechanism-tag">{fit.mechanism}</span>
                  <p className="discovery-list__reason">{fit.reason}</p>
                </>
              )}
            </li>
          );
        })}
      </ul>

      <p className="discovery-module__rule">
        <strong>Included when:</strong> {theme.criterion} Each line is checked against the company&rsquo;s
        filings. This is research to browse, not a recommendation to buy or sell.
      </p>
    </section>
  );
}
