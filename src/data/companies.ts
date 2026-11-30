import type { Category, Company, Source, Unavailable } from "./types";

/**
 * Editorial snapshot. These entries are written by hand from company
 * investor-relations releases and SEC filings. They do not update on their
 * own. See README.md for how to update them and docs/source-verification.md
 * for the claim-by-claim verification log.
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

const inProgress: Unavailable = {
  status: "unavailable",
  reason: "Brief in progress",
};

/* ------------------------------------------------------------------ */
/* Costco sources                                                      */
/* ------------------------------------------------------------------ */

const costco10K: Source = {
  title: "Costco Wholesale Corporation Form 10-K for the fiscal year ended August 30, 2026",
  publisher: "Costco Wholesale Corporation, annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm",
  publishedDate: "2026-10-07",
};

const costcoOctoberSales: Source = {
  title: "Costco Wholesale Corporation Reports October Sales Results",
  publisher: "Costco Wholesale Corporation, news release",
  url: "https://investor.costco.com/news/news-details/2026/Costco-Wholesale-Corporation-Reports-October-Sales-Results/default.aspx",
  publishedDate: "2026-11-04",
};

const costcoQ4FY2026: Source = {
  title: "Costco Wholesale Corporation Reports Fourth Quarter and Fiscal Year 2026 Operating Results",
  publisher: "Costco Wholesale Corporation, news release",
  url: "https://investor.costco.com/news/news-details/2026/Costco-Wholesale-Corporation-Reports-Fourth-Quarter-and-Fiscal-Year-2026-Operating-Results/default.aspx",
  publishedDate: "2026-09-24",
};

/* ------------------------------------------------------------------ */
/* Companies                                                           */
/* ------------------------------------------------------------------ */

