/**
 * Verification of a refresh candidate against the stored filings. Every check
 * reads the stored documents again rather than trusting what the candidate
 * says about itself: the excerpt, its section, its period, its units, its
 * accounting basis, every calculation, each value's metric and role (see
 * claims.ts: swapped figures and wrong direction words fail), and that every number in the drafted
 * text comes from what the field cites.
 */
import { checkClaimBinding } from "./claims.ts";
import { validateDraftOutput, describeCalculation } from "./draft.ts";
import {
  companyFactsMetric,
  documentPeriod,
  extractRelease,
  formatLongDate,
  priorYear,
  quarterMentions,
  recompute,
  samePeriod,
  sectionOf,
} from "./extract.ts";
import type { FixtureStore } from "./fixtures.ts";
import { normalizeSpace } from "./html.ts";
import { revisionOf } from "./revision.ts";
import {
  REFRESH_FIELDS,
  type CheckName,
  type CheckResult,
  type EvidenceRecord,
  type EvidenceValue,
  type QuarterPeriod,
  type RefreshCandidate,
  type VerificationReport,
} from "./types.ts";

const describe = (p: EvidenceRecord["period"]) =>
  p.kind === "quarter" ? `Q${p.quarter} ${p.year} (${p.start} to ${p.end})` : `full-year ${p.year} outlook`;

/** How a value must appear in its excerpt, with its unit. */
function unitText(value: EvidenceValue): string | null {
  switch (value.unit) {
    case "percent":
      return `${value.display}%`;
    case "usd-billions":
      return `$${value.display} billion`;
    case "usd-millions":
      return `$${value.display} million`;
    case "usd-per-diluted-share":
      return `$${value.display} per diluted share`;
    case "count":
    case "date":
      return value.display;
    case "usd":
      return null; // Company Facts: checked against the fact's unit instead
  }
}

const COMPANY_FACTS_UNITS: Record<string, EvidenceValue["unit"]> = { USD: "usd", "USD/shares": "usd-per-diluted-share" };

