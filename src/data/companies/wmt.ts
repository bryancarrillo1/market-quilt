import type { Company, Unavailable } from "../types";

const inProgress: Unavailable = { status: "unavailable", reason: "Brief in progress" };

export const walmart: Company = {
  ticker: "WMT",
  name: "Walmart",
  cik: "0000104169",
  category: "retail",
  oneLiner:
    "Runs Walmart supercenters and Sam's Club warehouses, selling groceries and general goods at low prices.",
  lastReviewed: null,
  howItMakesMoney: inProgress,
  metric: inProgress,
  update: inProgress,
  risk: inProgress,
  nextQuestion: inProgress,
};
