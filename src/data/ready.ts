import type { Company } from "./types";

/** The brief fields that must all be verified before a brief can be published. */
export const BRIEF_FIELDS = ["howItMakesMoney", "metric", "update", "risk", "nextQuestion"] as const;

/**
 * A brief is ready only when every field is verified and it has a review date.
 * Kept free of `server-only` so the filing-refresh scripts can run the same check.
 */
export function isBriefReady(company: Company): boolean {
  return (
    company.lastReviewed !== null &&
    BRIEF_FIELDS.every((field) => company[field].status === "verified")
  );
}