function checkEvidence(record: EvidenceRecord, store: FixtureStore, filingPeriod: QuarterPeriod): CheckResult[] {
  const results: CheckResult[] = [];
  const add = (check: CheckName, ok: boolean, detail: string) => results.push({ check, target: record.id, ok, detail });
  const expectedPeriod =
    record.role === "current" ? filingPeriod : record.role === "prior-year" ? priorYear(filingPeriod) : null;

  if (record.sourceKind === "company-facts") {
    const m = /^us-gaap:(\w+) \(([^)]+)\)$/.exec(record.section);
    const facts = m ? store.companyFacts.facts["us-gaap"]?.[m[1]]?.units[m[2]] : undefined;
    const fact = facts?.find((f) => JSON.stringify(f) === record.excerpt);
    add("section", !!facts, facts ? `${record.section} exists in Company Facts` : `${record.section} not in Company Facts`);
    add("excerpt", !!fact, fact ? "Fact found verbatim in stored Company Facts" : "Fact not found in stored Company Facts");
    if (!fact || !m) return results;
    add(
      "excerpt",
      fact.accn === record.accession && fact.form === record.form,
      `Fact filed in ${fact.form} ${fact.accn}; record says ${record.form} ${record.accession}`,
    );
    const factPeriodOk =
      record.period.kind === "quarter" && fact.start === record.period.start && fact.end === record.period.end;
    const roleOk = !!expectedPeriod && record.period.kind === "quarter" && samePeriod(record.period, expectedPeriod);
    add(
      "period",
      factPeriodOk && roleOk,
      `Fact covers ${fact.start} to ${fact.end}; record says ${describe(record.period)} as ${record.role}` +
        (expectedPeriod ? `; ${record.role} for this filing is ${describe(expectedPeriod)}` : ""),
    );
    const value = record.values.value;
    const metric = companyFactsMetric(m[1]);
    add(
      "binding",
      !!value && value.metric === metric && value.role === record.role,
      `Fact for us-gaap:${m[1]} is ${metric} (${record.role}); record says ${value?.metric} (${value?.role})`,
    );
    add(
      "units",
      !!value && value.value === fact.val && COMPANY_FACTS_UNITS[m[2]] === value.unit && String(fact.val) === value.display,
      `Fact unit ${m[2]}, value ${fact.val}; record says ${value?.unit} ${value?.display}`,
    );
    add("basis", record.basis === "GAAP", `us-gaap concept, record basis ${record.basis}`);
    return results;
  }

  // Filing document: find the excerpt again in the stored copy.
  const doc = store.documents.get(record.documentKey);
  if (!doc) {
    add("excerpt", false, `No stored document "${record.documentKey}"`);
    return results;
  }
  add(
    "excerpt",
    doc.spec.accession === record.accession && doc.spec.url === record.documentUrl,
    `Stored document is ${doc.spec.accession} at ${doc.spec.url}`,
  );
  const excerpt = normalizeSpace(record.excerpt);
  const line = doc.lines.findIndex((l) => l.includes(excerpt));
  add("excerpt", line >= 0, line >= 0 ? `Found verbatim in ${record.documentKey}` : `Excerpt not found in ${record.documentKey}`);
  if (line >= 0) {
    const section = sectionOf(doc.lines, line);
    add("section", section === record.section, `Excerpt sits under "${section}"; record says "${record.section}"`);
  }

  // Binding: each value's metric and role (current or prior year) must be what extraction finds in this document.
  // Without this, relabelling "$1.95" as the current figure would let swapped text through.
  const fresh = extractRelease(doc).find((r) => r.topic === record.topic);
  const bindingOk = !!fresh && fresh.excerpt === record.excerpt && sameValues(fresh.values, record.values);
  add(
    "binding",
    bindingOk,
    bindingOk
      ? `Values and their roles match a fresh extraction: ${describeValues(record.values)}`
      : `Values or roles differ from a fresh extraction of ${record.documentKey}: recorded ${describeValues(record.values)}${fresh ? `; extracted ${describeValues(fresh.values)}` : ""}`,
  );

  // Period: the document's own reporting period, the period the record claims, and every quarter the excerpt mentions.
  const own = documentPeriod(doc);
  if (!own) {
    add("period", false, "Document has no recognisable reporting period");
  } else if (record.period.kind === "full-year-outlook") {
    const ok = record.role === "outlook" && record.period.year === own.period.year && excerpt.includes(`in ${record.period.year}`);
    add("period", ok, `Outlook for ${record.period.year} in a release for ${describe(own.period)}`);
  } else {
    const claimed = record.period;
    const docMatches = samePeriod(own.period, claimed);
    const roleMatches = !!expectedPeriod && samePeriod(claimed, expectedPeriod);
    const allowed = [claimed, priorYear(claimed)];
    const stray = quarterMentions(excerpt).filter(
      (q) => !allowed.some((a) => a.year === q.year && a.quarter === q.quarter),
    );
    add(
      "period",
      docMatches && roleMatches && stray.length === 0,
      [
        `Document reports ${describe(own.period)}`,
        `record says ${describe(claimed)}`,
        expectedPeriod ? `this filing's ${record.role} period is ${describe(expectedPeriod)}` : null,
        stray.length ? `excerpt mentions ${stray.map((q) => `Q${q.quarter} ${q.year}`).join(", ")}` : null,
      ]
        .filter(Boolean)
        .join("; "),
    );
  }

  // Units: each value, with its unit, must appear in the excerpt as recorded.
  for (const [key, value] of Object.entries(record.values)) {
    const text = unitText(value);
    const numberOk = value.unit === "date" || Number(value.display.replace(/,/g, "")) === value.value;
    const ok = numberOk && text !== null && excerpt.includes(text);
    add("units", ok, `${key}: expected "${text}" in the excerpt`);
  }

  // Accounting basis: GAAP and non-GAAP figures must say which they are.
  const mentionsNonGaap = /non-GAAP/.test(excerpt);
  const mentionsGaap = /(?<!non-)GAAP/.test(excerpt);
  const basisOk =
    record.basis === "non-GAAP"
      ? mentionsNonGaap
      : record.basis === "GAAP"
        ? !mentionsNonGaap && (mentionsGaap || !/earnings|net income|per diluted share/i.test(excerpt))
        : record.basis === "operating"
          ? !mentionsGaap && !mentionsNonGaap
          : true;
  add("basis", basisOk, `Record basis ${record.basis}; excerpt ${mentionsNonGaap ? "mentions non-GAAP" : mentionsGaap ? "mentions GAAP" : "names no basis"}`);
  return results;
}

