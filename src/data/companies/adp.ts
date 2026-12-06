import type { Company, Source } from "../types";

/*
 * ADP (Automatic Data Processing, ADP). Every claim is logged in docs/source-verification.md.
 */

const adp10K: Source = {
  title: "Automatic Data Processing, Inc. Form 10-K for the fiscal year ended June 30, 2026",
  publisher: "Automatic Data Processing, Inc., annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/adp-20260630.htm",
  publishedDate: "2026-08-05",
};

const adp10Q: Source = {
  title: "Automatic Data Processing, Inc. Form 10-Q for the quarterly period ended September 30, 2026",
  publisher: "Automatic Data Processing, Inc., quarterly report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/8670/000000867026000044/adp-20260930.htm",
  publishedDate: "2026-10-30",
};

const adpQ1FY2027: Source = {
  title: "ADP Reports First Quarter Fiscal 2027 Results",
  publisher: "Automatic Data Processing, Inc., earnings release (Exhibit 99 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/8670/000000867026000033/q1fy27exhibit99.htm",
  publishedDate: "2026-10-28",
};

export const adp: Company = {
  ticker: "ADP",
  name: "ADP",
  cik: "0000008670",
  sector: "industrials",
  industry: "Payroll and HR services",
  oneLiner:
    "Runs payroll, payroll-tax filing and HR services for more than 1.1 million employers, paying about one in six U.S. workers.",
  hook: {
    text: "ADP holds clients' payroll and tax money until it's paid out, about $40 billion on average in fiscal 2026, and earns interest on it.",
    source: { ...adp10K, location: "Item 7. MD&A, Total Revenues" },
  },
  themes: [
    {
      theme: "behind-other-businesses",
      mechanism: "Paid by employers",
      reason:
        "Its paying clients are employers, from one-person businesses to large enterprises, and no single client brought in more than 2% of its fiscal 2026 revenue.",
      source: { ...adp10K, location: "Item 1. Business (Reportable Segments; Clients and Client Contracts)" },
    },
    {
      theme: "repeat-revenue",
      mechanism: "Clients that stay for years",
      reason:
        "ADP says long-term client relationships give it recurring revenue, and it estimates that Employer Services clients stay about 13 years.",
      source: { ...adp10K, location: "Item 1. Business (Clients and Client Contracts)" },
    },
  ],
  lastReviewed: "2026-12-03",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "ADP runs payroll for employers: it prepares paychecks and pay statements and, in the U.S., files payroll tax returns on clients' behalf. It also sells benefits administration, time tracking, HR and recruiting tools. It serves more than 1.1 million clients and pays about 26 million U.S. workers, roughly one in six.",
      "Most revenue is fees for these services, often a fixed fee per transaction, such as per employee paid. In its PEO business, ADP TotalSource, ADP co-employs a client's workers and provides their benefits and workers' compensation coverage. PEO revenue was $7.1 billion of ADP's $21.9 billion total in fiscal 2026, including $4.6 billion of benefit costs it passes through at no margin.",
      "ADP also holds clients' payroll and tax money between collecting it and paying it out, and invests it. Interest on those funds was $1.35 billion in fiscal 2026, about 6% of revenue.",
    ],
    terms: [
      {
        term: "PEO (professional employer organization)",
        definition:
          "A service where ADP becomes the co-employer of a client's workers, handling pay, benefits and related compliance.",
      },
      {
        term: "Funds held for clients",
        definition:
          "Money clients send ADP to cover paychecks and payroll taxes, which ADP holds briefly before paying it out.",
      },
      {
        term: "Fiscal 2026",
        definition: "ADP's year ended June 30, 2026.",
      },
    ],
    source: {
      ...adp10K,
      location:
        "Item 1. Business (Reportable Segments; Payroll Services; Clients and Client Contracts); Item 7. MD&A (Total Revenues; PEO Services); Note 1 (Revenue Recognition)",
    },
  },
  metric: {
    status: "verified",
    shortName: "Pays per control",
    name: "United States pays per control",
    headline:
      "The number of employees on ADP clients' U.S. payrolls grew about 2% from a year earlier, counting the same clients.",
    howToRead:
      "This tracks hiring at existing clients, not ADP's revenue or how many new clients it wins. ADP charges many clients per employee paid, so more employees on their payrolls means more fees.",
    value: "2%",
    units:
      "Approximate percent change in the number of employees on processed U.S. payrolls, same-store basis, for a subset of Employer Services clients",
    period: "First quarter of fiscal 2027: the three months ended September 30, 2026",
    whyItMatters:
      "ADP lists growth in pays per control as one reason Employer Services revenue rose, alongside new business, client retention, pricing and interest on client funds. Because it reflects employment at clients, a weaker job market would show up here.",
    source: { ...adp10Q, location: "Part I, Item 2. MD&A (Executive Overview; Employer Services)" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-10-28",
    headline: "First-quarter fiscal 2027 results",
    whatHappened:
      "For the quarter ended September 30, 2026, revenue rose 6% to $5.5 billion and diluted earnings per share rose 14% to $2.83. ADP raised its full-year guidance for revenue and adjusted EPS growth, and now expects revenue to grow about 6%.",
    whyInvestigate:
      "Interest on clients' funds rose 15% to $329 million, faster than revenue, as average balances grew 6% and the yield rose to 3.6%. ADP expects $1.59 billion to $1.61 billion of it this fiscal year, based on interest-rate futures and yield curves, so a different path for rates would change that figure.",
    source: { ...adpQ1FY2027, location: "Highlights; First Quarter Segment Results; Fiscal 2027 Outlook" },
  },
  risk: {
    status: "verified",
    heading: "Political, economic and social factors may materially adversely affect our business and financial results",
    summary:
      "ADP says a slowdown in the economy, lower employment levels (including as a result of AI), or changes in interest rates or inflation could hurt its business, and clients may cut spending or renegotiate contracts. When employment falls, client fund balances can shrink, and selling investments to match them could bring losses and less interest income.",
    source: { ...adp10K, location: "Item 1A. Risk Factors (Business and Industry Risks)" },
  },
  nextQuestion: {
    status: "verified",
    question:
      "How much of ADP's growth comes from interest on clients' funds, and how would lower interest rates change it?",
    howToStart:
      "In fiscal 2026, interest on funds held for clients was $1.35 billion of $21.9 billion in revenue, about 6%. It rose $166 million as average balances grew 7.4% to $40.4 billion and the average rate rose to 3.4%. The 10-K estimates that a 25 basis point change in short- and intermediate-term rates would change pre-tax earnings by about $21 million over the next 12 months. Each quarterly release updates the balance, yield and interest.",
    conceptQuestion: {
      question:
        "ADP earns interest on money clients have handed over but it hasn't yet paid out. Why can holding other people's money for a short time be valuable to a business, and what could make it less so?",
      concept: "Float",
    },
    startHere: { ...adp10K, location: "Item 7. MD&A (Total Revenues); Item 7A. Quantitative and Qualitative Disclosures About Market Risk" },
  },
};
