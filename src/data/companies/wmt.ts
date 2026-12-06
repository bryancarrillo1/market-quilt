import type { Company, Source } from "../types";

/*
 * Walmart (WMT). Every claim is logged in docs/source-verification.md.
 */

const walmart10K: Source = {
  title: "Walmart Inc. Form 10-K for the fiscal year ended January 31, 2026",
  publisher: "Walmart Inc., annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/104169/000010416926000055/wmt-20260131.htm",
  publishedDate: "2026-03-13",
};

const walmart10Q: Source = {
  title: "Walmart Inc. Form 10-Q for the quarterly period ended October 31, 2026",
  publisher: "Walmart Inc., quarterly report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/104169/000010416926000174/wmt-20261031.htm",
  publishedDate: "2026-11-30",
};

const walmartQ3FY2027: Source = {
  title: "Walmart reports third quarter results",
  publisher: "Walmart Inc., earnings release (Exhibit 99.1 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/104169/000010416926000168/earningsreleasefy27q3.htm",
  publishedDate: "2026-11-19",
};

export const walmart: Company = {
  ticker: "WMT",
  name: "Walmart",
  cik: "0000104169",
  sector: "consumer-staples",
  industry: "Supercenters and warehouse clubs",
  oneLiner:
    "Runs Walmart stores, Sam's Club warehouse clubs and their websites, selling groceries and general merchandise at everyday low prices.",
  hook: {
    text: "Walmart's goal is to grow operating income faster than sales, partly by expanding higher-margin businesses such as digital advertising.",
    source: { ...walmart10Q, location: "Item 2. MD&A (Margin)" },
  },
  themes: [],
  lastReviewed: "2026-11-30",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "Walmart sells groceries and general merchandise in stores and online. Its strategy is \"everyday low prices\": keeping prices low every day instead of relying on frequent promotions, while tightly controlling its own costs so the savings can be passed on to customers.",
      "Most of the business is in the U.S. In fiscal 2026, Walmart U.S. stores and walmart.com had $483.0 billion in net sales, 68% of the company total. Sam's Club U.S. warehouse clubs added $93.0 billion, and operations in other countries, including Mexico, Canada, China and India, made up about 19%.",
      "Walmart also earns money from memberships (Walmart+ and Sam's Club), advertising it sells to brands, and services for online marketplace sellers. Some of this appears as \"membership and other income\" ($2.1 billion last quarter, next to $186.8 billion in net sales), and some is recorded within sales or as a reduction in the cost of goods.",
    ],
    terms: [
      {
        term: "Everyday low prices (EDLP)",
        definition:
          "Walmart's pricing approach: a low price every day, so customers don't have to wait for sales.",
      },
      {
        term: "Membership and other income",
        definition:
          "Membership fees plus other items such as rental income, recycling income and unused gift card balances.",
      },
      {
        term: "Fiscal 2027",
        definition:
          "Walmart's financial year ending January 31, 2027. Its third quarter covers August through October 2026.",
      },
    ],
    source: {
      ...walmart10K,
      location: "Item 1. Business (General; Walmart U.S. Segment); Item 1A (International and tax and trade risks)",
    },
  },
  metric: {
    status: "verified",
    shortName: "Walmart U.S. comparable sales, excluding fuel",
    name: "Comp sales (ex. fuel), Walmart U.S. (U.S. comparable sales results, Without Fuel)",
    headline: "Walmart U.S. comparable sales rose 2.9% from a year earlier, excluding fuel.",
    howToRead:
      "Comparable sales measure dollars spent at stores open at least a year, including online orders. Walmart splits the change into transactions (how many purchases) and average ticket (spending per purchase).",
    value: "2.9%",
    units:
      "Percent change in sales dollars at stores open at least 12 months, including eCommerce, from the same 13 weeks a year earlier",
    period: "13 weeks ended October 30, 2026 (third quarter of fiscal 2027)",
    contextLabel: "What drove it",
    context:
      "Transactions rose 1.5% and average ticket rose 1.4%. In the same quarter a year earlier, comparable sales rose 4.5%.",
    whyItMatters:
      "Walmart U.S. produced 68% of Walmart's net sales in fiscal 2026, so its comparable sales are the clearest read on the core business. Walmart leaves out fuel because gas prices are volatile. It also says lower prices in health and wellness, tied to \"maximum fair price\" regulation, held back comparable sales by about 0.7 percentage points.",
    source: { ...walmartQ3FY2027, location: "Walmart U.S. table; U.S. comparable sales results (Supplemental Financial Information)" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-11-19",
    headline: "Third-quarter fiscal 2027 results",
    whatHappened:
      "Revenue rose 5.2% to $188.8 billion. Global eCommerce sales grew 17% (23% at Walmart U.S.), the global advertising business grew 25%, and membership fee revenue grew 17%. Walmart raised its full-year outlook and now expects net sales to grow 4.9% to 5.2% in constant currency.",
    whyInvestigate:
      "Operating income rose 16.0% as reported, but only 5.5% on Walmart's adjusted, constant-currency basis. One reason is that the international business was comparing against a $0.7 billion share-based compensation charge at PhonePe a year earlier. Look at both figures before judging how fast profit is growing.",
    source: walmartQ3FY2027,
  },
  risk: {
    status: "verified",
    heading:
      "Changes in tax and trade laws, regulations and interpretations could materially adversely affect our financial performance.",
    summary:
      "Walmart U.S. and Sam's Club U.S. produced about 82% of Walmart's net sales in fiscal 2026, and a significant portion of the general merchandise they sell is made in other countries. Walmart says tariffs raised both what it pays for merchandise and the prices it charges in fiscal 2026. It expects the dynamic tariff environment to continue, with an impact that could be material.",
    source: {
      ...walmart10K,
      location: "Item 1A. Risk Factors (Legal, Tax, Regulatory, Compliance, Reputational and Other Risks)",
    },
  },
  nextQuestion: {
    status: "verified",
    question:
      "When Walmart's profit grows faster than its sales, what does Walmart say is driving the change in its margins?",
    howToStart:
      "Walmart's long-term goal is operating income growing faster than net sales. In the quarter ended October 31, 2026, Walmart U.S. operating income rose 9.0% on net sales growth of 3.6%, and tariff refunds were only about $0.1 billion; Walmart credits the quarter's higher gross profit rate mainly to business and merchandise mix in Walmart U.S. and the timing of a Flipkart sales event. Over the nine months, Walmart U.S. operating income rose 11.6% on sales growth of 3.8%, and Walmart received about $3.0 billion of tariff refunds, mostly in Walmart U.S., which it says also lifted the nine-month gross profit rate. The 10-Q's MD&A (Margin) and segment note give these figures and drivers each quarter. Advertising is reported only as growth rates, not in dollars.",
    conceptQuestion: {
      question:
        "Walmart's operating margin is only a few percent of sales. Why does that make small changes in its costs or business mix matter so much to its profit?",
      concept: "Operating margin",
    },
    startHere: { ...walmart10Q, location: "Item 2. MD&A (Margin); Note 6. Segments and Disaggregated Revenue; Note 5 (Gain Contingencies)" },
  },
};
