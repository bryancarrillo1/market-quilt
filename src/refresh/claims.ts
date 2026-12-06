/**
 * Claim binding: checks that each figure in drafted text is the right figure,
 * not just a figure that appears somewhere in the citations.
 *
 * Every refresh field has a small set of known sentence forms. Each number
 * in a form is a named slot bound to a metric and a role (current period,
 * prior year, outlook), and each "rose / fell / unchanged" word is derived
 * from the bound current and prior-year values. Text that matches no form
 * fails. A model-based drafter would have to write in these forms too, or
 * the forms would be extended here in code, where a reviewer can read them.
 */
import { formatLongDate, ORDINALS } from "./extract.ts";
import type { Calculation, EvidenceRecord, FilingRef, RefreshField, ValueRole } from "./types.ts";

export type Direction = "rose" | "fell" | "unchanged";

/** The direction of a change, from the current and prior-year values. */
export function directionOf(current: number, prior: number): Direction {
  return current > prior ? "rose" : current < prior ? "fell" : "unchanged";
}

type Format = "percent" | "usd" | "usd-billions" | "usd-millions" | "count" | "long-date" | "iso-date";

interface SlotSpec {
  metric: string;
  role: ValueRole;
  format: Format;
}

interface DirectionSpec {
  metric: string;
  /** The words this form uses for each direction. */
  words: Record<string, Direction>;
}

/** Slot names are shared across forms; each name always means the same metric and role. */
const SLOTS: Record<string, SlotSpec> = {
  procedures: { metric: "procedures.growth", role: "current", format: "percent" },
  daVinci: { metric: "procedures.da-vinci.growth", role: "current", format: "percent" },
  ion: { metric: "procedures.ion.growth", role: "current", format: "percent" },
  periodEnd: { metric: "period.end", role: "current", format: "long-date" },
  releaseDate: { metric: "release.date", role: "current", format: "iso-date" },
  instrumentsGrowth: { metric: "instruments-revenue.growth", role: "current", format: "percent" },
  instruments: { metric: "instruments-revenue", role: "current", format: "usd-billions" },
  outlookLow: { metric: "outlook.da-vinci-procedures.growth", role: "outlook-low", format: "percent" },
  outlookHigh: { metric: "outlook.da-vinci-procedures.growth", role: "outlook-high", format: "percent" },
  revenueGrowth: { metric: "revenue.growth", role: "current", format: "percent" },
  revenue: { metric: "revenue", role: "current", format: "usd-billions" },
  revenueSame: { metric: "revenue", role: "current", format: "usd-billions" },
  placements: { metric: "placements.da-vinci", role: "current", format: "count" },
  placementsPrior: { metric: "placements.da-vinci", role: "prior-year", format: "count" },
  eps: { metric: "eps.gaap", role: "current", format: "usd" },
  epsSame: { metric: "eps.gaap", role: "current", format: "usd" },
  epsPrior: { metric: "eps.gaap", role: "prior-year", format: "usd" },
  charge: { metric: "settlement.pre-tax-charge", role: "current", format: "usd-millions" },
  chargePerShare: { metric: "settlement.after-tax-per-share", role: "current", format: "usd" },
  nonGaap: { metric: "eps.non-gaap", role: "current", format: "usd" },
  nonGaapSame: { metric: "eps.non-gaap", role: "current", format: "usd" },
  nonGaapPrior: { metric: "eps.non-gaap", role: "prior-year", format: "usd" },
};

const RISE_FALL = { rose: "rose", fell: "fell" } as const;
const DIRECTIONS: Record<string, DirectionSpec> = {
  revenueDir: { metric: "revenue", words: { ...RISE_FALL, "was unchanged": "unchanged" } },
  placementsDir: { metric: "placements.da-vinci", words: { up: "rose", down: "fell", unchanged: "unchanged" } },
  epsDir: { metric: "eps.gaap", words: { ...RISE_FALL, "were unchanged": "unchanged" } },
  nonGaapDir: { metric: "eps.non-gaap", words: { ...RISE_FALL, "were unchanged": "unchanged" } },
};

