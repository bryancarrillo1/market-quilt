/**
 * The publishing side of a refresh. A candidate changes a brief only when:
 *
 * - a person approved that exact revision, and verification passed for that
 *   same revision;
 * - the candidate reports a newer period than the published metric and
 *   update it would replace (compared as structured ISO periods, never as
 *   display text). An older filing never rolls content back, and a filing
 *   for the same period is refused by default (see "Corrections" in
 *   docs/filing-refresh.md).
 *
 * Otherwise the brief keeps its published content and its review date. The
 * result still goes through the usual publishing gate (`isBriefReady`, then
 * `getPublishedCompany`).
 */
import { isBriefReady } from "../data/ready.ts";
import type { Company, ReportingPeriod } from "../data/types";
import { revisionOf } from "./revision.ts";
import type { RefreshApproval, RefreshCandidate, RefreshField, RefreshRecord, VerificationReport } from "./types.ts";

export interface RefreshOutcome {
  company: Company;
  status: "applied" | "retained";
  /** Why the refresh was not applied (empty when applied). */
  reasons: string[];
  revision: string | null;
}

/** Reasons a record can't be approved or applied, whatever brief it targets; empty when it can. */
export function blockingReasons(
  candidate: RefreshCandidate,
  verification: VerificationReport | null,
  approval: RefreshApproval | null,
): string[] {
  const revision = revisionOf(candidate);
  const reasons: string[] = [];
  if (!verification) reasons.push("not verified");
  else if (verification.revision !== revision) reasons.push("verification was run on a different revision");
  else if (!verification.passed) {
    const failed = verification.checks.filter((c) => !c.ok);
    reasons.push(`verification failed (${failed.length} check${failed.length === 1 ? "" : "s"}: ${[...new Set(failed.map((c) => c.check))].join(", ")})`);
  }
  if (candidate.fields.some((f) => f.status !== "drafted")) reasons.push("some fields have insufficient evidence");
  if (!approval) reasons.push("not approved");
  else {
    if (approval.revision !== revision) reasons.push("the draft changed after approval (approved revision doesn't match)");
    if (approval.ticker !== candidate.ticker || approval.accession !== candidate.filing.accession)
      reasons.push("the approval is for a different company or filing");
    if (!approval.reviewer.trim()) reasons.push("the approval names no reviewer");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(approval.approvedOn) || approval.approvedOn < candidate.filing.filed)
      reasons.push("the approval date is missing or earlier than the filing");
  }
  return reasons;
}

/**
 * Whether the candidate is newer than each published field it would replace.
 * Returns the reasons it isn't (empty when every field moves forward).
 */
export function periodReasons(baseline: Company, candidate: RefreshCandidate): string[] {
  const next = candidate.filing.period;
  const reasons: string[] = [];
  const fields: [string, ReportingPeriod | undefined][] = [
    ["metric", baseline.metric.status === "verified" ? baseline.metric.reportingPeriod : undefined],
    ["update", baseline.update.status === "verified" ? baseline.update.reportingPeriod : undefined],
  ];
  for (const [name, published] of fields) {
    if (!published) {
      reasons.push(`the published ${name} has no structured reporting period, so a newer filing can't be confirmed`);
    } else if (next.end < published.end) {
      reasons.push(
        `the candidate reports ${next.start} to ${next.end}, older than the published ${name} (${published.start} to ${published.end}); refreshes never roll content back`,
      );
    } else if (next.end === published.end) {
      reasons.push(
        `the candidate reports the same period as the published ${name} (${published.start} to ${published.end}); same-period replacements are refused by default (corrections need explicit handling)`,
      );
    }
  }
  return reasons;
}

/**
 * The brief with the candidate's metric and update in place and the given
 * review date. No checks: callers decide whether it may be used.
 */
export function withCandidateFields(baseline: Company, candidate: RefreshCandidate, reviewedOn: string): Company {
  if (baseline.metric.status !== "verified") throw new Error(`${baseline.ticker} has no verified metric to refresh`);
  const text = (field: RefreshField) => {
    const f = candidate.fields.find((x) => x.field === field);
    return f && f.status === "drafted" ? f.text : "";
  };
  const period: ReportingPeriod = { start: candidate.filing.period.start, end: candidate.filing.period.end };
  return {
    ...baseline,
    lastReviewed: reviewedOn,
    metric: {
      ...baseline.metric,
      value: text("metric.value"),
      headline: text("metric.headline"),
      period: text("metric.period"),
      context: text("metric.context"),
      whyItMatters: text("metric.whyItMatters"),
      source: candidate.sources.metric,
      reportingPeriod: period,
    },
    update: {
      status: "verified",
      publishedDate: text("update.publishedDate"),
      headline: text("update.headline"),
      whatHappened: text("update.whatHappened"),
      whyInvestigate: text("update.whyInvestigate"),
      source: candidate.sources.update,
      reportingPeriod: period,
    },
  };
}

/** Applies an approved, verified, newer refresh to a brief, or returns the brief unchanged with the reasons. */
export function applyRefresh(baseline: Company, record: RefreshRecord | null): RefreshOutcome {
  if (!record) return { company: baseline, status: "retained", reasons: ["no refresh"], revision: null };
  const { candidate, verification, approval } = record;
  const revision = revisionOf(candidate);
  const reasons = blockingReasons(candidate, verification, approval);
  if (candidate.ticker !== baseline.ticker) reasons.push("the candidate is for a different company");
  if (baseline.metric.status !== "verified" || baseline.update.status !== "verified")
    reasons.push("the brief has no verified metric and update to refresh");
  else reasons.push(...periodReasons(baseline, candidate));
  if (reasons.length > 0 || !approval) return { company: baseline, status: "retained", reasons, revision };

  const refreshed = withCandidateFields(baseline, candidate, approval.approvedOn);
  // Same rule as every brief: publish only when every field is verified and the review date is set.
  if (!isBriefReady(refreshed)) {
    return { company: baseline, status: "retained", reasons: ["the refreshed brief wouldn't pass the publishing gate"], revision };
  }
  return { company: refreshed, status: "applied", reasons: [], revision };
}

/** Applies each company's approved refreshes in filing order. With no records, returns the list unchanged. */
export function applyApprovedRefreshes(companies: readonly Company[], records: readonly RefreshRecord[]): Company[] {
  return companies.map((company) =>
    records
      .filter((r) => r.candidate.ticker === company.ticker)
      .sort((a, b) => a.candidate.filing.filed.localeCompare(b.candidate.filing.filed))
      .reduce((current, record) => applyRefresh(current, record).company, company),
  );
}
