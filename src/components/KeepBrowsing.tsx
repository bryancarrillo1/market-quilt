import Link from "next/link";
import { getTheme } from "@/data/themes";
import type { Company, CompanySummary } from "@/data/types";
import { CompanyLogo } from "./CompanyLogo";
import { SourceLine } from "./SourceLine";

/**
 * On a brief: how this company fits each of its ideas, and links to the other
 * companies in that idea (keeping `?idea=` so their briefs link back too).
 */
export function KeepBrowsing({ company, published }: { company: Company; published: CompanySummary[] }) {
  if (company.themes.length === 0) return null;

  return (
    <section className="keep-browsing" aria-labelledby="keep-browsing-heading" id="ideas">
      <h2 id="keep-browsing-heading" className="visually-hidden">
        {company.themes.length === 1 ? "Keep browsing this theme" : "Keep browsing these themes"}
      </h2>
      {company.themes.map((membership) => {
        const theme = getTheme(membership.theme);
        if (!theme) return null;
        const others = published.filter(
          (s) => s.ticker !== company.ticker && s.themes.some((m) => m.theme === theme.id),
        );
        return (
          <div key={theme.id} className="keep-browsing__idea" data-testid="keep-browsing-idea">
            <h3>
              <Link href={`/themes/${theme.id}`}>{theme.name}</Link>
            </h3>
            <p className="keep-browsing__meta">Keep browsing this theme · {theme.label}</p>
            <p>
              <span className="mechanism-tag">{membership.mechanism}</span> {membership.reason}
            </p>
            <SourceLine source={membership.source} compact />
            {others.length > 0 && (
              <>
                <p className="keep-browsing__others-heading">
                  {others.length === 1 ? "The other company" : `The other ${others.length} companies`} in this theme,
                  and how each fits:
                </p>
                <ul className="keep-browsing__others">
                  {others.map((other) => {
                    const fit = other.themes.find((m) => m.theme === theme.id);
                    return (
                      <li key={other.ticker}>
                        <CompanyLogo ticker={other.ticker} name={other.name} size="sm" />
                        <Link href={`/company/${other.ticker}?idea=${theme.id}`}>{other.name}</Link>
                        <span className="ticker">{other.ticker}</span>
                        {fit && <span className="keep-browsing__mechanism"> · {fit.mechanism}</span>}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
            <p>
              <Link href={`/themes/${theme.id}`} className="keep-browsing__all">
                See all {others.length + 1} in this theme<span aria-hidden="true">&nbsp;→</span>
              </Link>
            </p>
          </div>
        );
      })}
    </section>
  );
}
