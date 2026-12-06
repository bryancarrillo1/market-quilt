/**
 * Evidence extraction: code only, no model. Reads a stored earnings release
 * and Company Facts and returns evidence records with the exact excerpt,
 * section, period, units and accounting basis of every figure.
 *
 * The patterns target Intuitive Surgical's earnings-release wording. A new
 * company needs its own patterns; a pattern that stops matching produces no
 * evidence, and the drafter then reports "insufficient_evidence" rather than
 * guessing.
 */
import type { CompanyFact, CompanyFactsFile, StoredDocument } from "./fixtures.ts";
import type {
  AccountingBasis,
  Calculation,
  EvidenceRecord,
  EvidenceValue,
  QuarterPeriod,
  UnitKind,
  ValueRole,
} from "./types.ts";

// ---------- Periods and dates ----------

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
export const ORDINALS = ["First", "Second", "Third", "Fourth"] as const;
const ORDINAL_INDEX: Record<string, 1 | 2 | 3 | 4> = { first: 1, second: 2, third: 3, fourth: 4 };

/** "September 30, 2026" → "2026-09-30". */
export function parseLongDate(text: string): string {
  const m = /^(\w+) (\d{1,2}), (\d{4})$/.exec(text.trim());
  const month = m ? MONTHS.indexOf(m[1]) + 1 : 0;
  if (!m || month === 0) throw new Error(`Not a date: "${text}"`);
  return `${m[3]}-${String(month).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

/** "2026-09-30" → "September 30, 2026". */
export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function quarterPeriod(year: number, quarter: 1 | 2 | 3 | 4): QuarterPeriod {
  const startMonth = (quarter - 1) * 3 + 1;
  const endMonth = startMonth + 2;
  const lastDay = new Date(Date.UTC(year, endMonth, 0)).getUTCDate();
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    kind: "quarter",
    year,
    quarter,
    start: `${year}-${pad(startMonth)}-01`,
    end: `${year}-${pad(endMonth)}-${pad(lastDay)}`,
  };
}

/** Calendar quarter that ends on this date (Intuitive's fiscal year is the calendar year). */
export function quarterEndingOn(iso: string): QuarterPeriod {
  const [year, month] = iso.split("-").map(Number);
  if (month % 3 !== 0) throw new Error(`${iso} is not a calendar quarter end`);
  const period = quarterPeriod(year, (month / 3) as 1 | 2 | 3 | 4);
  if (period.end !== iso) throw new Error(`${iso} is not a calendar quarter end`);
  return period;
}

export const priorYear = (p: QuarterPeriod) => quarterPeriod(p.year - 1, p.quarter);
export const samePeriod = (a: QuarterPeriod, b: QuarterPeriod) => a.start === b.start && a.end === b.end;

/** Every "third quarter of 2025" / "Third quarter 2026" mentioned in a passage. */
export function quarterMentions(text: string): { year: number; quarter: 1 | 2 | 3 | 4 }[] {
  return [...text.matchAll(/\b(first|second|third|fourth) quarter (?:of )?(\d{4})\b/gi)].map((m) => ({
    quarter: ORDINAL_INDEX[m[1].toLowerCase()],
    year: Number(m[2]),
  }));
}

// ---------- Document structure ----------

const SECTION_HEADING = /^(Q[1-4] Highlights|Q[1-4] Financial Summary|\d{4} Financial Outlook)$/;

/** The section heading a line sits under, or "Dateline" before the first heading. */
export function sectionOf(lines: string[], index: number): string {
  for (let i = index; i >= 0; i--) {
    if (SECTION_HEADING.test(lines[i])) return lines[i];
  }
  return "Dateline";
}

const DATELINE =
  /^[A-Z][A-Z., ]+, (\w+ \d{1,2}, \d{4}) – .*?today announced financial results for the quarter ended (\w+ \d{1,2}, \d{4})\./;

/** The release's own reporting period and publication date, read from its dateline. */
export function documentPeriod(doc: StoredDocument): { period: QuarterPeriod; published: string; line: number } | null {
  const line = doc.lines.findIndex((l) => DATELINE.test(l));
  if (line < 0) return null;
  const m = DATELINE.exec(doc.lines[line])!;
  return { period: quarterEndingOn(parseLongDate(m[2])), published: parseLongDate(m[1]), line };
}

// ---------- Release patterns ----------

const NUM = String.raw`(\d[\d,]*(?:\.\d+)?)`;
const QTR = String.raw`(first|second|third|fourth) quarter of (\d{4})`;
const QTR_LEAD = String.raw`(First|Second|Third|Fourth) quarter (\d{4})`;

const v = (raw: string, unit: UnitKind, metric: string, role: ValueRole = "current"): EvidenceValue => ({
  value: Number(raw.replace(/,/g, "")),
  unit,
  display: raw,
  metric,
  role,
});

interface ReleasePattern {
  topic: string;
  pattern: RegExp;
  basis: AccountingBasis;
  role: "current" | "outlook";
  values: (m: RegExpExecArray) => Record<string, EvidenceValue>;
}

const RELEASE_PATTERNS: ReleasePattern[] = [
  {
    topic: "procedures",
    pattern: new RegExp(
      String.raw`Worldwide procedures \(da Vinci and Ion combined\) grew approximately ${NUM}% compared with the ${QTR}\. Da Vinci procedures grew approximately ${NUM}%, and Ion procedures grew approximately ${NUM}%\.`,
    ),
    basis: "operating",
    role: "current",
    values: (m) => ({
      worldwide: v(m[1], "percent", "procedures.growth"),
      daVinci: v(m[4], "percent", "procedures.da-vinci.growth"),
      ion: v(m[5], "percent", "procedures.ion.growth"),
    }),
  },
  {
    topic: "placements",
    pattern: new RegExp(String.raw`The Company placed ${NUM} da Vinci surgical systems, compared with ${NUM} in the ${QTR}\.`),
    basis: "operating",
    role: "current",
    values: (m) => ({ current: v(m[1], "count", "placements.da-vinci"), prior: v(m[2], "count", "placements.da-vinci", "prior-year") }),
  },
  {
    topic: "revenue",
    pattern: new RegExp(
      String.raw`${QTR_LEAD} revenue of \$${NUM} billion increased ${NUM}%, compared with \$${NUM} billion in the ${QTR}\.`,
    ),
    basis: "GAAP",
    role: "current",
    values: (m) => ({
      current: v(m[3], "usd-billions", "revenue"),
      growth: v(m[4], "percent", "revenue.growth"),
      prior: v(m[5], "usd-billions", "revenue", "prior-year"),
    }),
  },
  {
    topic: "gaap-eps",
    pattern: new RegExp(
      String.raw`${QTR_LEAD} GAAP net income attributable to Intuitive Surgical, Inc\. was \$${NUM} (?:million|billion), or \$${NUM} per diluted share, compared with \$${NUM} (?:million|billion), or \$${NUM} per diluted share, in the ${QTR}\.`,
    ),
    basis: "GAAP",
    role: "current",
    values: (m) => ({
      current: v(m[4], "usd-per-diluted-share", "eps.gaap"),
      prior: v(m[6], "usd-per-diluted-share", "eps.gaap", "prior-year"),
    }),
  },
  {
    topic: "non-gaap-eps",
    pattern: new RegExp(
      String.raw`${QTR_LEAD} non-GAAP\* net income attributable to Intuitive Surgical, Inc\. was \$${NUM} (?:million|billion), or \$${NUM} per diluted share, compared with \$${NUM} (?:million|billion), or \$${NUM} per diluted share, in the ${QTR}\.`,
    ),
    basis: "non-GAAP",
    role: "current",
    values: (m) => ({
      current: v(m[4], "usd-per-diluted-share", "eps.non-gaap"),
      prior: v(m[6], "usd-per-diluted-share", "eps.non-gaap", "prior-year"),
    }),
  },
  {
    topic: "instruments-revenue",
    pattern: new RegExp(
      String.raw`${QTR_LEAD} instruments and accessories revenue increased by ${NUM}% to \$${NUM} billion, compared with \$${NUM} billion in the ${QTR}\. The increase in instruments and accessories revenue was primarily driven by approximately ${NUM}% growth in da Vinci procedure volume and approximately ${NUM}% growth in Ion procedure volume\.`,
    ),
    basis: "GAAP",
    role: "current",
    values: (m) => ({
      growth: v(m[3], "percent", "instruments-revenue.growth"),
      current: v(m[4], "usd-billions", "instruments-revenue"),
    }),
  },
  {
    topic: "procedure-outlook",
    pattern: new RegExp(String.raw`Worldwide da Vinci procedure growth of approximately ${NUM}% to ${NUM}% in (\d{4})\.`),
    basis: "operating",
    role: "outlook",
    values: (m) => ({
      low: v(m[1], "percent", "outlook.da-vinci-procedures.growth", "outlook-low"),
      high: v(m[2], "percent", "outlook.da-vinci-procedures.growth", "outlook-high"),
    }),
  },
  {
    topic: "settlement-charge",
    pattern: new RegExp(
      String.raw`${QTR_LEAD} GAAP net income attributable to Intuitive Surgical, Inc\. included a pre-tax charge of \$${NUM} million in connection with the settlement of previously disclosed antitrust class action litigation\. The (?:first|second|third|fourth) quarter \d{4} expense was \$${NUM} million, net of tax, or \$${NUM} per diluted share\.`,
    ),
    basis: "GAAP",
    role: "current",
    values: (m) => ({
      preTaxCharge: v(m[3], "usd-millions", "settlement.pre-tax-charge"),
      perShare: v(m[5], "usd-per-diluted-share", "settlement.after-tax-per-share"),
    }),
  },
  {
    topic: "settlement-approval",
    pattern: /The settlement remains subject to preliminary and final Court approval[^.]*\./,
    basis: "not-applicable",
    role: "current",
    values: () => ({}),
  },
  {
    topic: "non-gaap-reconciliation",
    pattern: /The non-GAAP\* measures are described below and are reconciled to the corresponding GAAP measures at the end of this release\./,
    basis: "not-applicable",
    role: "current",
    values: () => ({}),
  },
];

/** Evidence records from one stored earnings release. */
export function extractRelease(doc: StoredDocument): EvidenceRecord[] {
  const own = documentPeriod(doc);
  if (!own) return [];
  const base = {
    sourceKind: "filing-document" as const,
    cik: doc.spec.cik,
    accession: doc.spec.accession,
    form: `${doc.spec.form} ${doc.spec.exhibit}`,
    documentUrl: doc.spec.url,
    documentKey: doc.spec.key,
  };

  const records: EvidenceRecord[] = [
    {
      ...base,
      id: "E-dateline",
      topic: "dateline",
      section: sectionOf(doc.lines, own.line),
      period: own.period,
      role: "current",
      basis: "not-applicable",
      excerpt: DATELINE.exec(doc.lines[own.line])![0],
      values: {
        published: { value: Date.parse(own.published), unit: "date", display: formatLongDate(own.published), metric: "release.date", role: "current" },
        periodEnd: { value: Date.parse(own.period.end), unit: "date", display: formatLongDate(own.period.end), metric: "period.end", role: "current" },
      },
    },
  ];

  for (const spec of RELEASE_PATTERNS) {
    for (let i = 0; i < doc.lines.length; i++) {
      const m = spec.pattern.exec(doc.lines[i]);
      if (!m) continue;
      records.push({
        ...base,
        id: `E-${spec.topic}`,
        topic: spec.topic,
        section: sectionOf(doc.lines, i),
        period: spec.role === "outlook" ? { kind: "full-year-outlook", year: own.period.year } : own.period,
        role: spec.role,
        basis: spec.basis,
        excerpt: m[0],
        values: spec.values(m),
      });
      break; // first occurrence: the Highlights bullet when a figure is repeated later
    }
  }
  return records;
}

// ---------- Company Facts ----------

export const COMPANY_FACTS_URL = (cik: string) => `https://data.sec.gov/api/xbrl/companyfacts/CIK${cik}.json`;

const FACTS = [
  { key: "revenue", metric: "revenue", concept: "RevenueFromContractWithCustomerExcludingAssessedTax", unit: "USD", kind: "usd" as const },
  { key: "eps", metric: "eps.gaap", concept: "EarningsPerShareDiluted", unit: "USD/shares", kind: "usd-per-diluted-share" as const },
];

function findFact(facts: CompanyFactsFile, concept: string, unit: string, period: QuarterPeriod, accn?: string) {
  const list: CompanyFact[] = facts.facts["us-gaap"]?.[concept]?.units[unit] ?? [];
  const matching = list.filter((f) => f.start === period.start && f.end === period.end);
  return (accn && matching.find((f) => f.accn === accn)) || matching[0];
}

/**
 * Company Facts for the release's quarter and the same quarter a year earlier.
 * The prior-year fact is taken from the same filing as the current one, so both
 * come from one set of reported figures. Returns nothing for a quarter whose
 * 10-Q isn't filed yet (an earnings release usually comes first).
 */
export function extractCompanyFacts(facts: CompanyFactsFile, cik: string, period: QuarterPeriod): EvidenceRecord[] {
  const records: EvidenceRecord[] = [];
  for (const spec of FACTS) {
    const current = findFact(facts, spec.concept, spec.unit, period);
    if (!current) continue;
    const prior = findFact(facts, spec.concept, spec.unit, priorYear(period), current.accn);
    for (const [role, fact, p] of [
      ["current", current, period],
      ["prior-year", prior, priorYear(period)],
    ] as const) {
      if (!fact) continue;
      records.push({
        id: `F-${spec.key}-${role}`,
        topic: `${spec.key}-${role}`,
        sourceKind: "company-facts",
        cik,
        accession: fact.accn,
        form: fact.form,
        documentUrl: COMPANY_FACTS_URL(cik),
        documentKey: "companyfacts",
        section: `us-gaap:${spec.concept} (${spec.unit})`,
        period: p,
        role,
        basis: "GAAP",
        excerpt: JSON.stringify(fact),
        values: { value: { value: fact.val, unit: spec.kind, display: String(fact.val), metric: spec.metric, role } },
      });
    }
  }
  return records;
}

// ---------- Derived values ----------

/** Values derived in code from Company Facts, each with its inputs and the release figure it must match. */
export function calculate(evidence: EvidenceRecord[]): Calculation[] {
  const byId = new Map(evidence.map((e) => [e.id, e]));
  const cur = byId.get("F-revenue-current");
  const prior = byId.get("F-revenue-prior-year");
  const calcs: Calculation[] = [];
  if (cur && prior) {
    const a = cur.values.value.value;
    const b = prior.values.value.value;
    const result = (a - b) / b;
    calcs.push({
      id: "C-revenue-growth",
      kind: "growth-percent",
      metric: "revenue.growth",
      role: "current",
      description: "Revenue growth from the same quarter a year earlier, from Company Facts",
      inputs: [
        { evidenceId: cur.id, valueKey: "value", value: a },
        { evidenceId: prior.id, valueKey: "value", value: b },
      ],
      result,
      display: `${Math.round(result * 100)}%`,
      ...(byId.has("E-revenue") ? { crossCheck: { evidenceId: "E-revenue", valueKey: "growth" } } : {}),
    });
    calcs.push({
      id: "C-revenue-billions",
      kind: "millions-to-billions",
      metric: "revenue",
      role: "current",
      description: "Quarterly revenue in billions of dollars, rounded to two decimals, from Company Facts",
      inputs: [{ evidenceId: cur.id, valueKey: "value", value: a }],
      result: a / 1e9,
      display: (a / 1e9).toFixed(2),
      ...(byId.has("E-revenue") ? { crossCheck: { evidenceId: "E-revenue", valueKey: "current" } } : {}),
    });
  }
  return calcs;
}

/** Recomputes a calculation from its recorded inputs. */
export function recompute(calc: Calculation): { result: number; display: string } {
  const [a, b] = calc.inputs.map((i) => i.value);
  if (calc.kind === "growth-percent") {
    const result = (a - b) / b;
    return { result, display: `${Math.round(result * 100)}%` };
  }
  return { result: a / 1e9, display: (a / 1e9).toFixed(2) };
}

/** The metric name Company Facts values carry for a us-gaap concept. */
export function companyFactsMetric(concept: string): string | undefined {
  return FACTS.find((f) => f.concept === concept)?.metric;
}
