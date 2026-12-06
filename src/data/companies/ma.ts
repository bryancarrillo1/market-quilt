import type { Company, Source } from "../types";

/*
 * Mastercard (MA). Every claim is logged in docs/source-verification.md.
 */

const mastercard10K: Source = {
  title: "Mastercard Incorporated Form 10-K for the fiscal year ended December 31, 2025",
  publisher: "Mastercard Incorporated, annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000013/ma-20251231.htm",
  publishedDate: "2026-02-11",
};

const mastercard10Q: Source = {
  title: "Mastercard Incorporated Form 10-Q for the quarterly period ended September 30, 2026",
  publisher: "Mastercard Incorporated, quarterly report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000124/ma-20260930.htm",
  publishedDate: "2026-10-29",
};

const mastercardQ32026: Source = {
  title: "Mastercard Incorporated Reports Third Quarter 2026 Financial Results",
  publisher: "Mastercard Incorporated, earnings release (Exhibit 99.1 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000122/ma09302026-exx991xearnings.htm",
  publishedDate: "2026-10-29",
};

export const mastercard: Company = {
  ticker: "MA",
  name: "Mastercard",
  cik: "0001141391",
  sector: "financials",
  industry: "Payment networks",
  oneLiner:
    "Runs a card network that links shoppers' banks with merchants' banks, and sells services such as security, data insights and processing.",
  hook: {
    text: "Value-added services were 41% of Mastercard's net revenue in the third quarter of 2026, up from 40% a year earlier.",
    source: { ...mastercard10Q, location: "Note 3. Revenue" },
  },
  themes: [
    {
      theme: "behind-other-businesses",
      mechanism: "Paid by banks",
      reason:
        "Mastercard charges its network fees, 59% of its 2025 net revenue, to card-issuing banks, merchants' banks and other market participants, not to cardholders.",
      source: { ...mastercard10K, location: "Note 3. Revenue (Payment network; net revenue by category); Item 1. Business" },
    },
  ],
  lastReviewed: "2026-11-30",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "Mastercard runs a payments network that links the banks that issue its cards (issuers) with the banks that handle card payments for merchants (acquirers). It doesn't issue cards, extend credit, or set the interest rates and fees cardholders pay.",
      "It earns money from these customers in two ways. Payment network revenue ($5.7 billion of $9.8 billion in net revenue in the third quarter of 2026) comes from fees based on the dollars spent on Mastercard-branded cards and from processing (\"switching\") transactions. Value-added services and solutions ($4.1 billion) include security, data insights, consumer engagement programs, authentication and processing services.",
      "To win and keep bank customers, Mastercard pays rebates and incentives. In the third quarter these came to $6.4 billion, up 18%, and payment network revenue is reported after subtracting them.",
    ],
    terms: [
      {
        term: "Switching",
        definition:
          "Routing a card payment between the merchant's bank and the cardholder's bank: authorizing it, then clearing and settling the money.",
      },
      {
        term: "Value-added services and solutions",
        definition:
          "Services Mastercard sells on top of its network, such as security tools, data analytics, loyalty programs and payment processing.",
      },
      {
        term: "Rebates and incentives",
        definition:
          "Payments and discounts Mastercard gives customers under contract, often tied to how many cards they issue or how many transactions they bring.",
      },
    ],
    source: {
      ...mastercard10Q,
      location: "Note 3. Revenue; Item 2. MD&A (Net Revenue; Key Metrics related to the Payment Network)",
    },
  },
  metric: {
    status: "verified",
    shortName: "Cross-border volume growth",
    name: "Cross-border volume growth (local currency basis)",
    headline:
      "Cross-border spending on Mastercard-branded cards rose 11% from a year earlier, on a local currency basis.",
    howToRead:
      "Cross-border volume is spending where the card was issued in one country and the merchant is in another. It measures spending, not Mastercard's revenue.",
    value: "11%",
    units: "Percent change in cross-border dollar volume from the same quarter a year earlier, in local currency (excluding exchange-rate effects)",
    period: "Third quarter of 2026: the three months ended September 30, 2026",
    contextLabel: "Related figures",
    context:
      "Gross dollar volume, which includes domestic spending, rose 7%. Cross-border assessments, the standard fees Mastercard charges on this activity before rebates and incentives, rose 16% to $3.8 billion.",
    whyItMatters:
      "Cross-border spending is growing faster than overall spending, and cross-border assessments are the second-largest category of fees Mastercard charges. Mastercard notes that an economic slowdown could reduce both domestic and cross-border spending.",
    source: { ...mastercard10Q, location: "Item 2. MD&A, Key Metrics related to the Payment Network" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-10-29",
    headline: "Third-quarter 2026 results",
    whatHappened:
      "Net revenue rose 14% to $9.8 billion and diluted earnings per share rose 22% to $5.28. Payment network net revenue grew 11% and value-added services and solutions grew 19%. Mastercard's customers had issued 3.8 billion Mastercard and Maestro-branded cards.",
    whyInvestigate:
      "Operating income rose 16%, less than earnings per share, partly because the effective tax rate fell to 19.4% from 21.5%, which Mastercard attributes partly to higher discrete tax benefits. Compare the two to see how much of the earnings growth came from taxes.",
    source: mastercardQ32026,
  },
  risk: {
    status: "verified",
    heading:
      "Disintermediation from stakeholders both within and outside of the payments value chain could harm our business.",
    summary:
      "Mastercard warns that others could cut it out of the payment process. Merchants and processors may route transactions directly between banks. Industry participants are building account-based payment systems that compete with card networks, fintechs and technology companies could build platforms that bypass it, and governments may promote their own national payment platforms.",
    source: { ...mastercard10K, location: "Item 1A. Risk Factors (Competition and Technology)" },
  },
  nextQuestion: {
    status: "verified",
    question:
      "How has the share of Mastercard's net revenue that comes from value-added services changed, and what does Mastercard say is driving it?",
    howToStart:
      "Value-added services and solutions were 41.4% of net revenue in the third quarter of 2026 ($4.1 billion of $9.8 billion), up from 39.8% a year earlier. Mastercard credits their growth to its key drivers (the same volume and transaction trends behind its network revenue), demand for its services and pricing, without saying how much came from each. That means the revenue mix alone doesn't show how independent these services are from the card network. Track both revenue lines in Note 3 of each 10-Q, and see Item 1 of the 10-K for what the services include.",
    conceptQuestion: {
      question:
        "Mastercard kept about 60 cents of operating income from each dollar of net revenue last quarter. How does that compare with Visa or a retailer like Walmart, and what about each business explains the difference?",
      concept: "Operating margin",
    },
    startHere: { ...mastercard10Q, location: "Note 3. Revenue; Item 2. MD&A, Net Revenue" },
  },
};
