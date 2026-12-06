"use client";

import { useSearchParams } from "next/navigation";
import { demoStockHref } from "@/data/demo";
import { TrackedLink } from "./DemoClient";

/**
 * The hand-off from discovery content to the brokerage's own stock page.
 * Carries `?idea=` along so the stock page (and the pilot event) knows where
 * the visit came from.
 */
export function StockDetailLink({ ticker }: { ticker: string }) {
  const idea = useSearchParams().get("idea");
  return <Link ticker={ticker} idea={idea} />;
}

export function StockDetailFallback({ ticker }: { ticker: string }) {
  return <Link ticker={ticker} idea={null} />;
}

function Link({ ticker, idea }: { ticker: string; idea: string | null }) {
  return (
    <TrackedLink
      href={demoStockHref(ticker, idea ?? undefined)}
      event="discovery_to_stock_detail"
      ticker={ticker}
      idea={idea}
      className="button demo-stock-link"
      testId="stock-detail-link"
    >
      View {ticker} stock details<span aria-hidden="true"> →</span>
    </TrackedLink>
  );
}
