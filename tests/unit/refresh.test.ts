import { describe, expect, it } from "vitest";
import { getPublishedCompany } from "@/data/catalog";
import { companies } from "@/data/companies";
import { intuitiveSurgical } from "@/data/companies/isrg";
import { APPROVED_REFRESHES } from "@/data/refreshes";
import { applyApprovedRefreshes, applyRefresh } from "@/refresh/apply";
import { directionOf } from "@/refresh/claims";
import { renderDiff } from "@/refresh/diff";
import { templateDrafter, validateDraftOutput, type Drafter } from "@/refresh/draft";
import { loadFixtureStore } from "@/refresh/fixtures";
import { buildAndVerify, draftInputFor, DraftSchemaError, wrongPeriodCase, buildCandidate } from "@/refresh/pipeline";
import { buildReplayBaseline } from "@/refresh/replayBaseline";
import { revisionOf } from "@/refresh/revision";
import type { RefreshApproval, RefreshCandidate, RefreshRecord } from "@/refresh/types";
import { verifyCandidate } from "@/refresh/verify";

/*
 * The Intuitive Surgical refresh replay runs entirely from stored SEC files
 * (fixtures/sec/ISRG) with a template drafter: no network, no model, no API key.
 */

const store = loadFixtureStore();
const Q2 = "isrg-2026-q2-release";
const Q3 = "isrg-2026-q3-release";

const approve = (candidate: RefreshCandidate, overrides: Partial<RefreshApproval> = {}): RefreshApproval => ({
  kind: "refresh-approval",
  ticker: candidate.ticker,
  accession: candidate.filing.accession,
  revision: revisionOf(candidate),
  reviewer: "Test reviewer",
  approvedOn: "2026-12-03",
  ...overrides,
});

/**
 * The replay's simulated last approved version: the brief with its metric and
 * update drafted from the Q2 2026 release. Built separately, because the real
 * publishing check refuses to put Q2 figures over the published Q3 brief.
 */
function q2Baseline() {
  const q2 = buildAndVerify(store, Q2);
  return buildReplayBaseline(intuitiveSurgical, q2.candidate, q2.verification, "2026-07-17");
}

/** The Q3 draft with one field's text changed, re-verified. */
function withText(candidate: RefreshCandidate, field: string, from: string, to: string) {
  const edited: RefreshCandidate = {
    ...candidate,
    fields: candidate.fields.map((f) => (f.field === field && f.status === "drafted" ? { ...f, text: f.text.replace(from, to) } : f)),
  };
  expect(edited).not.toEqual(candidate);
  return { candidate: edited, verification: verifyCandidate(edited, store) };
}

const failedChecks = (record: { verification: { checks: { ok: boolean; check: string; target: string }[] } }) =>
  record.verification.checks.filter((c) => !c.ok);

describe("stored filings", () => {
  it("match the hashes recorded when they were downloaded", () => {
    expect(store.integrityFailures).toEqual([]);
    expect(store.manifest.documents.map((d) => d.accession)).toEqual(["0001035267-26-000047", "0001035267-26-000067"]);
  });

  it("include the exact Q3 release the published brief cites", () => {
    const q3 = store.documents.get(Q3)!;
    expect(intuitiveSurgical.update.status === "verified" && intuitiveSurgical.update.source.url).toBe(q3.spec.url);
  });
});

