import type { Company, Source } from "../types";

/*
 * Visa (V). Every claim is logged in docs/source-verification.md.
 */

const visa10K: Source = {
  title: "Visa Inc. Form 10-K for the fiscal year ended September 30, 2026",
  publisher: "Visa Inc., annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm",
  publishedDate: "2026-11-05",
};

const visaQ4FY2026: Source = {
  title: "Visa Reports Fiscal Fourth Quarter and Full-Year 2026 Results",
  publisher: "Visa Inc., earnings release (Exhibit 99.1 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/1403161/000140316126000126/q42026earningsrelease.htm",
  publishedDate: "2026-10-27",
};

export const visa: Company = {
  ticker: "V",
  name: "Visa",
  cik: "0001403161",
  sector: "financials",
  industry: "Payment networks",
  oneLiner:
    "Runs the Visa card network, earning fees when payments move between shoppers' banks and merchants' banks.",
  hook: {
    text: "Visa gave banks and other clients $18.3 billion in incentives in fiscal 2026, money it subtracts before reporting revenue.",
    source: { ...visa10K, location: "Item 7. MD&A, Results of Operations: Net Revenue (Client incentives)" },
  },
  themes: [
    {
      theme: "behind-other-businesses",
      mechanism: "Paid by banks",
      reason:
        "Visa earns its revenue primarily from banks (those that issue its cards and those that serve merchants), not from the shoppers who use the cards.",
      source: { ...visa10K, location: "Note 1. Summary of Significant Accounting Policies (Revenue recognition)" },
    },
  ],
  lastReviewed: "2026-11-30",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "Visa runs a payments network. It connects the banks that issue cards to consumers (issuers) with the banks and processing firms that handle card payments for merchants (acquirers). Visa is not a bank: it doesn't issue cards, extend credit or set the rates and fees cardholders pay.",
      "It charges those financial institutions fees based mainly on how much is spent and how many transactions it handles. Service revenue is driven by payments volume, data processing revenue by processed transactions, and international transaction revenue by cross-border spending. Net revenue was $45.9 billion in fiscal 2026.",
      "To win and keep bank clients and grow volume, Visa pays incentives: up-front payments, fee discounts, rebates and marketing support. These came to $18.3 billion in fiscal 2026 and are subtracted from gross revenue to arrive at net revenue.",
    ],
    terms: [
      {
        term: "Interchange",
        definition:
          "A fee that generally flows from the merchant's bank to the cardholder's bank on each purchase. Visa sets default rates but generally doesn't receive this money itself.",
      },
      {
        term: "Client incentives",
        definition:
          "Payments and discounts Visa gives banks and other clients to use its network. Visa records them as a reduction of revenue.",
      },
      {
        term: "Fiscal 2026",
        definition: "Visa's financial year, October 1, 2025 to September 30, 2026.",
      },
    ],
    source: {
      ...visa10K,
      location: "Item 1. Business (Overview; Four-Party Model); Item 7. MD&A (Net Revenue); Item 1A (Business Risks)",
    },
  },
  metric: {
    status: "verified",
    shortName: "Payments volume growth",
    name: "Payments Volume (YoY increase, volume in constant dollars)",
    headline: "Payments volume on Visa-branded cards and other payment products rose 9% from a year earlier, in constant dollars.",
    howToRead:
      "Payments volume is the dollar value of purchases made with Visa-branded cards and other payment methods. It isn't Visa's revenue; it's the spending that Visa's service revenue is based on.",
    value: "9%",
    units: "Percent change in payments volume from the same quarter a year earlier, in constant dollars (excluding currency effects)",
    period: "Fiscal fourth quarter 2026: the three months ended September 30, 2026",
    contextLabel: "Other drivers",
    context:
      "Processed transactions rose 10% to 74.2 billion, and cross-border volume excluding transactions within Europe rose 14% in constant dollars.",
    whyItMatters:
      "Payments volume is the main driver of service revenue, Visa's second-largest revenue line, and Visa recognizes service revenue based on the previous quarter's volume. Constant-dollar figures remove exchange-rate swings, so the number reflects spending rather than currency moves.",
    source: { ...visaQ4FY2026, location: "Key Business Drivers table; Fiscal Fourth Quarter 2026 Financial Highlights" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-10-27",
    headline: "Fiscal fourth-quarter and full-year 2026 results",
    whatHappened:
      "Net revenue for the fiscal year ended September 30, 2026 rose 15% to a record $45.9 billion. Fourth-quarter net revenue rose 13% to $12.1 billion. Visa also raised its quarterly dividend 16%, to $0.780 per share.",
    whyInvestigate:
      "Fourth-quarter earnings per share rose 22% as reported but 17% on Visa's non-GAAP basis. The gap partly reflects litigation provisions for the interchange multidistrict litigation: $469 million this quarter against $899 million a year earlier, for that case and other legal matters. Visa recorded such provisions in both fiscal years, so compare the two measures.",
    source: visaQ4FY2026,
  },
  risk: {
    status: "verified",
    heading:
      "Increased scrutiny and regulation of fees, operating rules and related practices of the global payments industry, could harm our business.",
    summary:
      "Regulators worldwide are extending their oversight of payment fees and network rules. The U.S. caps debit interchange for large banks and has proposed further cuts, Congress has reintroduced the Credit Card Competition Act to require routing choices on credit cards, and the EU caps interchange too. Visa generally doesn't receive interchange itself, but warns that lower interchange can make its network less attractive to banks and steer spending to other payment methods.",
    source: { ...visa10K, location: "Item 1A. Risk Factors (Regulatory Risks)" },
  },
  nextQuestion: {
    status: "verified",
    question: "Are the incentives Visa pays banks and other clients taking a growing share of its revenue before incentives?",
    howToStart:
      "Add Visa's four revenue categories (service, data processing, international transaction and other revenue) to get revenue before incentives: $64.2 billion in fiscal 2026, up 15%. Client incentives were $18.3 billion, up 16%, or 28.5% of that total, compared with 28.3% in fiscal 2025. In the fiscal fourth quarter they were 29.7% ($5.1 billion of $17.3 billion). Every Visa 10-Q and 10-K lists the revenue categories and client incentives in MD&A, with the reasons for each change.",
    conceptQuestion: {
      question:
        "Why might a payments network become more valuable as more cardholders and merchants use it, and what could weaken that advantage?",
      concept: "Network effects (economic moat)",
    },
    startHere: { ...visa10K, location: "Item 7. MD&A, Results of Operations: Net Revenue" },
  },
};
