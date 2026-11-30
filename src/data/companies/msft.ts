import type { Company, Unavailable } from "../types";

const inProgress: Unavailable = { status: "unavailable", reason: "Brief in progress" };

export const microsoft: Company = {
  ticker: "MSFT",
  name: "Microsoft",
  cik: "0000789019",
  category: "technology",
  oneLiner:
    "Sells software such as Windows and Office, and rents out computing power through its Azure cloud.",
  lastReviewed: null,
  howItMakesMoney: inProgress,
  metric: inProgress,
  update: inProgress,
  risk: inProgress,
  nextQuestion: inProgress,
};
