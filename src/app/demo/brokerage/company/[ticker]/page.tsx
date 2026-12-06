import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BriefOrientation } from "@/components/BriefOrientation";
import { StockDetailFallback, StockDetailLink } from "@/components/demo/StockDetailLink";
import { ExploreBackLink, IdeaBackLink } from "@/components/IdeaBackLink";
import { SourceLine } from "@/components/SourceLine";
import { getPublishedCompanies, getPublishedCompany, getSummaries } from "@/data/catalog";
import { DEMO_BASE, demoCompanyHref, demoIdeaHref } from "@/data/demo";
import { getSector } from "@/data/sectors";
import { getTheme } from "@/data/themes";
import { formatDate } from "@/lib/format";

/** Same publishing gate as the standalone brief: only ready briefs, drafts go to not-found. */
export const instant = false;

export function generateStaticParams() {
  return getPublishedCompanies().map((c) => ({ ticker: c.ticker }));
}

export async function generateMetadata({ params }: PageProps<"/demo/brokerage/company/[ticker]">): Promise<Metadata> {
  const { ticker } = await params;
  const company = getPublishedCompany(decodeURIComponent(ticker));
  return { title: company ? `${company.name} (${company.ticker})` : "Company not found" };
}

export default async function DemoCompanyPage({ params }: PageProps<"/demo/brokerage/company/[ticker]">) {
  const { ticker } = await params;
  const company = getPublishedCompany(decodeURIComponent(ticker));
  if (!company) notFound();

  const sector = getSector(company.sector);
  const summaries = getSummaries();
  const ideas = company.themes.flatMap((m) => {
    const theme = getTheme(m.theme);
    return theme ? [{ theme, membership: m }] : [];
  });
  const { metric, update, risk } = company;
  const backProps = { href: DEMO_BASE, label: "Discover" };

  return (
    <article className="brief demo-company">
      <Suspense fallback={<ExploreBackLink {...backProps} />}>
        <IdeaBackLink
          ideas={ideas.map(({ theme }) => ({ id: theme.id, label: theme.label }))}
          ideaBase={`${DEMO_BASE}/ideas`}
          fallbackHref={backProps.href}
          fallbackLabel={backProps.label}
        />
      </Suspense>

      <header className="brief__header">
        <p className="brief__eyebrow">
          {sector?.name} · {company.industry}
        </p>
        <h1>
          {company.name} <span className="ticker ticker--large">{company.ticker}</span>
        </h1>
        <p className="brief__oneliner">{company.oneLiner}</p>
        {company.lastReviewed && (
          <p className="brief__freshness">
            <span className="badge">Editorial snapshot</span> Last reviewed{" "}
            <time dateTime={company.lastReviewed}>{formatDate(company.lastReviewed)}</time>
          </p>
        )}
        <Suspense fallback={<StockDetailFallback ticker={company.ticker} />}>
          <StockDetailLink ticker={company.ticker} />
        </Suspense>
      </header>

      <BriefOrientation company={company} />

      {ideas.map(({ theme, membership }) => (
        <section
          key={theme.id}
          className={`keep-browsing__idea idea-accent--${theme.id}`}
          aria-labelledby={`fit-${theme.id}`}
          data-testid="demo-fit"
        >
          <p className="keep-browsing__label">{theme.label}</p>
          <h2 id={`fit-${theme.id}`} className="demo-fit__heading">
            How {company.name} fits: <span className="mechanism-tag">{membership.mechanism}</span>
          </h2>
          <p>{membership.reason}</p>
          <SourceLine source={membership.source} compact />
          <KeepBrowsingRow themeId={theme.id} ticker={company.ticker} summaries={summaries} />
        </section>
      ))}

      <details className="demo-context" data-testid="cited-context">
        <summary>Open the cited context</summary>
        <div className="demo-context__body">
          {metric.status === "verified" && (
            <section aria-labelledby="ctx-metric">
              <h3 id="ctx-metric">The number, explained: {metric.shortName}</h3>
              <p>{metric.howToRead}</p>
              <p>{metric.whyItMatters}</p>
              <p className="demo-muted">
                {metric.name} · {metric.units} · {metric.period}
              </p>
              <SourceLine source={metric.source} />
            </section>
          )}
          {update.status === "verified" && (
            <section aria-labelledby="ctx-update">
              <h3 id="ctx-update">Why the update matters</h3>
              <p>{update.whyInvestigate}</p>
              <SourceLine source={update.source} />
              {update.additionalSources?.map((s) => (
                <SourceLine key={s.url} source={s} label="Also see" />
              ))}
            </section>
          )}
          {risk.status === "verified" && (
            <section aria-labelledby="ctx-risk">
              <h3 id="ctx-risk">One risk</h3>
              <p>{risk.summary}</p>
              <SourceLine source={risk.source} />
            </section>
          )}
        </div>
      </details>

      <p className="demo-company__cta">
        <Suspense fallback={<StockDetailFallback ticker={company.ticker} />}>
          <StockDetailLink ticker={company.ticker} />
        </Suspense>
      </p>
    </article>
  );
}

function KeepBrowsingRow({
  themeId,
  ticker,
  summaries,
}: {
  themeId: string;
  ticker: string;
  summaries: ReturnType<typeof getSummaries>;
}) {
  const others = summaries.filter((s) => s.ticker !== ticker && s.themes.some((m) => m.theme === themeId));
  if (others.length === 0) return null;
  return (
    <>
      <p className="keep-browsing__others-heading">Keep browsing this idea:</p>
      <ul className="keep-browsing__others" data-testid="demo-keep-browsing">
        {others.map((other) => (
          <li key={other.ticker}>
            <Link href={demoCompanyHref(other.ticker, themeId)}>
              {other.name} <span className="ticker">{other.ticker}</span>
            </Link>
            <span className="keep-browsing__mechanism">
              {" "}
              · {other.themes.find((m) => m.theme === themeId)?.mechanism}
            </span>
          </li>
        ))}
      </ul>
      <p>
        <Link href={demoIdeaHref(themeId)} className="keep-browsing__all">
          See all {others.length + 1} together<span aria-hidden="true"> →</span>
        </Link>
      </p>
    </>
  );
}
