/**
 * The replay's simulated starting point: the Intuitive brief as it would have
 * stood after the Q2 2026 release was approved.
 *
 * This is built directly, not through `applyRefresh`: the real publishing
 * check correctly refuses to put Q2 figures over the published Q3 brief.
 * The baseline is a fixture for the replay, so it is labelled simulated, and
 * it still requires a Q2 candidate that passed verification for its exact
 * revision.
 */
import type { Company } from "../data/types";
import { withCandidateFields } from "./apply.ts";
import { revisionOf } from "./revision.ts";
import type { RefreshCandidate, VerificationReport } from "./types.ts";

export const REPLAY_BASELINE = {
  reviewer: "Replay baseline (simulated approval)",
  reviewedOn: "2026-07-17",
} as const;

export function buildReplayBaseline(
  today: Company,
  candidate: RefreshCandidate,
  verification: VerificationReport,
  reviewedOn: string = REPLAY_BASELINE.reviewedOn,
): Company {
  if (verification.revision !== revisionOf(candidate) || !verification.passed) {
    throw new Error("The replay baseline needs a candidate that passed verification for its exact revision");
  }
  if (candidate.fields.some((f) => f.status !== "drafted")) {
    throw new Error("The replay baseline needs every field drafted");
  }
  return withCandidateFields(today, candidate, reviewedOn);
}
