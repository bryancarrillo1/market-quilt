import type { Company, Unavailable } from "../types";

const inProgress: Unavailable = { status: "unavailable", reason: "Brief in progress" };

export const apple: Company = {
  ticker: "AAPL",
  name: "Apple",
  cik: "0000320193",
  category: "technology",
  oneLiner:
    "Designs the iPhone, Mac and other devices, and sells services such as the App Store, iCloud and Apple Music.",
  lastReviewed: null,
  howItMakesMoney: inProgress,
  metric: inProgress,
  update: inProgress,
  risk: inProgress,
  nextQuestion: inProgress,
};