describe("evidence extraction", () => {
  const { evidence, calculations } = draftInputFor(store, Q3);
  const byId = new Map(evidence.map((e) => [e.id, e]));

  it("records filing, document, section, period, units, basis and the exact excerpt", () => {
    const procedures = byId.get("E-procedures")!;
    expect(procedures).toMatchObject({
      accession: "0001035267-26-000067",
      form: "8-K EX-99.1",
      section: "Q3 Highlights",
      period: { kind: "quarter", year: 2026, quarter: 3, start: "2026-07-01", end: "2026-09-30" },
      role: "current",
      basis: "operating",
    });
    expect(procedures.excerpt).toBe(
      "Worldwide procedures (da Vinci and Ion combined) grew approximately 15% compared with the third quarter of 2025. Da Vinci procedures grew approximately 14%, and Ion procedures grew approximately 31%.",
    );
    expect(procedures.values.worldwide).toEqual({ value: 15, unit: "percent", display: "15", metric: "procedures.growth", role: "current" });
    expect(byId.get("E-gaap-eps")!.values.prior).toMatchObject({ value: 1.95, metric: "eps.gaap", role: "prior-year" });
    expect(byId.get("E-gaap-eps")!.basis).toBe("GAAP");
    expect(byId.get("E-non-gaap-eps")!.basis).toBe("non-GAAP");
    expect(byId.get("E-procedure-outlook")!.period).toEqual({ kind: "full-year-outlook", year: 2026 });
  });

  it("uses Company Facts for GAAP revenue and EPS, from the Q3 10-Q, with the prior year from the same filing", () => {
    for (const id of ["F-revenue-current", "F-revenue-prior-year", "F-eps-current", "F-eps-prior-year"]) {
      expect(byId.get(id)?.accession, id).toBe("0001035267-26-000071");
    }
    expect(byId.get("F-revenue-current")!.values.value.value).toBe(3_048_700_000);
    expect(byId.get("F-revenue-prior-year")!.period).toMatchObject({ year: 2025, quarter: 3 });
    expect(byId.get("F-eps-current")!.values.value.value).toBe(1.49);
  });

  it("derives revenue growth in code, records its inputs and checks it against the release", () => {
    const growth = calculations.find((c) => c.id === "C-revenue-growth")!;
    expect(growth.inputs.map((i) => i.value)).toEqual([3_048_700_000, 2_505_100_000]);
    expect(growth.result).toBeCloseTo(0.217, 3);
    expect(growth.display).toBe("22%");
    expect(growth.crossCheck).toEqual({ evidenceId: "E-revenue", valueKey: "growth" });
  });
});

describe("the Q3 2026 replay", () => {
  const q3 = buildAndVerify(store, Q3);
  const text = (field: string) => {
    const f = q3.candidate.fields.find((x) => x.field === field);
    return f?.status === "drafted" ? f.text : null;
  };

  it("passes every verification check", () => {
    expect(failedChecks(q3)).toEqual([]);
    expect(q3.verification.revision).toBe(revisionOf(q3.candidate));
    const kinds = new Set(q3.verification.checks.map((c) => c.check));
    for (const kind of ["excerpt", "section", "period", "units", "basis", "calculation", "traceability", "schema"]) {
      expect(kinds.has(kind as never), kind).toBe(true);
    }
  });

  it("drafts the same figures the hand-verified brief publishes", () => {
    const { metric, update } = intuitiveSurgical;
    if (metric.status !== "verified" || update.status !== "verified") throw new Error("ISRG brief not verified");
    expect(text("metric.value")).toBe(metric.value);
    expect(text("metric.headline")).toBe(metric.headline);
    expect(text("metric.period")).toBe(metric.period);
    expect(text("metric.context")).toBe(metric.context);
    expect(text("metric.whyItMatters")).toBe(metric.whyItMatters);
    expect(text("update.publishedDate")).toBe(update.publishedDate);
    expect(text("update.headline")).toBe(update.headline);
    expect(text("update.whatHappened")).toBe(update.whatHappened);
  });

  it("resolves every citation from the evidence records, not from the drafter", () => {
    const ev = new Map(q3.candidate.evidence.map((e) => [e.id, e.excerpt]));
    const field = q3.candidate.fields.find((f) => f.field === "metric.value")!;
    expect(field.citations).toEqual([{ id: "E-procedures", excerpt: ev.get("E-procedures") }]);
  });

  it("renders a diff against the last approved (Q2) version with every evidence record", () => {
    const baseline = q2Baseline();
    const outcome = applyRefresh(baseline, { ...q3, approval: null });
    const diff = renderDiff({ baseline, ...q3, outcome });
    expect(diff).toContain("- 16%\n+ 15%");
    expect(diff).toContain("accession 0001035267-26-000067");
    expect(diff).toContain("> Worldwide procedures (da Vinci and Ion combined) grew approximately 15%");
    expect(diff).toContain("keeps its last approved content, reviewed 2026-07-17");
  });
});

