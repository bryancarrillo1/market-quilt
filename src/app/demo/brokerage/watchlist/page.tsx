import type { Metadata } from "next";
import { WatchlistList } from "@/components/demo/DemoClient";
import { getSummaries } from "@/data/catalog";
import { DEMO_BASE } from "@/data/demo";

export const metadata: Metadata = { title: "Watchlist" };

export default function DemoWatchlistPage() {
  const names = Object.fromEntries(getSummaries().map((s) => [s.ticker, s.name]));
  return (
    <>
      <h1>Watchlist</h1>
      <p className="demo-muted">A mock watchlist for this tab only. It isn&rsquo;t your Shortlist and it resets when the tab closes.</p>
      <WatchlistList names={names} base={DEMO_BASE} />
    </>
  );
}
