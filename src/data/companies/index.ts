import type { Category, Company } from "../types";
import { apple } from "./aapl";
import { costco } from "./cost";
import { mastercard } from "./ma";
import { microsoft } from "./msft";
import { visa } from "./v";
import { walmart } from "./wmt";

/**
 * Editorial snapshot. Each company's brief lives in its own module in this
 * folder, written by hand from company investor-relations releases and SEC
 * filings. They do not update on their own. See README.md for how to update
 * them and docs/source-verification.md for the claim-by-claim verification log.
 */

export const categories: Category[] = [
  {
    id: "technology",
    name: "Technology",
    description:
      "Companies behind phones, computers, software and cloud services you may already use every day.",
  },
  {
    id: "retail",
    name: "Retail",
    description:
      "Stores where you shop. They earn money on what they sell, and some also charge membership fees.",
  },
  {
    id: "payments",
    name: "Payments",
    description:
      "The networks that move money when you tap or swipe a card. They earn a small fee on each payment.",
  },
];

export const companies: Company[] = [apple, microsoft, costco, walmart, mastercard, visa];

const BRIEF_FIELDS = ["howItMakesMoney", "metric", "update", "risk", "nextQuestion"] as const;

/** A brief is ready only when every field is verified and it has a review date. */
export function isBriefReady(company: Company): boolean {
  return (
    company.lastReviewed !== null &&
    BRIEF_FIELDS.every((field) => company[field].status === "verified")
  );
}

export function getCompany(ticker: string): Company | undefined {
  const wanted = ticker.toUpperCase();
  return companies.find((c) => c.ticker === wanted);
}

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export const supportedTickers: ReadonlySet<string> = new Set(companies.map((c) => c.ticker));