describe("verification failures", () => {
  it("rejects a real excerpt from the wrong period (regression case)", () => {
    const wrong = wrongPeriodCase(store);
    expect(wrong.verification.passed).toBe(false);
    const period = failedChecks(wrong).filter((c) => c.check === "period" && c.target === "E-procedures");
    expect(period).toHaveLength(1);
    // The excerpt itself is real: it is found, verbatim, in the Q2 release it cites.
    expect(failedChecks(wrong).some((c) => c.check === "excerpt")).toBe(false);
  });

  it("rejects the same Q2 excerpt when it claims to come from the Q3 release", () => {
    const q2Procedures = draftInputFor(store, Q2).evidence.find((e) => e.id === "E-procedures")!;
    const result = buildAndVerify(store, Q3, {
      editEvidence: (evidence) =>
        evidence.map((e) => (e.id === "E-procedures" ? { ...e, excerpt: q2Procedures.excerpt, values: q2Procedures.values } : e)),
    });
    const failed = failedChecks(result).filter((c) => c.target === "E-procedures").map((c) => c.check);
    expect(failed).toContain("excerpt");
    expect(failed).toContain("period");
  });

  it("rejects a non-GAAP figure labelled as GAAP", () => {
    const result = buildAndVerify(store, Q3, {
      editEvidence: (evidence) => evidence.map((e) => (e.id === "E-non-gaap-eps" ? { ...e, basis: "GAAP" as const } : e)),
    });
    expect(failedChecks(result).some((c) => c.check === "basis" && c.target === "E-non-gaap-eps")).toBe(true);
  });

  it("rejects a value recorded with the wrong unit", () => {
    const result = buildAndVerify(store, Q3, {
      editEvidence: (evidence) =>
        evidence.map((e) =>
          e.id === "E-revenue" ? { ...e, values: { ...e.values, current: { ...e.values.current, unit: "usd-millions" as const } } } : e,
        ),
    });
    expect(failedChecks(result).some((c) => c.check === "units" && c.target === "E-revenue")).toBe(true);
  });

  it("rejects a calculation that doesn't match its inputs or the release", () => {
    const { candidate } = buildAndVerify(store, Q3);
    const tampered: RefreshCandidate = {
      ...candidate,
      calculations: candidate.calculations.map((c) => (c.id === "C-revenue-growth" ? { ...c, display: "23%" } : c)),
    };
    const report = verifyCandidate(tampered, store);
    expect(report.checks.some((c) => !c.ok && c.check === "calculation" && c.target === "C-revenue-growth")).toBe(true);
  });

  it("rejects drafted text with a number its citations don't contain", () => {
    const { candidate } = buildAndVerify(store, Q3);
    const tampered: RefreshCandidate = {
      ...candidate,
      fields: candidate.fields.map((f) =>
        f.field === "metric.headline" && f.status === "drafted" ? { ...f, text: f.text.replace("15%", "17%") } : f,
      ),
    };
    const report = verifyCandidate(tampered, store);
    expect(report.checks.find((c) => !c.ok && c.check === "traceability")?.detail).toContain("17");
  });

  describe("values bound to their metric and period", () => {
    const q3 = buildAndVerify(store, Q3);
    const EPS = "fell to $1.49 per diluted share from $1.95";
    const binding = (r: ReturnType<typeof withText>) =>
      r.verification.checks.filter((c) => !c.ok && c.check === "binding").map((c) => c.detail).join("\n");

    it("still passes the original Q3 draft, which says GAAP EPS fell to $1.49 from $1.95", () => {
      const field = q3.candidate.fields.find((f) => f.field === "update.whatHappened")!;
      expect(field.status === "drafted" && field.text).toContain(EPS);
      expect(failedChecks(q3)).toEqual([]);
    });

    it("rejects swapped current and prior-year values, even though both appear in the citations", () => {
      const swapped = withText(q3.candidate, "update.whatHappened", EPS, "fell to $1.95 per diluted share from $1.49");
      expect(swapped.verification.passed).toBe(false);
      expect(binding(swapped)).toContain('"1.95" is given as eps.gaap (current)');
      // The old check alone can't see it: every number still appears in the citations.
      expect(failedChecks(swapped).filter((c) => c.check === "traceability")).toEqual([]);
    });

    it("rejects a direction word that the values contradict", () => {
      const wrongWay = withText(q3.candidate, "update.whatHappened", EPS, "rose to $1.49 per diluted share from $1.95");
      expect(wrongWay.verification.passed).toBe(false);
      expect(binding(wrongWay)).toContain('"rose" doesn\'t match the cited eps.gaap, which fell');
    });

    it("rejects a swap elsewhere: placements and non-GAAP EPS", () => {
      const placements = withText(q3.candidate, "update.whatHappened", "placed 546 da Vinci systems, up from 427", "placed 427 da Vinci systems, up from 546");
      expect(binding(placements)).toContain("placements.da-vinci");
      const nonGaap = withText(q3.candidate, "update.whyInvestigate", "rose to $3.00 from $2.40", "rose to $2.40 from $3.00");
      expect(binding(nonGaap)).toContain("eps.non-gaap");
    });

    it("rejects text that matches no known sentence form", () => {
      const reworded = withText(q3.candidate, "update.whatHappened", "GAAP earnings fell", "GAAP earnings dropped");
      expect(binding(reworded)).toContain("doesn't match any known sentence form");
    });

    it("rejects relabelling which value is current, since roles are re-extracted from the filing", () => {
      const swappedRoles = buildAndVerify(store, Q3, {
        editEvidence: (evidence) =>
          evidence.map((e) =>
            e.id === "E-gaap-eps"
              ? { ...e, values: { current: { ...e.values.prior, role: "current" as const }, prior: { ...e.values.current, role: "prior-year" as const } } }
              : e,
          ),
      });
      expect(failedChecks(swappedRoles).some((c) => c.check === "binding" && c.target === "E-gaap-eps")).toBe(true);
    });

    it("derives rose, fell and unchanged from the values", () => {
      expect(directionOf(1.49, 1.95)).toBe("fell");
      expect(directionOf(3.0, 2.4)).toBe("rose");
      expect(directionOf(2.0, 2.0)).toBe("unchanged");
    });
  });

  it("marks a field insufficient_evidence when its evidence is missing, and fails completeness", () => {
    const result = buildAndVerify(store, Q3, {
      editEvidence: (evidence) => evidence.filter((e) => e.id !== "E-procedure-outlook"),
    });
    const field = result.candidate.fields.find((f) => f.field === "metric.whyItMatters")!;
    expect(field.status).toBe("insufficient_evidence");
    expect(failedChecks(result).map((c) => c.check)).toContain("completeness");
  });
});

