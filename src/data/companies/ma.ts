import type { Company, Unavailable } from "../types";

const inProgress: Unavailable = { status: "unavailable", reason: "Brief in progress" };

export const mastercard: Company = {
  ticker: "MA",
  name: "Mastercard",
  cik: "0001141391",
  category: "payments",
  oneLiner:
    "Runs a card network that links shoppers' banks with merchants' banks, earning fees on the payments that cross it.",
  lastReviewed: null,
  howItMakesMoney: inProgress,
  metric: inProgress,
  update: inProgress,
  risk: inProgress,
  nextQuestion: inProgress,
};
