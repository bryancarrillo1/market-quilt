import type { Company, Source } from "../types";

/*
 * Microsoft (MSFT). Every claim is logged in docs/source-verification.md.
 */

const microsoft10Q: Source = {
  title: "Microsoft Corporation Form 10-Q for the quarterly period ended September 30, 2026",
  publisher: "Microsoft Corporation, quarterly report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm",
  publishedDate: "2026-10-28",
};

const microsoftQ1FY2027: Source = {
  title: "Microsoft Announces First Quarter Results",
  publisher: "Microsoft Corporation, press release (Exhibit 99.1 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/789019/000119312526436122/msft-ex99_1.htm",
  publishedDate: "2026-10-28",
};

export const microsoft: Company = {
  ticker: "MSFT",
  name: "Microsoft",
  cik: "0000789019",
  sector: "technology",
  industry: "Software and cloud",
  oneLiner:
    "Rents out computing power and AI infrastructure through its Azure cloud, and sells software such as Microsoft 365 and Windows.",
  hook: {
    text: "Microsoft's spending on property and equipment roughly doubled from a year earlier, to $39.4 billion in its latest quarter.",
    source: { ...microsoft10Q, location: "Cash Flows Statements (Additions to property and equipment)" },
  },
  themes: [
    {
      theme: "behind-other-businesses",
      mechanism: "Paid by organisations using its cloud",
      reason:
        "Microsoft Cloud, which Microsoft counts as commercial revenue (Azure, Microsoft 365 for organisations and industry software such as Dynamics 365), was $63.9 billion, 69% of its latest quarterly revenue.",
      source: {
        ...microsoft10Q,
        location: "Part I, Item 2. MD&A (Overview: Microsoft Cloud revenue; Metrics: commercial portion of revenue)",
      },
    },
    {
      theme: "repeat-revenue",
      mechanism: "Subscriptions and contracts",
      reason:
        "Organisations and households pay for Microsoft 365 by subscription, and business customers have $677 billion of contracted revenue still to recognize, about 30% of it within 12 months.",
      source: { ...microsoft10Q, location: "Note 16. Segment Information (product descriptions); Note 11. Unearned Revenue" },
    },
  ],
  lastReviewed: "2026-11-30",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "Microsoft sells software and cloud services, mostly to businesses. Its largest product line is Azure, which rents out computing, storage and AI infrastructure that customers pay for as they use it. Azure brought in $33.2 billion of Microsoft's $92.3 billion in revenue in the quarter ended September 30, 2026.",
      "Next is Microsoft 365 cloud ($27.8 billion): Microsoft 365 subscriptions for businesses and consumers, Copilot AI assistants, GitHub and security tools. Microsoft also licenses software such as Windows Server and SQL Server that customers run on their own computers. On the consumer side it earns money from search and advertising (Bing and LinkedIn), Xbox, and Windows licences sold through PC makers.",
      "Much of this revenue is contracted in advance. Business customers had committed to $677 billion of future revenue that Microsoft hadn't yet recognized, and Microsoft expects to recognize about 30% of its total backlog over the next 12 months.",
    ],
    terms: [
      {
        term: "Consumption-based",
        definition:
          "Customers pay for how much computing, storage or AI processing they use, rather than a fixed fee.",
      },
      {
        term: "Commercial remaining performance obligation",
        definition:
          "Revenue business customers have committed to under contract that Microsoft will recognize in future periods. In effect, a backlog.",
      },
      {
        term: "Fiscal 2027",
        definition:
          "Microsoft's financial year, July 1, 2026 to June 30, 2027. Its first quarter is July to September 2026.",
      },
    ],
    source: {
      ...microsoft10Q,
      location: "Part I, Item 1: Note 16 Segment Information and Geographic Data; Note 11 Unearned Revenue",
    },
  },
  metric: {
    status: "verified",
    shortName: "Azure revenue growth",
    name: "Azure revenue growth",
    headline: "Azure revenue grew 48% from a year earlier, to $33.2 billion.",
    howToRead:
      "This is growth in revenue, not profit. Because Azure is consumption-based, its revenue rises as customers run more computing work on it, including AI workloads on GPU chips.",
    value: "48%",
    units: "Percent change in Azure revenue from the same quarter a year earlier (as reported, not adjusted for currency)",
    period: "First quarter of fiscal 2027: the three months ended September 30, 2026",
    contextLabel: "Profitability",
    context:
      "Microsoft Cloud gross margin percentage decreased to 66%. Microsoft attributes this to the sales mix shifting toward Azure, offset in part by margin improvements, primarily in Azure.",
    whyItMatters:
      "Azure was about 36% of Microsoft's revenue this quarter, its largest single product line. Microsoft says the payoff from its heavy data-centre and AI spending depends in part on customers continuing to use Azure to build and run AI workloads.",
    source: { ...microsoft10Q, location: "Part I, Item 2. MD&A: Overview, Metrics and Reportable Segments" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-10-28",
    headline: "First-quarter fiscal 2027 results",
    whatHappened:
      "For the quarter ended September 30, 2026, revenue rose 19% to $92.3 billion and diluted earnings per share rose 32% to $4.92. Microsoft Cloud revenue grew 30% to $63.9 billion. Microsoft also now reports two segments, Agents and Infra and Devices and Consumer, after changes announced in September 2026.",
    whyInvestigate:
      "Part of the jump in earnings per share came from Microsoft's investment in OpenAI: excluding it, earnings per share rose 18%, to $4.89. A year earlier, OpenAI-related losses had reduced earnings per share by $0.41, which makes the comparison look stronger.",
    source: microsoftQ1FY2027,
  },
  risk: {
    status: "verified",
    heading:
      "Our cloud and AI strategy requires substantial investments and depends on evolving customer demand, technological developments, competitive dynamics, and regulatory conditions, any of which could adversely affect our business, financial condition, and results of operations.",
    summary:
      "Microsoft is building data centres, buying components and securing energy for AI at significant scale and on an accelerated timeline, ahead of fully developed revenue streams. It warns that the revenue may not arrive when or at the level it expects, and that customers could move AI work to competing platforms or their own systems.",
    source: { ...microsoft10Q, location: "Part II, Item 1A. Risk Factors (Strategic and Competitive Risks)" },
  },
  nextQuestion: {
    status: "verified",
    question: "Is Microsoft's reported capital spending growing faster than its cloud revenue?",
    howToStart:
      "Microsoft doesn't report data-centre spending on its own. The closest figure is companywide additions to property and equipment, which also cover other facilities and computer systems, so treat it as a proxy. In the quarter ended September 30, 2026, it was $39.4 billion, about double the $19.4 billion a year earlier, while Microsoft Cloud revenue grew 30%. Compare the two in each 10-Q: spending is in the cash flow statement and cloud revenue in MD&A. Microsoft also leases data centres, so check the leases note (Note 12) for new finance leases, which are reported separately from that figure.",
    conceptQuestion: {
      question:
        "How does Microsoft's free cash flow compare with its net income, and why might the gap widen while it is building data centres?",
      concept: "Free cash flow",
    },
    startHere: { ...microsoft10Q, location: "Cash Flows Statements; Item 2. MD&A; Note 12 Leases" },
  },
};
