import type { Company, Source } from "../types";

/*
 * Intuitive Surgical (ISRG). Every claim is logged in docs/source-verification.md.
 */

const intuitive10K: Source = {
  title: "Intuitive Surgical, Inc. Form 10-K for the fiscal year ended December 31, 2025",
  publisher: "Intuitive Surgical, Inc., annual report filed with the SEC",
  url: "https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm",
  publishedDate: "2026-02-03",
};

const intuitiveQ32026: Source = {
  title: "Intuitive Announces Third Quarter Earnings",
  publisher: "Intuitive Surgical, Inc., earnings release (Exhibit 99.1 to Form 8-K)",
  url: "https://www.sec.gov/Archives/edgar/data/1035267/000103526726000067/q326ex-991earningsrelease.htm",
  publishedDate: "2026-10-20",
};

export const intuitiveSurgical: Company = {
  ticker: "ISRG",
  name: "Intuitive Surgical",
  cik: "0001035267",
  sector: "health-care",
  industry: "Surgical robots and instruments",
  oneLiner:
    "Makes the da Vinci surgical robot and the Ion lung-biopsy system, and sells hospitals the instruments and service to keep using them.",
  hook: {
    text: "Surgeons performed about 3.2 million procedures on da Vinci systems in 2025, about 18% more than in 2024.",
    source: { ...intuitive10K, location: "Item 7. MD&A, Procedures table" },
  },
  themes: [
    {
      theme: "repeat-revenue",
      mechanism: "Supplies for every procedure",
      reason:
        "Instruments wear out or expire with use and must be replaced, and hospitals also pay for service and leases: recurring revenue that made up 84% of Intuitive's 2025 revenue.",
      source: { ...intuitive10K, location: "Item 7. MD&A (Revenue; Recurring Revenue)" },
    },
  ],
  lastReviewed: "2026-12-03",
  howItMakesMoney: {
    status: "verified",
    paragraphs: [
      "Intuitive makes the da Vinci robotic-assisted surgical system, which surgeons use for minimally invasive operations such as hernia repairs, gallbladder removals and prostate cancer surgery, and the Ion system, first cleared for minimally invasive lung biopsies. A da Vinci system generally sells for $0.7 million to $3.1 million, and hospitals can also lease one.",
      "Most of the money comes after a system is installed. The instruments and accessories used in each procedure wear out or expire and must be replaced, earning Intuitive roughly $900 to $3,700 per procedure. Hospitals also pay for service, and leases add payments over time.",
      "Intuitive counts instruments and accessories, service and operating leases as recurring revenue: $8.5 billion, or 84%, of its $10.1 billion in 2025 revenue. The remaining $1.6 billion was mostly up-front revenue from selling systems.",
    ],
    terms: [
      {
        term: "Minimally invasive surgery",
        definition: "Operations done through small incisions instead of one large opening.",
      },
      {
        term: "Instruments and accessories",
        definition:
          "The tools attached to or used with the robot during a procedure. Each has a limited life, so hospitals keep buying them.",
      },
      {
        term: "Operating lease",
        definition:
          "An arrangement where a hospital pays to use a system over time instead of buying it. Some of Intuitive's leases charge by how much the system is used.",
      },
    ],
    source: { ...intuitive10K, location: "Item 1. Business; Item 7. MD&A (Revenue; Product Revenue; Recurring Revenue)" },
  },
  metric: {
    status: "verified",
    shortName: "Procedure growth",
    name: "Worldwide procedures (da Vinci and Ion combined), growth",
    headline:
      "Procedures performed on Intuitive's systems grew about 15% from a year earlier.",
    howToRead:
      "This counts operations and biopsies hospitals performed with Intuitive's systems, not revenue. Each one uses instruments and accessories Intuitive sells, so procedures drive most of its recurring revenue.",
    value: "15%",
    units: "Approximate percent change in the number of procedures performed with da Vinci and Ion systems, from the same quarter a year earlier",
    period: "Third quarter of 2026: the three months ended September 30, 2026",
    reportingPeriod: { start: "2026-07-01", end: "2026-09-30" },
    contextLabel: "By system",
    context: "Da Vinci procedures grew about 14%, and Ion procedures about 31%.",
    whyItMatters:
      "In the same quarter, instruments and accessories revenue rose 18% to $1.80 billion, which Intuitive attributes primarily to procedure growth. For all of 2026 it expects worldwide da Vinci procedures to grow about 14% to 15%.",
    source: { ...intuitiveQ32026, location: "Q3 Highlights; Q3 Financial Summary; 2026 Financial Outlook" },
  },
  update: {
    status: "verified",
    publishedDate: "2026-10-20",
    headline: "Third-quarter 2026 results",
    reportingPeriod: { start: "2026-07-01", end: "2026-09-30" },
    whatHappened:
      "For the quarter ended September 30, 2026, revenue rose 22% to $3.05 billion, and Intuitive placed 546 da Vinci systems, up from 427 a year earlier. GAAP earnings fell to $1.49 per diluted share from $1.95.",
    whyInvestigate:
      "The drop reflects a $450 million charge to settle antitrust class action litigation, $0.99 per share after tax, which still needs court approval. Excluding that and other items, non-GAAP earnings rose to $3.00 from $2.40. The settlement also includes agreed injunctive relief, so check what it changes in how Intuitive does business.",
    source: { ...intuitiveQ32026, location: "Q3 Highlights; Q3 Financial Summary" },
  },
  risk: {
    status: "verified",
    heading:
      "Our commercial landscape is highly competitive, and customers may choose our competitors’ products or services or may not accept robotic-assisted medical procedures, which could result in reduced revenue and loss of customers.",
    summary:
      "Robotic surgery competes with open and laparoscopic surgery, drugs and other treatments, and with a growing list of robotic-system makers, including Johnson & Johnson and Medtronic, and increasingly in China. Intuitive gives an example: weight-loss drugs have reduced bariatric procedures, including those done with da Vinci. It also warns that third-party service providers could compete with it on price.",
    source: { ...intuitive10K, location: "Item 1A. Risk Factors (Risks Relating to Our Business)" },
  },
  nextQuestion: {
    status: "verified",
    question:
      "Is Intuitive's instruments-and-accessories revenue growing faster or slower than the number of procedures, and why?",
    howToStart:
      "In 2025, instruments and accessories revenue rose 19% while da Vinci procedures grew about 18% and Ion procedures about 51%, and Intuitive cited an unfavorable procedure mix as a partial offset. In the third quarter of 2026, it rose 18% against about 14% da Vinci and 31% Ion procedure growth. Each quarterly release gives both figures, and the annual report explains what moved revenue per procedure, which ranges from about $900 to $3,700.",
    conceptQuestion: {
      question:
        "Intuitive placed 291 of its 546 da Vinci systems in the third quarter under operating leases. How does leasing a system instead of selling it change when Intuitive records the revenue?",
      concept: "Revenue recognition for sales vs. leases",
    },
    startHere: { ...intuitive10K, location: "Item 7. MD&A, Product Revenue" },
  },
};
