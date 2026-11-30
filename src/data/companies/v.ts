import type { Company, Unavailable } from "../types";

const inProgress: Unavailable = { status: "unavailable", reason: "Brief in progress" };

export const visa: Company = {
  ticker: "V",
  name: "Visa",
  cik: "0001403161",
  category: "payments",
  oneLiner:
    "Runs the Visa card network, earning fees when payments move between shoppers' banks and merchants' banks.",
  lastReviewed: null,
  howItMakesMoney: inProgress,
  metric: inProgress,
  update: inProgress,
  risk: inProgress,
  nextQuestion: inProgress,
};
