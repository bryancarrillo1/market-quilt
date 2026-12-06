"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { recordPilotEvent, toggleWatchlist, type PilotEventName } from "@/lib/demoStore";
import { useDemoState } from "./useDemoState";

/** A link that also records a pilot event, the way a partner's analytics would. */
export function TrackedLink({
  href,
  event,
  ticker,
  idea = null,
  className,
  testId,
  children,
}: {
  href: string;
  event: PilotEventName;
  ticker: string;
  idea?: string | null;
  className?: string;
  testId?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      data-testid={testId}
      data-pilot-event={event}
      onClick={() => recordPilotEvent(event, ticker, idea)}
    >
      {children}
    </Link>
  );
}

/** Mock watchlist toggle. Reads `?idea=` so the event records where the visit came from. */
export function WatchlistButton({ ticker, name }: { ticker: string; name: string }) {
  const { watchlist } = useDemoState();
  const idea = useSearchParams().get("idea");
  const on = watchlist.includes(ticker);
  return (
    <button
      type="button"
      className={on ? "button button--saved" : "button"}
      aria-pressed={on}
      data-testid="watchlist-button"
      data-pilot-event="watchlist_add"
      onClick={() => toggleWatchlist(ticker, idea)}
    >
      {on ? "On your watchlist" : "Add to watchlist"}
      <span className="visually-hidden"> {name}</span>
    </button>
  );
}

export function WatchlistCount() {
  const { watchlist } = useDemoState();
  return (
    <span className="count-badge" data-testid="demo-watchlist-count">
      <span className="visually-hidden">, </span>
      {watchlist.length}
    </span>
  );
}

/** The demo watchlist page body: tickers saved this session, linking to their stock pages. */
export function WatchlistList({ names, base }: { names: Record<string, string>; base: string }) {
  const { watchlist } = useDemoState();
  if (watchlist.length === 0) {
    return (
      <p className="demo-empty" data-testid="demo-watchlist-empty">
        Nothing on your watchlist yet. <Link href={base}>Go to Discover</Link>
      </p>
    );
  }
  return (
    <ul className="demo-list" aria-label="Watchlist">
      {watchlist.map((ticker) => (
        <li key={ticker} data-testid="demo-watchlist-item">
          <Link href={`${base}/stock/${ticker}`}>
            {names[ticker] ?? ticker} <span className="ticker">{ticker}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const EVENT_LABELS: Record<PilotEventName, string> = {
  discovery_company_open: "Company opened from discovery",
  discovery_to_stock_detail: "Discovery → stock-detail visits",
  watchlist_add: "Watchlist adds",
};

/** What a partner could count in a pilot, tallied for this tab only. */
export function PilotEventsPanel() {
  const { events } = useDemoState();
  return (
    <section className="demo-pilot" aria-labelledby="demo-pilot-heading" data-testid="pilot-panel">
      <h2 id="demo-pilot-heading">What a partner could measure</h2>
      <p>
        Counted in this tab only, to show the events a brokerage could log. Nothing leaves your browser, and
        nothing is personalised.
      </p>
      <dl className="demo-pilot__counts">
        {(Object.keys(EVENT_LABELS) as PilotEventName[]).map((name) => (
          <div key={name}>
            <dt>{EVENT_LABELS[name]}</dt>
            <dd data-testid={`pilot-count-${name}`}>{events.filter((e) => e.name === name).length}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** "← Back to <company>" on the stock page, keeping `?idea=` so the context page still links back to the idea. */
export function CompanyContextBackLink({ ticker, name, base }: { ticker: string; name: string; base: string }) {
  const idea = useSearchParams().get("idea");
  return <CompanyContextBackLinkStatic ticker={ticker} name={name} base={base} idea={idea} />;
}

export function CompanyContextBackLinkStatic({
  ticker,
  name,
  base,
  idea = null,
}: {
  ticker: string;
  name: string;
  base: string;
  idea?: string | null;
}) {
  return (
    <p className="back-link">
      <Link href={`${base}/company/${ticker}${idea ? `?idea=${idea}` : ""}`} data-testid="context-back-link">
        <span aria-hidden="true">← </span>Back to {name} research
      </Link>
    </p>
  );
}