const N = String.raw`\d[\d,]*(?:\.\d+)?`;
const slot = (name: keyof typeof SLOTS) => `(?<${name}>${N})`;
const DATE = String.raw`\w+ \d{1,2}, \d{4}`;
const ORD = "(?<ordinal>First|Second|Third|Fourth)";
const YEAR = String.raw`(?<year>\d{4})`;
const form = (source: string) => new RegExp(`^${source}$`);

/** The sentence forms each field may use. */
export const CLAIM_FORMS: Record<RefreshField, RegExp[]> = {
  "metric.value": [form(`${slot("procedures")}%`)],
  "metric.headline": [
    form(String.raw`Procedures performed on Intuitive's systems grew about ${slot("procedures")}% from a year earlier\.`),
  ],
  "metric.period": [form(`${ORD} quarter of ${YEAR}: the three months ended (?<periodEnd>${DATE})`)],
  "metric.context": [
    form(String.raw`Da Vinci procedures grew about ${slot("daVinci")}%, and Ion procedures about ${slot("ion")}%\.`),
  ],
  "metric.whyItMatters": [
    form(
      String.raw`In the same quarter, instruments and accessories revenue rose ${slot("instrumentsGrowth")}% to \$${slot("instruments")} billion, which Intuitive attributes primarily to procedure growth\. For all of ${YEAR} it expects worldwide da Vinci procedures to grow about ${slot("outlookLow")}% to ${slot("outlookHigh")}%\.`,
    ),
  ],
  "update.publishedDate": [form(String.raw`(?<releaseDate>\d{4}-\d{2}-\d{2})`)],
  "update.headline": [form(`${ORD}-quarter ${YEAR} results`)],
  "update.whatHappened": [
    form(
      String.raw`For the quarter ended (?<periodEnd>${DATE}), revenue (?:(?<revenueDir>rose|fell) ${slot("revenueGrowth")}% to \$${slot("revenue")} billion|(?<revenueDirSame>was unchanged) at \$${slot("revenueSame")} billion), and Intuitive placed ${slot("placements")} da Vinci systems, (?<placementsDir>up|down|unchanged) from ${slot("placementsPrior")} a year earlier\. GAAP earnings (?:(?<epsDir>rose|fell) to \$${slot("eps")} per diluted share from \$${slot("epsPrior")}|(?<epsDirSame>were unchanged) at \$${slot("epsSame")} per diluted share)\.`,
    ),
  ],
  "update.whyInvestigate": [
    form(
      String.raw`GAAP earnings include a \$${slot("charge")} million pre-tax charge to settle antitrust class action litigation, \$${slot("chargePerShare")} per diluted share after tax, and the settlement still needs court approval\. Excluding that and other items, non-GAAP earnings (?:(?<nonGaapDir>rose|fell) to \$${slot("nonGaap")} from \$${slot("nonGaapPrior")}|(?<nonGaapDirSame>were unchanged) at \$${slot("nonGaapSame")})\.`,
    ),
    form(
      String.raw`Non-GAAP earnings were \$${slot("nonGaap")} per diluted share, compared with \$${slot("nonGaapPrior")} a year earlier, against GAAP earnings of \$${slot("eps")}\. The reconciliation at the end of the release shows which items Intuitive excludes\.`,
    ),
  ],
};

/** The words the drafter uses for a change, so text and verifier agree on vocabulary. */
export const CHANGE_WORDS = {
  revenue: { rose: "rose", fell: "fell", unchanged: "was unchanged" },
  earnings: { rose: "rose", fell: "fell", unchanged: "were unchanged" },
  placements: { rose: "up", fell: "down", unchanged: "unchanged" },
} as const;

interface BoundValue {
  source: string;
  metric: string;
  role: ValueRole;
  unit: string;
  value: number;
  display: string;
}

/** Every value the field cites, from evidence records and calculations, with its metric and role. */
function citedValues(ids: string[], evidence: Map<string, EvidenceRecord>, calcs: Map<string, Calculation>): BoundValue[] {
  return ids.flatMap((id) => {
    const e = evidence.get(id);
    if (e) return Object.entries(e.values).map(([key, v]) => ({ source: `${id}.${key}`, ...v }));
    const c = calcs.get(id);
    if (!c) return [];
    const percent = c.display.endsWith("%");
    return [
      {
        source: id,
        metric: c.metric,
        role: c.role,
        unit: percent ? "percent" : "usd-billions",
        value: Number(c.display.replace("%", "")),
        display: c.display.replace("%", ""),
      },
    ];
  });
}

