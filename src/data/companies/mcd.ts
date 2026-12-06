import type { Company, Source } from "../types";

/*
 * McDonald's (MCD). Every claim is logged in docs/source-verification.md.
 */

const mcdonalds10K: Source = {
  title: "McDonald's Corporation Form 10-K for the fiscal year ended December 31, 2025",
  publisher: "McDonald's Corporation, annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm",
  publishedDate: "2026-02-24",
};

const mcdonaldsQ32026: Source = {
  title: "McDonald's Reports Third Quarter 2026 Results",
  publisher: "McDonald's Corporation, earnings release (Exhibit 99.1 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/63908/000006390826000080/exhibit991-9302026.htm",
  publishedDate: "2026-11-04",
};

export const mcdonalds: Company = {
  ticker: "MCD",
  name: "McDonald's",
  cik: "0000063908",
  sector: "consumer-discretionary",
  industry: "Restaurants",
  oneLiner:
    "Franchises about 95% of its more than 45,000 McDonald's restaurants to independent owners and runs the rest itself.",
  hook: {
    text: "Franchised restaurants brought in about 62% of McDonald's 2025 revenue but about 90% of its restaurant margin dollars.",
    source: { ...mcdonalds10K, location: "Item 7. MD&A (Revenues; Restaurant Margins)" },
  },
  themes: [
    {
      theme: "repeat-revenue",
      mechanism: "Franchise rent and royalties",
      reason:
        "Franchisees pay McDonald's rent and royalties based on a percent of their sales, under franchise agreements that generally run 20 years.",
      source: { ...mcdonalds10K, location: "Item 1. Business (Description of the Business; Conventional Franchise)" },
    },
  ],
  lastReviewed: "2026-12-03",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "McDonald's is primarily a franchisor. Of its 45,356 restaurants at the end of 2025, about 95% were run by independent franchisees, who pay for equipment, signs, seating and décor and run the restaurants day to day. Under a conventional franchise, McDonald's generally owns or holds a long-term lease on the land and building.",
      "Franchisees pay McDonald's rent and royalties based on a percent of their sales, with minimum rent payments, under agreements that generally run 20 years. Those fees brought in $16.5 billion of McDonald's $26.9 billion in 2025 revenue. Franchisees' own sales aren't McDonald's revenue; they're the base its fees are calculated on.",
      "Most of the rest is sales at the restaurants McDonald's runs itself: $9.7 billion in 2025. Those restaurants carry their own food, paper and labor costs, so franchising produced about 90% of McDonald's restaurant margin dollars.",
    ],
    terms: [
      {
        term: "Franchisee",
        definition:
          "An independent business owner who runs a McDonald's restaurant under an agreement with the company and pays it fees.",
      },
      {
        term: "Royalty",
        definition: "A fee set as a percent of a restaurant's sales, paid to McDonald's for using its brand and system.",
      },
      {
        term: "Restaurant margin",
        definition:
          "For franchised restaurants, the rent and royalties McDonald's collects minus its occupancy costs, such as lease expense and depreciation. For restaurants it runs itself, sales minus food, paper, labor and other restaurant costs.",
      },
    ],
    source: {
      ...mcdonalds10K,
      location:
        "Item 1. Business (Description of the Business; Conventional Franchise); Item 7. MD&A (Revenues; Restaurant Margins); Franchise Arrangements note",
    },
  },
  metric: {
    status: "verified",
    shortName: "Systemwide sales growth",
    name: "Systemwide sales increase (Total Company)",
    headline:
      "Sales at all McDonald's restaurants, including franchisees', rose 4% from a year earlier, to more than $38 billion.",
    howToRead:
      "Systemwide sales count what customers spent at every McDonald's, franchised or not. They aren't McDonald's revenue: they're the base it calculates franchisees' rent and royalties on.",
    value: "4%",
    units: "Percent change in sales at all McDonald's restaurants from the same quarter a year earlier (also 4% excluding currency changes)",
    period: "Third quarter of 2026: the three months ended September 30, 2026",
    contextLabel: "Same restaurants only",
    context:
      "Global comparable sales, which count only restaurants open at least 13 months and exclude currency effects, rose 1.5%. In the U.S. they fell 0.2%.",
    whyItMatters:
      "Because franchised revenue is calculated from franchisees' sales, Systemwide sales growth drives most of McDonald's revenue. Part of the gap with comparable sales comes from newer restaurants, which Systemwide sales include and comparable sales don't.",
    source: { ...mcdonaldsQ32026, location: "Highlights; Third quarter financial performance; Definitions" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-11-04",
    headline: "Third-quarter 2026 results",
    whatHappened:
      "For the quarter ended September 30, 2026, revenue rose 1% to $7.2 billion, operating income rose 7%, and diluted earnings per share rose 10% to $3.51. Revenue from franchised restaurants rose 3%, while sales at company-run restaurants fell 3%.",
    whyInvestigate:
      "McDonald's says the profit growth came mainly from higher Other operating income and higher franchised margins. Other operating income was $139 million, up from $37 million a year earlier, so check what it includes before reading the 7% as restaurant growth.",
    source: { ...mcdonaldsQ32026, location: "Key financial metrics; Condensed consolidated statement of income" },
  },
  risk: {
    status: "verified",
    heading: "Our franchise business model presents a number of risks.",
    summary:
      "McDonald's says the revenue it earns from franchised restaurants depends largely on franchisees growing their sales, and that if their sales trends worsen its results could suffer, possibly materially. It also relies on franchisees to invest in major initiatives, which depends on their access to financing at reasonable interest rates.",
    source: { ...mcdonalds10K, location: "Item 1A. Risk Factors (Operations)" },
  },
  nextQuestion: {
    status: "verified",
    question:
      "How much of McDonald's restaurant margin comes from franchisees' rent and royalties rather than its own restaurants, and is that share changing?",
    howToStart:
      "In 2025, franchised margins were $13.9 billion and company-operated margins $1.4 billion, so franchising produced about 90% of restaurant margin dollars, a share McDonald's repeats in its quarterly reports. Per dollar of revenue, franchised restaurants kept about 84 cents and company-run restaurants about 15 cents. Compare the restaurant margins table across quarterly reports, and read the reasons McDonald's gives, such as inflationary cost pressures at its own U.S. restaurants.",
    conceptQuestion: {
      question:
        "McDonald's operating margin was 46.1% in 2025. Why can a company that mostly collects rent and royalties earn a much higher operating margin than one that runs its own restaurants?",
      concept: "Operating margin",
    },
    startHere: { ...mcdonalds10K, location: "Item 7. MD&A, Restaurant Margins" },
  },
};
