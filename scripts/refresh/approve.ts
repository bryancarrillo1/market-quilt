/**
 * Records a person's approval of one exact candidate revision.
 *
 *   npm run refresh:approve -- candidates/ISRG/<accession>.candidate.json --reviewer "Your name" [--date YYYY-MM-DD]
 *
 * Re-runs verification against the stored filings first and refuses to
 * approve a candidate that fails. The approval names the revision hash; if
 * the candidate changes afterwards, the approval no longer applies.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { loadFixtureStore } from "../../src/refresh/fixtures.ts";
import { revisionOf } from "../../src/refresh/revision.ts";
import type { RefreshApproval, RefreshCandidate } from "../../src/refresh/types.ts";
import { verifyCandidate } from "../../src/refresh/verify.ts";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const path = args.find((a) => a.endsWith(".candidate.json"));
const reviewer = flag("reviewer")?.trim();
// Local calendar date (en-CA formats as YYYY-MM-DD).
const approvedOn = flag("date") ?? new Date().toLocaleDateString("en-CA");
if (!path || !reviewer) {
  console.error('Usage: npm run refresh:approve -- <file>.candidate.json --reviewer "Your name" [--date YYYY-MM-DD]');
  process.exit(2);
}

const candidate = JSON.parse(readFileSync(path, "utf8")) as RefreshCandidate;
const verification = verifyCandidate(candidate, loadFixtureStore());
if (!verification.passed) {
  console.error("Not approved: verification fails for this candidate.");
  for (const c of verification.checks.filter((x) => !x.ok)) console.error(`  ${c.check} · ${c.target}: ${c.detail}`);
  process.exit(1);
}
if (candidate.fields.some((f) => f.status !== "drafted")) {
  console.error("Not approved: some fields have insufficient evidence.");
  process.exit(1);
}

const approval: RefreshApproval = {
  kind: "refresh-approval",
  ticker: candidate.ticker,
  accession: candidate.filing.accession,
  revision: revisionOf(candidate),
  reviewer,
  approvedOn,
};
const out = path.replace(/\.candidate\.json$/, ".approval.json");
writeFileSync(out, JSON.stringify(approval, null, 2) + "\n");
console.log(`Approved ${candidate.ticker} ${candidate.filing.accession}
  revision ${approval.revision}
  by ${reviewer} on ${approvedOn}
  wrote ${out}`);
