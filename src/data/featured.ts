import type { ThemeId } from "./types";

/**
 * The theme Explore leads with, and two of its members that look unrelated but
 * fit it the same way. Editorial choices only: `shared` restates the two
 * companies' sourced theme reasons, and every other line on the featured story
 * comes from their published briefs and memberships.
 */
export interface FeaturedStory {
  theme: ThemeId;
  tickers: [string, string];
  /** What the two companies have in common, in one sentence. */
  shared: string;
}

export const FEATURED_STORY: FeaturedStory = {
  theme: "repeat-revenue",
  tickers: ["COST", "ISRG"],
  shared:
    "A warehouse store and a surgical-robot maker look unrelated, but both keep getting paid after the first sale: Costco's members pay a yearly fee to keep shopping, and hospitals keep buying Intuitive's instruments, which wear out or expire, for each procedure.",
};
