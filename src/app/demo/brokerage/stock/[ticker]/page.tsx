import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CompanyContextBackLink, CompanyContextBackLinkStatic, WatchlistButton } from "@/components/demo/DemoClient";
import { getPublishedCompanies, getPublishedCompany } from "@/data/catalog";
import { DEMO_BASE, demoCompanyHref, demoIdeaHref } from "@/data/demo";
import { getTheme } from "@/data/themes";

/**
 * A mock stock-detail page: where a brokerage's own quote, chart and order
 * ticket would be. It shows no prices and takes no orders. The only content
 * from discovery is a short, sourced recap with a way back.
 */
export const instant = false;

export function generateStaticParams() {
  return getPublishedCompanies().map((c) => ({ ticker: c.ticker }));
}

export async function generateMetadata({ params }: PageProps<"/demo/brokerage/stock/[ticker]">): Promise<Metadata> {
  const { ticker } = await params;
  const company = getPublishedCompany(decodeURIComponent(ticker));
  return { title: company ? `${company.ticker} stock details` : "Stock not found" };
}

export default async function DemoStockPage({ params }: PageProps<"/demo/brokerage/stock/[ticker]">) {
  const { ticker } = await params;
  const company = getPublishedCompany(decodeURIComponent(ticker));
  if (!company) notFound();
  const back = { ticker: company.ticker, name: company.name, base: DEMO_BASE };

  return (
    <article className="demo-stock" data-testid="stock-detail">
      <Suspense fallback={<CompanyContextBackLinkStatic {...back} />}>
        <CompanyContextBackLink {...back} />
      </Suspense>

      <header className="demo-stock__header">
        <p className="demo-stock__ticker">{company.ticker}</p>
        <h1>{company.name}</h1>
      </header>

      <div className="demo-placeholder demo-placeholder--chart" data-testid="quote-placeholder">
        <p className="demo-placeholder__label">Price and chart</p>
        <p>The brokerage&rsquo;s own quote and chart would appear here. This demo shows no prices.</p>
      </div>

      <div className="demo-stock__actions">
        <Suspense fallback={null}>
          <WatchlistButton ticker={company.ticker} name={company.name} />
        </Suspense>
        <button type="button" className="button button--quiet" disabled aria-describedby="trade-note">
          Trade
        </button>
        <p id="trade-note" className="demo-muted">
          Orders aren&rsquo;t part of this demo.
        </p>
      </div>

      <section className="demo-stock__recap" aria-labelledby="recap-heading">
        <h2 id="recap-heading">From Discover</h2>
        <p>{company.oneLiner}</p>
        {company.themes.map((m) => {
          const theme = getTheme(m.theme);
          if (!theme) return null;
          return (
            <p key={m.theme} className={`demo-stock__fit idea-accent--${m.theme}`}>
              <span className="mechanism-tag">{m.mechanism}</span>{" "}
              <Link href={demoIdeaHref(m.theme)}>{theme.name}</Link>
            </p>
          );
        })}
        <p>
          <Link href={demoCompanyHref(company.ticker)}>Read the sourced research on {company.name}</Link>
          {" · "}
          <Link href={DEMO_BASE}>Keep exploring</Link>
        </p>
      </section>
    </article>
  );
}