export const companies: Company[] = [
  {
    ticker: "AAPL",
    name: "Apple",
    category: "technology",
    oneLiner:
      "Designs the iPhone, Mac and other devices, and sells services such as the App Store, iCloud and Apple Music.",
    lastReviewed: null,
    howItMakesMoney: inProgress,
    metric: inProgress,
    update: inProgress,
    risk: inProgress,
    nextQuestion: inProgress,
  },
  {
    ticker: "MSFT",
    name: "Microsoft",
    category: "technology",
    oneLiner:
      "Sells software such as Windows and Office, and rents out computing power through its Azure cloud.",
    lastReviewed: null,
    howItMakesMoney: inProgress,
    metric: inProgress,
    update: inProgress,
    risk: inProgress,
    nextQuestion: inProgress,
  },
  {
    ticker: "COST",
    name: "Costco Wholesale",
    category: "retail",
    oneLiner:
      "Runs members-only warehouse stores that sell a limited range of goods in bulk at low prices.",
    lastReviewed: "2026-11-29",
    howItMakesMoney: {
      status: "verified",
      paragraphs: [
        "Costco sells groceries, household goods, gas and more at low prices. It keeps prices low by carrying a limited selection and selling it in high volume, which lets it operate profitably at significantly lower gross margins than most other retailers.",
        "To shop there you pay an annual membership fee, $65 in the U.S. Membership fees brought in $5.9 billion in fiscal 2026, next to $297.2 billion in net sales, but Costco calls the membership format integral to its profitability.",
        "Members keep paying: at the end of fiscal 2026, 92.3% of U.S. and Canadian members renewed. About half of paid members (42.3 million of 84.1 million) pay extra for an Executive membership.",
      ],
      terms: [
        {
          term: "Gross margin",
          definition:
            "Net sales minus what the goods cost Costco to buy. A low gross margin means Costco keeps only a small slice of each sales dollar.",
        },
        {
          term: "Net sales",
          definition:
            "Money from selling goods, after returns. Costco reports membership fees separately.",
        },
        {
          term: "Renewal rate",
          definition:
            "The share of members who pay again when their membership comes up for renewal.",
        },
        {
          term: "Executive membership",
          definition:
            "A paid upgrade that earns a reward, generally 2% on qualified purchases, up to an annual maximum.",
        },
      ],
      source: { ...costco10K, location: "Item 1. Business; Item 7. MD&A (Membership fee revenue)" },
    },
    metric: {
      status: "verified",
      shortName: "Comparable sales, excluding gas prices and currency",
      name: "Comparable sales excluding the impacts from changes in gasoline prices and foreign exchange (Total Company)",
      headline:
        "Comparable sales rose 7.3% from a year earlier, excluding gas price and currency effects.",
      howToRead:
        "Comparable sales measure dollars spent. Sales can rise because shoppers visit more often, buy more, or pay higher prices.",
      value: "7.3%",
      units: "Percent change in sales dollars from the same four weeks a year earlier",
      period: "Retail month of October: the four weeks ended November 1, 2026",
      context:
        "Without those adjustments, Total Company comparable sales rose 11.1% over the same four weeks.",
      whyItMatters:
        "Comparable sales only count warehouses open for more than a year, so opening new stores can't inflate the number. Taking out gas prices and currency swings shows growth in Costco's core business without those outside effects.",
      source: { ...costcoOctoberSales, location: "Comparable sales table, 4 Weeks column" },
    },
    update: {
      status: "verified",
      publishedDate: "2026-09-24",
      headline: "Fourth-quarter and fiscal 2026 results",
      whatHappened:
        "For the 16 weeks ended August 30, 2026, net sales rose 11.2% to $93.9 billion. Net income was $2.998 billion, or $6.75 per diluted share, up from $5.87 a year earlier.",
      whyInvestigate:
        "Costco says $0.15 of that per-share figure was a one-time benefit from tariff refunds, less the part it reinvested in member value. Subtract it before judging how fast profit is really growing.",
      source: costcoQ4FY2026,
    },
    risk: {
      status: "verified",
      heading:
        "We are highly dependent on the financial performance of our U.S. and Canadian operations.",
      summary:
        "The U.S. and Canada produced 86% of Costco's net sales and 83% of its operating income in fiscal 2026, and California alone was 26% of U.S. net sales. Costco warns that a substantial slowdown or sustained decline there could materially hurt its results.",
      source: { ...costco10K, location: "Item 1A. Risk Factors (Business and Operating Risks)" },
    },
    nextQuestion: {
      status: "verified",
      question:
        "Are comparable sales growing because members shop more often, or because they spend more per visit?",
      howToStart:
        "Costco's fiscal 2026 annual report says comparable sales rose 8% for the year, helped by a 5% increase in average ticket (spending per visit) and a 3% increase in shopping frequency. Monthly sales releases like October's don't break this out, so check whether the split holds in the next quarterly report.",
      conceptQuestion: {
        question:
          "How does Costco's price-to-earnings ratio compare with its own historical range, and what might explain the difference?",
        concept: "Price-to-earnings (P/E) ratio",
      },
      startHere: { ...costco10K, location: "Item 7. MD&A, Net Sales" },
    },
  },
  {
    ticker: "WMT",
    name: "Walmart",
    category: "retail",
    oneLiner:
      "Runs Walmart supercenters and Sam's Club warehouses, selling groceries and general goods at low prices.",
    lastReviewed: null,
    howItMakesMoney: inProgress,
    metric: inProgress,
    update: inProgress,
    risk: inProgress,
    nextQuestion: inProgress,
  },
  {
    ticker: "MA",
    name: "Mastercard",
    category: "payments",
    oneLiner:
      "Runs a card network that links shoppers' banks with merchants' banks, earning fees on the payments that cross it.",
    lastReviewed: null,
    howItMakesMoney: inProgress,
    metric: inProgress,
    update: inProgress,
    risk: inProgress,
    nextQuestion: inProgress,
  },
  {
    ticker: "V",
    name: "Visa",
    category: "payments",
    oneLiner:
      "Runs the Visa card network, earning fees when payments move between shoppers' banks and merchants' banks.",
    lastReviewed: null,
    howItMakesMoney: inProgress,
    metric: inProgress,
    update: inProgress,
    risk: inProgress,
    nextQuestion: inProgress,
  },
];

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