describe("drafter schema", () => {
  const input = draftInputFor(store, Q3);
  const known = new Set([...input.evidence.map((e) => e.id), ...input.calculations.map((c) => c.id)]);

  it("accepts the template drafter's output", () => {
    expect(validateDraftOutput(templateDrafter(input), known)).toEqual([]);
  });

  it("rejects invented evidence IDs, drafter-supplied excerpts, missing fields and empty reasons", () => {
    const output = templateDrafter(input);
    const bad = {
      ...output,
      fields: [
        { ...output.fields[0], evidenceIds: ["E-made-up"] },
        { ...output.fields[1], excerpt: "Procedures grew 15%" },
        { field: "metric.period", status: "insufficient_evidence", reason: "", evidenceIds: [] },
      ],
    };
    const errors = validateDraftOutput(bad, known).join("\n");
    expect(errors).toContain('unknown evidence ID "E-made-up"');
    expect(errors).toContain('unexpected property "excerpt"');
    expect(errors).toContain("insufficient_evidence needs a reason");
    expect(errors).toContain('missing field "update.whatHappened"');
  });

  it("never assembles a candidate from output outside the schema", () => {
    const inventing: Drafter = (i) => {
      const out = templateDrafter(i);
      return { ...out, fields: out.fields.map((f, n) => (n === 0 ? { ...f, evidenceIds: ["E-invented"] } : f)) };
    };
    expect(() => buildCandidate(store, Q3, { drafter: inventing })).toThrow(DraftSchemaError);
  });
});

