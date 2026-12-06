/**
 * A reviewable Markdown diff of a refresh candidate against the last approved
 * brief: each changed field with the evidence it cites, then every evidence
 * record and calculation in full, then the verification results.
 */
import type { Company } from "../data/types";
import { describeCalculation } from "./draft.ts";
import type { RefreshOutcome } from "./apply.ts";
import type { EvidenceRecord, RefreshCandidate, RefreshField, VerificationReport } from "./types.ts";

function currentValue(company: Company, field: RefreshField): string {
  const [section, key] = field.split(".") as ["metric" | "update", string];
  const value = company[section];
  if (value.status !== "verified") return "(unavailable)";
  return String((value as unknown as Record<string, unknown>)[key] ?? "(none)");
}

const quote = (text: string) => text.split("\n").map((l) => `> ${l}`).join("\n");

function period(e: EvidenceRecord): string {
  return e.period.kind === "quarter"
    ? `Q${e.period.quarter} ${e.period.year} (${e.period.start} to ${e.period.end})`
    : `Full-year ${e.period.year} outlook`;
}

export function renderDiff(options: {
  baseline: Company;
  candidate: RefreshCandidate;
  verification: VerificationReport;
  outcome: RefreshOutcome;
}): string {
  const { baseline, candidate, verification, outcome } = options;
  const { filing } = candidate;
  const failed = verification.checks.filter((c) => !c.ok);
  const out: string[] = [];

  out.push(`# Refresh candidate: ${candidate.ticker}, Q${filing.period.quarter} ${filing.period.year}`, "");
  out.push(`- **Filing:** ${filing.form} ${filing.exhibit}, accession ${filing.accession}, filed ${filing.filed}`);
  out.push(`- **Document:** ${filing.documentUrl}`);
  out.push(`- **Reporting period:** ${filing.period.start} to ${filing.period.end}`);
  out.push(`- **Revision:** \`${verification.revision}\``);
  out.push(`- **Drafted by:** ${candidate.drafter} (no model)`);
  out.push(
    `- **Verification:** ${verification.passed ? "passed" : "FAILED"}, ${verification.checks.length - failed.length} of ${verification.checks.length} checks`,
  );
  out.push(
    outcome.status === "applied"
      ? `- **Status:** approved and applied. The brief's review date becomes ${outcome.company.lastReviewed}.`
      : `- **Status:** not published (${outcome.reasons.join("; ")}). The brief keeps its last approved content, reviewed ${baseline.lastReviewed}.`,
  );
  out.push("", "Only the key metric and the recent development are in scope. Every other part of the brief is unchanged.", "");

  out.push("## Proposed changes", "");
  for (const field of candidate.fields) {
    const before = currentValue(baseline, field.field);
    out.push(`### \`${field.field}\``, "");
    if (field.status !== "drafted") {
      out.push(`**Insufficient evidence:** ${field.reason}`, "");
      continue;
    }
    if (before === field.text) {
      out.push("Unchanged.", "");
    } else {
      out.push("```diff", `- ${before}`, `+ ${field.text}`, "```");
    }
    out.push(`Cites: ${field.evidenceIds.map((id) => `\`${id}\``).join(", ")}`, "");
  }
  out.push("### Sources shown on the brief", "");
  out.push("```diff");
  if (baseline.metric.status === "verified") out.push(`- metric: ${baseline.metric.source.title} (${baseline.metric.source.publishedDate})`);
  out.push(`+ metric: ${candidate.sources.metric.title} (${candidate.sources.metric.publishedDate}) · ${candidate.sources.metric.location}`);
  if (baseline.update.status === "verified") out.push(`- update: ${baseline.update.source.title} (${baseline.update.source.publishedDate})`);
  out.push(`+ update: ${candidate.sources.update.title} (${candidate.sources.update.publishedDate}) · ${candidate.sources.update.location}`);
  out.push("```", "");

  out.push("## Evidence", "");
  for (const e of candidate.evidence) {
    out.push(`### \`${e.id}\` · ${e.topic}`, "");
    out.push(`- **Accession:** ${e.accession} (${e.form})`);
    out.push(`- **Document:** ${e.documentUrl}`);
    out.push(`- **Section or table:** ${e.section}`);
    out.push(`- **Period:** ${period(e)}, ${e.role}`);
    const units = Object.entries(e.values).map(([k, v]) => `${k} = ${v.display} (${v.unit})`);
    out.push(`- **Values and units:** ${units.length ? units.join("; ") : "none (supporting text)"}`);
    out.push(`- **Accounting basis:** ${e.basis}`);
    out.push("", quote(e.excerpt), "");
  }

  if (candidate.calculations.length) {
    out.push("## Calculations", "");
    for (const c of candidate.calculations) {
      out.push(`- \`${c.id}\`: ${describeCalculation(c)}. Inputs: ${c.inputs.map((i) => `\`${i.evidenceId}\``).join(", ")}.`);
      if (c.crossCheck) out.push(`  Must match \`${c.crossCheck.evidenceId}\`.${c.crossCheck.valueKey} as stated in the release.`);
    }
    out.push("");
  }

  out.push("## Verification", "");
  if (failed.length) {
    out.push("Failed checks:", "");
    for (const c of failed) out.push(`- **${c.check}** · \`${c.target}\`: ${c.detail}`);
    out.push("");
  }
  const counts = new Map<string, { ok: number; total: number }>();
  for (const c of verification.checks) {
    const n = counts.get(c.check) ?? { ok: 0, total: 0 };
    counts.set(c.check, { ok: n.ok + (c.ok ? 1 : 0), total: n.total + 1 });
  }
  out.push("| Check | Passed |", "|---|---|");
  for (const [check, n] of counts) out.push(`| ${check} | ${n.ok} of ${n.total} |`);
  out.push("");
  return out.join("\n");
}
