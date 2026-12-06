import type { Company, Source } from "../types";

/*
 * Apple (AAPL). Every claim is logged in docs/source-verification.md.
 */

const apple10K: Source = {
  title: "Apple Inc. Form 10-K for the fiscal year ended September 26, 2026",
  publisher: "Apple Inc., annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm",
  publishedDate: "2026-11-03",
};

const appleQ4FY2026: Source = {
  title: "Apple reports fourth quarter results",
  publisher: "Apple Inc., press release (Exhibit 99.1 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/320193/000032019326000024/a8-kex991q4202609262026.htm",
  publishedDate: "2026-11-02",
};

export const apple: Company = {
  ticker: "AAPL",
  name: "Apple",
  cik: "0000320193",
  sector: "technology",
  industry: "Devices and services",
  oneLiner:
    "Designs the iPhone, Mac and other devices, and sells services such as the App Store, iCloud and Apple Music.",
  hook: {
    text: "Services were about a quarter of Apple's net sales in fiscal 2026 but about 40% of its gross margin.",
    source: { ...apple10K, location: "Item 7. MD&A, Products and Services Performance and Gross Margin tables" },
  },
  themes: [],
  lastReviewed: "2026-11-30",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "Apple makes most of its money selling devices. In fiscal 2026, products brought in $355.5 billion of its $478.8 billion in net sales, and the iPhone alone accounted for $254.1 billion.",
      "The other $123.3 billion came from services: advertising (which includes licensing deals, such as Google paying to offer its search on Apple devices), AppleCare, cloud storage, the App Store, subscriptions like Apple Music and Apple TV, and payment services. For other developers' apps sold through the App Store, Apple counts only the commission it keeps.",
      "Services matter more to profit than their share of sales suggests. Apple kept 76.2% of Services sales as gross margin in fiscal 2026, against 39.3% for products, so Services produced about 40% of Apple's total gross margin.",
    ],
    terms: [
      {
        term: "Net sales",
        definition: "Apple's revenue from selling products and services.",
      },
      {
        term: "Gross margin",
        definition:
          "Net sales minus the cost of making or delivering what was sold. As a percentage, it shows how much of each sales dollar is left before research, marketing and other operating costs.",
      },
      {
        term: "Commission",
        definition:
          "The cut Apple keeps when a customer buys another developer's app, or something inside that app, through the App Store.",
      },
      {
        term: "Fiscal 2026",
        definition: "Apple's financial year: the 52 weeks ended September 26, 2026.",
      },
    ],
    source: {
      ...apple10K,
      location: "Item 1. Business (Services); Item 7. MD&A (Products and Services Performance; Gross Margin); Item 1A (licensing arrangements)",
    },
  },
  metric: {
    status: "verified",
    shortName: "Services net sales",
    name: "Services net sales (Net sales by category: Services)",
    headline:
      "Services brought in $123.3 billion in fiscal 2026, up 13% from a year earlier and 26% of Apple's net sales.",
    howToRead:
      "This is revenue, not profit, and it bundles many different services together. Apple names what drove the growth (mainly advertising and cloud services in 2026) but doesn't give a separate figure for each service.",
    value: "$123.3 billion",
    units: "U.S. dollars of net sales (reported as $123,301 million)",
    period: "Fiscal 2026: the 52 weeks ended September 26, 2026",
    contextLabel: "Profitability",
    context:
      "Services gross margin was 76.2% of Services net sales in fiscal 2026, up from 75.4% in 2025. Products gross margin was 39.3%.",
    whyItMatters:
      "Services keep a much larger share of each sales dollar than devices do, so their growth has an outsized effect on Apple's profit: in fiscal 2026 they were 26% of net sales but about 40% of gross margin. Services net sales also include part of the price of some devices, for services bundled with them.",
    source: { ...apple10K, location: "Item 7. MD&A, Products and Services Performance and Gross Margin tables" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-11-02",
    headline: "Fourth-quarter fiscal 2026 results",
    whatHappened:
      "For the quarter ended September 26, 2026, revenue rose 12% to $114.5 billion and diluted earnings per share rose 14% to $2.10. Services revenue reached an all-time high of $31.6 billion, and full-year revenue was a record $479 billion.",
    whyInvestigate:
      "Apple says the quarter's 47.9% gross margin included about 1 percentage point from tariff refunds, and earnings per share included $0.05 from them. Its annual report, filed the next day, says memory and storage costs are rising and expects that to intensify, so check how margins look without the refunds.",
    source: appleQ4FY2026,
    additionalSources: [{ ...apple10K, location: "Item 7. MD&A, Macroeconomic Conditions" }],
  },
  risk: {
    status: "verified",
    heading:
      "The technology industry, including, in some instances, the Company, is subject to intense media, political and regulatory scrutiny, which exposes the Company to increasing regulation, government investigations, legal actions and penalties.",
    summary:
      "Apple keeps a commission on many App Store sales, but a U.S. court order currently bars it from charging any commission on purchases completed through links out of third-party apps, and the case is still being appealed. Apple warns that restrictions like this, in the U.S. or elsewhere, could materially hurt its revenue and gross margin. Its search licensing deals with Google are also caught up in antitrust proceedings against Google.",
    source: { ...apple10K, location: "Item 1A. Risk Factors (Legal and Regulatory Compliance Risks)" },
  },
  nextQuestion: {
    status: "verified",
    question:
      "How is Services gross margin changing while courts and regulators limit App Store commissions, and what else could be moving it?",
    howToStart:
      "Apple's annual report gives Services gross margin percentage: 73.9% in fiscal 2024, 75.4% in 2025 and 76.2% in 2026. Each quarterly earnings release lists Services net sales and Services cost of sales, so you can work out the same percentage every quarter. That figure covers all services together, and Apple doesn't report App Store revenue or margin separately, so it can't isolate the effect of commission limits; Apple attributes 2026's change to a different mix of services, partially offset by higher costs. Read Item 3, Legal Proceedings, in each annual and quarterly report for the Epic Games case and the EU Digital Markets Act investigations.",
    conceptQuestion: {
      question:
        "How much of Apple's growth in earnings per share comes from buying back its own shares rather than from higher net income?",
      concept: "Share buybacks and earnings per share (EPS)",
    },
    startHere: { ...apple10K, location: "Item 7. MD&A, Gross Margin; Item 3. Legal Proceedings" },
  },
};
