import { createHash } from "node:crypto";
import type { RefreshCandidate } from "./types.ts";

/** JSON with object keys sorted, so the same content always hashes the same. */
export function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${canonicalJson(v)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

/**
 * The exact revision of a candidate: a hash of everything in it (text,
 * citations, evidence, calculations, sources). Approvals and verification
 * reports name this revision, so any change after approval is detected.
 */
export function revisionOf(candidate: RefreshCandidate): string {
  return `sha256:${createHash("sha256").update(canonicalJson(candidate)).digest("hex")}`;
}
