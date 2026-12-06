/**
 * Replays a real filing update for Intuitive Surgical, offline and without a
 * model: the brief as approved after the Q2 2026 release, then the Q3 2026
 * release (8-K filed 2026-10-20) as a new candidate.
 *
 *   npm run refresh:replay
 *
 * Writes candidates/ISRG/<accession>.candidate.json, .verification.json and
 * .diff.md. Nothing here touches the published catalog. Approve with
 * `npm run refresh:approve -- candidates/ISRG/<accession>.candidate.json --reviewer "Your name"`,
 * then run the replay again to see the approved candidate applied.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { intuitiveSurgical } from "../../src/data/companies/isrg.ts";
import { applyRefresh } from "../../src/refresh/apply.ts";
import { renderDiff } from "../../src/refresh/diff.ts";
import { loadFixtureStore } from "../../src/refresh/fixtures.ts";
import { buildAndVerify, wrongPeriodCase } from "../../src/refresh/pipeline.ts";
import { revisionOf } from "../../src/refresh/revision.ts";
import { buildReplayBaseline, REPLAY_BASELINE } from "../../src/refresh/replayBaseline.ts";
import type { RefreshApproval } from "../../src/refresh/types.ts";

const ROOT = join(import.meta.dirname, "../..");
const OUT = join(ROOT, "candidates/ISRG");
const rel = (p: string) => relative(ROOT, p);
mkdirSync(OUT, { recursive: true });

const store = loadFixtureStore();

// 1. The last approved version: the brief's metric and update as drafted from the Q2 2026 release.
//    Built separately (src/refresh/replayBaseline.ts), not through applyRefresh: the real publishing
//    check refuses to put Q2 figures over today's Q3 brief. Its approval is simulated and labelled so.
const q2 = buildAndVerify(store, "isrg-2026-q2-release");
const baseline = { company: buildReplayBaseline(intuitiveSurgical, q2.candidate, q2.verification) };

// The same Q2 candidate, approved, offered to today's published Q3 brief: must be refused.
const rollback = applyRefresh(intuitiveSurgical, {
  ...q2,
  approval: {
    kind: "refresh-approval",
    ticker: "ISRG",
    accession: q2.candidate.filing.accession,
    revision: revisionOf(q2.candidate),
    reviewer: REPLAY_BASELINE.reviewer,
    approvedOn: REPLAY_BASELINE.reviewedOn,
  },
});

// 2. The new filing: the Q3 2026 release.
const q3 = buildAndVerify(store, "isrg-2026-q3-release");
const accession = q3.candidate.filing.accession;
const approvalPath = join(OUT, `${accession}.approval.json`);
const approval = existsSync(approvalPath) ? (JSON.parse(readFileSync(approvalPath, "utf8")) as RefreshApproval) : null;
const outcome = applyRefresh(baseline.company, { ...q3, approval });

const files = {
  candidate: join(OUT, `${accession}.candidate.json`),
  verification: join(OUT, `${accession}.verification.json`),
  diff: join(OUT, `${accession}.diff.md`),
};
writeFileSync(files.candidate, JSON.stringify(q3.candidate, null, 2) + "\n");
writeFileSync(files.verification, JSON.stringify(q3.verification, null, 2) + "\n");
writeFileSync(files.diff, renderDiff({ baseline: baseline.company, ...q3, outcome }));

// 3. Regression case: a real excerpt from the wrong period must fail.
const wrong = wrongPeriodCase(store);
const wrongPeriodChecks = wrong.verification.checks.filter((c) => !c.ok);

const failed = q3.verification.checks.filter((c) => !c.ok);
console.log(`Intuitive Surgical refresh replay
  Last approved:  Q2 2026 release (${q2.candidate.filing.accession}), reviewed ${baseline.company.lastReviewed} (simulated baseline)
  New filing:     Q3 2026 release (${accession}), filed ${q3.candidate.filing.filed}
  Evidence:       ${q3.candidate.evidence.length} records, ${q3.candidate.calculations.length} calculations
  Verification:   ${q3.verification.passed ? "passed" : "FAILED"} (${q3.verification.checks.length - failed.length}/${q3.verification.checks.length} checks)
  Revision:       ${q3.verification.revision}
  Approval:       ${approval ? `${approval.reviewer}, ${approval.approvedOn}, for ${approval.revision}` : "none yet"}
  Result:         ${
    outcome.status === "applied"
      ? `applied; review date becomes ${outcome.company.lastReviewed}`
      : `kept the last approved content (reviewed ${outcome.company.lastReviewed}): ${outcome.reasons.join("; ")}`
  }

  Rollback guard (approved Q2 candidate onto today's Q3 brief): ${rollback.status === "retained" ? "refused, as it should be" : "APPLIED (this is a bug)"}
${rollback.reasons.map((r) => `    ${r}`).join("\n")}

  Regression (Q2 excerpt labelled as Q3): ${wrong.verification.passed ? "PASSED (this is a bug)" : "rejected, as it should be"}
${wrongPeriodChecks.map((c) => `    ${c.check} · ${c.target}: ${c.detail}`).join("\n")}

  Wrote ${rel(files.diff)}
        ${rel(files.candidate)}
        ${rel(files.verification)}`);
if (outcome.status !== "applied")
  console.log(`\n  To approve this exact revision:\n    npm run refresh:approve -- ${rel(files.candidate)} --reviewer "Your name"`);

if (!q3.verification.passed || wrong.verification.passed || rollback.status !== "retained") process.exit(1);