const UNITS_FOR: Record<Format, string[]> = {
  percent: ["percent"],
  usd: ["usd-per-diluted-share"],
  "usd-billions": ["usd-billions"],
  "usd-millions": ["usd-millions"],
  count: ["count"],
  "long-date": ["date"],
  "iso-date": ["date"],
};

function matches(spec: SlotSpec, raw: string, v: BoundValue): boolean {
  if (v.metric !== spec.metric || v.role !== spec.role || !UNITS_FOR[spec.format].includes(v.unit)) return false;
  if (spec.format === "long-date") return v.display === raw;
  if (spec.format === "iso-date") return /^\d{4}-\d{2}-\d{2}$/.test(raw) && v.display === formatLongDate(raw);
  return Number(raw.replace(/,/g, "")) === v.value;
}

/**
 * Checks one drafted field. Returns the problems found (empty when every
 * figure is bound to the right metric and period and every direction word
 * agrees with the bound values).
 */
export function checkClaimBinding(
  field: RefreshField,
  text: string,
  evidenceIds: string[],
  evidence: Map<string, EvidenceRecord>,
  calcs: Map<string, Calculation>,
  filing: FilingRef,
): string[] {
  const match = CLAIM_FORMS[field].map((f) => f.exec(text)).find((m) => m !== null);
  if (!match?.groups) return ["The text doesn't match any known sentence form for this field"];
  const groups = match.groups;
  const values = citedValues(evidenceIds, evidence, calcs);
  const problems: string[] = [];

  for (const [name, raw] of Object.entries(groups)) {
    if (raw === undefined) continue;
    const spec = SLOTS[name];
    if (spec && !values.some((v) => matches(spec, raw, v))) {
      const expected = values.filter((v) => v.metric === spec.metric && v.role === spec.role).map((v) => v.display);
      problems.push(
        `"${raw}" is given as ${spec.metric} (${spec.role}), but the cited ${spec.metric} (${spec.role}) is ${expected.length ? [...new Set(expected)].join(" / ") : "not cited"}`,
      );
    }
  }

  // Direction words come from the bound values, never from the drafter.
  for (const [group, spec] of Object.entries(DIRECTIONS)) {
    const word = groups[group] ?? groups[`${group}Same`];
    if (word === undefined) continue;
    const derived = deriveDirection(spec.metric, values);
    if (!derived) problems.push(`"${word}" can't be checked: the field doesn't cite current and prior-year ${spec.metric}`);
    else if (derived.length > 1) problems.push(`The cited sources disagree on whether ${spec.metric} rose or fell`);
    else if (spec.words[word] !== derived[0])
      problems.push(`"${word}" doesn't match the cited ${spec.metric}, which ${derived[0] === "unchanged" ? "was unchanged" : derived[0]}`);
  }

  // Quarter and year words must name the filing's own period.
  if (groups.ordinal !== undefined && groups.ordinal !== ORDINALS[filing.period.quarter - 1])
    problems.push(`"${groups.ordinal} quarter" isn't the filing's quarter (Q${filing.period.quarter})`);
  if (groups.year !== undefined && Number(groups.year) !== filing.period.year)
    problems.push(`"${groups.year}" isn't the filing's year (${filing.period.year})`);
  return problems;
}

/** Directions implied by each source's current and prior-year values for a metric (one entry when they agree). */
function deriveDirection(metric: string, values: BoundValue[]): Direction[] | null {
  const byUnit = new Map<string, { current?: number; prior?: number }>();
  for (const v of values) {
    if (v.metric !== metric) continue;
    const entry = byUnit.get(v.unit) ?? {};
    if (v.role === "current") entry.current = v.value;
    if (v.role === "prior-year") entry.prior = v.value;
    byUnit.set(v.unit, entry);
  }
  const found = [...byUnit.values()]
    .filter((e) => e.current !== undefined && e.prior !== undefined)
    .map((e) => directionOf(e.current!, e.prior!));
  return found.length ? [...new Set(found)] : null;
}