const numbersIn = (text: string) => (text.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((n) => n.replace(/,/g, ""));

export function verifyCandidate(candidate: RefreshCandidate, store: FixtureStore): VerificationReport {
  const checks: CheckResult[] = [];
  const add = (check: CheckName, target: string, ok: boolean, detail: string) => checks.push({ check, target, ok, detail });

  add(
    "fixture-integrity",
    "fixtures",
    store.integrityFailures.length === 0,
    store.integrityFailures.length ? `Changed since download: ${store.integrityFailures.join(", ")}` : "All stored files match their recorded hashes",
  );

  // The filing itself: stored, and its own dateline gives the period the candidate claims.
  const doc = store.documents.get(candidate.filing.documentKey);
  const own = doc ? documentPeriod(doc) : null;
  add(
    "period",
    "filing",
    !!own && samePeriod(own.period, candidate.filing.period) && doc!.spec.accession === candidate.filing.accession,
    own ? `Filing reports ${describe(own.period)}; candidate says ${describe(candidate.filing.period)}` : "Filing not stored",
  );

  for (const record of candidate.evidence) checks.push(...checkEvidence(record, store, candidate.filing.period));

  const ev = new Map(candidate.evidence.map((e) => [e.id, e]));
  for (const calc of candidate.calculations) {
    // Inputs must be the recorded values, in the order the formula needs: current, then prior year.
    const inputValues = calc.inputs.map((i) => ev.get(i.evidenceId)?.values[i.valueKey]);
    const expectedRoles = calc.kind === "growth-percent" ? ["current", "prior-year"] : ["current"];
    const inputsOk =
      calc.inputs.every((i, n) => inputValues[n]?.value === i.value) &&
      inputValues.map((v) => v?.role).join() === expectedRoles.join() &&
      inputValues.every((v) => v?.metric === "revenue") &&
      calc.role === "current" &&
      calc.metric === (calc.kind === "growth-percent" ? "revenue.growth" : "revenue");
    const again = recompute(calc);
    const resultOk = Math.abs(again.result - calc.result) < 1e-12 && again.display === calc.display;
    const stated = calc.crossCheck ? ev.get(calc.crossCheck.evidenceId)?.values[calc.crossCheck.valueKey] : undefined;
    const crossOk = !calc.crossCheck || (!!stated && Number(calc.display.replace("%", "")) === stated.value);
    add(
      "calculation",
      calc.id,
      inputsOk && resultOk && crossOk,
      `${describeCalculation(calc)}${calc.crossCheck ? `; the filing states ${stated?.display ?? "nothing"}` : ""}`,
    );
  }

  const knownIds = new Set([...candidate.evidence.map((e) => e.id), ...candidate.calculations.map((c) => c.id)]);
  const schemaErrors = validateDraftOutput({ ticker: candidate.ticker, accession: candidate.filing.accession, fields: candidate.fields }, knownIds, {
    resolved: true,
  });
  add("schema", "draft", schemaErrors.length === 0, schemaErrors.length ? schemaErrors.join("; ") : "Draft matches the schema");

  const calcs = new Map(candidate.calculations.map((c) => [c.id, c]));
  for (const field of candidate.fields) {
    if (field.status !== "drafted") {
      add("completeness", field.field, false, `Insufficient evidence: ${field.reason}`);
      continue;
    }
    // Citations must be exactly what code resolves from the evidence records.
    const citationsOk =
      field.citations.length === field.evidenceIds.length &&
      field.citations.every(
        (c, i) =>
          c.id === field.evidenceIds[i] &&
          (ev.get(c.id)?.excerpt === c.excerpt || (calcs.has(c.id) && describeCalculation(calcs.get(c.id)!) === c.excerpt)),
      );
    add("traceability", field.field, citationsOk, citationsOk ? "Citations match the evidence records" : "Citations don't match the evidence records");

    // Every number in the text must appear in what the field cites.
    const cited = field.evidenceIds.flatMap((id) => {
      const e = ev.get(id);
      if (e) return [...numbersIn(e.excerpt), ...Object.values(e.values).map((v) => v.display.replace(/,/g, ""))];
      const c = calcs.get(id);
      return c ? numbersIn(c.display) : [];
    });
    const text =
      field.field === "update.publishedDate" && /^\d{4}-\d{2}-\d{2}$/.test(field.text) ? formatLongDate(field.text) : field.text;
    const untraced = numbersIn(text).filter((n) => !cited.includes(n));
    add(
      "traceability",
      field.field,
      untraced.length === 0,
      untraced.length ? `Numbers not found in cited evidence: ${untraced.join(", ")}` : "Every number traces to cited evidence",
    );

    // Binding: each figure is the cited value for its metric and period, and each direction word follows from them.
    const problems = checkClaimBinding(field.field, field.text, field.evidenceIds, ev, calcs, candidate.filing);
    add(
      "binding",
      field.field,
      problems.length === 0,
      problems.length ? problems.join("; ") : "Every figure is bound to its metric and period; directions match",
    );

    // Basis in the text must match the basis of what it cites.
    const citedBases = field.evidenceIds.map((id) => ev.get(id)?.basis);
    const saysNonGaap = /non-GAAP/.test(field.text);
    const saysGaap = /(?<!non-)GAAP/.test(field.text);
    const basisOk = (!saysNonGaap || citedBases.includes("non-GAAP")) && (!saysGaap || citedBases.includes("GAAP"));
    add("basis", field.field, basisOk, `Text ${saysGaap ? "says GAAP " : ""}${saysNonGaap ? "says non-GAAP " : ""}; cites ${[...new Set(citedBases)].join(", ")}`);
  }
  for (const name of REFRESH_FIELDS) {
    if (!candidate.fields.some((f) => f.field === name)) add("completeness", name, false, "Field missing from the candidate");
  }

  return {
    kind: "refresh-verification",
    ticker: candidate.ticker,
    revision: revisionOf(candidate),
    passed: checks.every((c) => c.ok),
    checks,
  };
}

function sameValues(a: Record<string, EvidenceValue>, b: Record<string, EvidenceValue>): boolean {
  const keys = Object.keys(a).sort();
  if (keys.join() !== Object.keys(b).sort().join()) return false;
  return keys.every(
    (k) =>
      a[k].value === b[k].value &&
      a[k].display === b[k].display &&
      a[k].unit === b[k].unit &&
      a[k].metric === b[k].metric &&
      a[k].role === b[k].role,
  );
}

function describeValues(values: Record<string, EvidenceValue>): string {
  const parts = Object.entries(values).map(([k, v]) => `${k} ${v.display} = ${v.metric} (${v.role})`);
  return parts.length ? parts.join(", ") : "none";
}