describe("approval and publishing", () => {
  const q3 = buildAndVerify(store, Q3);

  it("applies an approved, verified revision and sets the review date to the approval date", () => {
    const baseline = q2Baseline();
    const outcome = applyRefresh(baseline, { ...q3, approval: approve(q3.candidate) });
    expect(outcome.status).toBe("applied");
    expect(outcome.company.lastReviewed).toBe("2026-12-03");
    expect(outcome.company.metric.status === "verified" && outcome.company.metric.value).toBe("15%");
    // The refreshed brief goes through the same publishing gate as every brief.
    expect(getPublishedCompany("ISRG", [outcome.company], false)).toBe(outcome.company);
  });

  it("keeps the last approved content and its review date without an approval", () => {
    const baseline = q2Baseline();
    const outcome = applyRefresh(baseline, { ...q3, approval: null });
    expect(outcome.status).toBe("retained");
    expect(outcome.company).toBe(baseline);
    expect(outcome.company.lastReviewed).toBe("2026-07-17");
    expect(outcome.reasons).toContain("not approved");
  });

  it("keeps the last approved content when the draft changed after approval", () => {
    const baseline = q2Baseline();
    const approval = approve(q3.candidate);
    const edited: RefreshCandidate = {
      ...q3.candidate,
      fields: q3.candidate.fields.map((f) =>
        f.field === "update.headline" && f.status === "drafted" ? { ...f, text: "Third-quarter 2026 results (edited)" } : f,
      ),
    };
    const record: RefreshRecord = { candidate: edited, verification: verifyCandidate(edited, store), approval };
    const outcome = applyRefresh(baseline, record);
    expect(outcome.status).toBe("retained");
    expect(outcome.company.lastReviewed).toBe("2026-07-17");
    expect(outcome.reasons.join(" ")).toContain("changed after approval");
  });

  it("keeps the last approved content when verification fails, even if someone approved it", () => {
    const baseline = q2Baseline();
    const wrong = wrongPeriodCase(store);
    const outcome = applyRefresh(baseline, { ...wrong, approval: approve(wrong.candidate) });
    expect(outcome.status).toBe("retained");
    expect(outcome.reasons.join(" ")).toContain("verification failed");
    expect(outcome.company.metric.status === "verified" && outcome.company.metric.value).toBe("16%");
  });

  it("doesn't trust a verification report made for another revision", () => {
    const baseline = q2Baseline();
    const other = buildAndVerify(store, Q2);
    const outcome = applyRefresh(baseline, { candidate: q3.candidate, verification: other.verification, approval: approve(q3.candidate) });
    expect(outcome.status).toBe("retained");
    expect(outcome.reasons).toContain("verification was run on a different revision");
  });

  describe("reporting periods", () => {
    const q2 = buildAndVerify(store, Q2);

    it("refuses an older candidate: an approved Q2 refresh leaves the published Q3 brief and its review date intact", () => {
      const outcome = applyRefresh(intuitiveSurgical, { ...q2, approval: approve(q2.candidate) });
      expect(outcome.status).toBe("retained");
      expect(outcome.company).toBe(intuitiveSurgical);
      expect(outcome.company.lastReviewed).toBe("2026-12-03");
      expect(outcome.company.metric.status === "verified" && outcome.company.metric.value).toBe("15%");
      expect(outcome.reasons.join(" ")).toContain("older than the published metric");
      expect(outcome.reasons.join(" ")).toContain("older than the published update");
    });

    it("applies a newer candidate and records its structured period", () => {
      const outcome = applyRefresh(q2Baseline(), { ...q3, approval: approve(q3.candidate) });
      expect(outcome.status).toBe("applied");
      const { metric, update } = outcome.company;
      expect(metric.status === "verified" && metric.reportingPeriod).toEqual({ start: "2026-07-01", end: "2026-09-30" });
      expect(update.status === "verified" && update.reportingPeriod).toEqual({ start: "2026-07-01", end: "2026-09-30" });
    });

    it("refuses a same-period candidate by default, even when approved", () => {
      const outcome = applyRefresh(intuitiveSurgical, { ...q3, approval: approve(q3.candidate) });
      expect(outcome.status).toBe("retained");
      expect(outcome.company).toBe(intuitiveSurgical);
      expect(outcome.reasons.join(" ")).toContain("same-period replacements are refused by default");
    });

    it("refuses when the published brief has no structured period to compare against", () => {
      const { metric } = intuitiveSurgical;
      if (metric.status !== "verified") throw new Error("ISRG metric not verified");
      const unknownPeriod = { ...q2Baseline(), metric: { ...metric, reportingPeriod: undefined } };
      const outcome = applyRefresh(unknownPeriod, { ...q3, approval: approve(q3.candidate) });
      expect(outcome.status).toBe("retained");
      expect(outcome.reasons.join(" ")).toContain("no structured reporting period");
    });

    it("keeps the replay's simulated baseline out of the publishing path", () => {
      const baseline = q2Baseline();
      expect(baseline.lastReviewed).toBe("2026-07-17");
      expect(baseline.metric.status === "verified" && baseline.metric.reportingPeriod?.end).toBe("2026-06-30");
      const failing = wrongPeriodCase(store);
      expect(() => buildReplayBaseline(intuitiveSurgical, failing.candidate, failing.verification)).toThrow();
    });
  });

  it("publishes no refreshes yet: the catalog is the hand-reviewed briefs", () => {
    expect(APPROVED_REFRESHES).toEqual([]);
    expect(applyApprovedRefreshes(companies, [])).toEqual(companies);
    expect(companies.find((c) => c.ticker === "ISRG")).toBe(intuitiveSurgical);
  });
});
