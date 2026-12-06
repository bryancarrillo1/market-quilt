import type { ThemeId } from "./types";

/**
 * Settings for the mock brokerage demo (/demo/brokerage). Editorial choices
 * only: every fact shown comes from the published briefs and theme memberships.
 */
export const DEMO_BASE = "/demo/brokerage";

/** The idea the demo features on its home screen. */
export const FEATURED_THEME: ThemeId = "repeat-revenue";

/** The title a brokerage would show for the featured idea. */
export const FEATURED_TITLE = "How companies earn repeat revenue";

export interface FeaturedPair {
  theme: ThemeId;
  /** Two members that look unrelated but fit the idea the same way. */
  tickers: [string, string];
  /** Editorial sentence that names what the two have in common. Restates the two sourced membership reasons. */
  sharedPattern: string;
}

export const FEATURED_PAIRS: FeaturedPair[] = [
  {
    theme: "repeat-revenue",
    tickers: ["COST", "ISRG"],
    sharedPattern:
      "A warehouse store and a surgical-robot maker look unrelated, but both keep getting paid after the first sale: Costco's members pay a yearly fee to keep shopping, and hospitals keep buying Intuitive's instruments, which wear out or expire, for each procedure.",
  },
];

export function getFeaturedPair(theme: ThemeId): FeaturedPair | undefined {
  return FEATURED_PAIRS.find((p) => p.theme === theme);
}

export const demoCompanyHref = (ticker: string, idea?: string) =>
  `${DEMO_BASE}/company/${ticker}${idea ? `?idea=${idea}` : ""}`;
export const demoStockHref = (ticker: string, idea?: string) =>
  `${DEMO_BASE}/stock/${ticker}${idea ? `?idea=${idea}` : ""}`;
export const demoIdeaHref = (theme: string) => `${DEMO_BASE}/ideas/${theme}`;
