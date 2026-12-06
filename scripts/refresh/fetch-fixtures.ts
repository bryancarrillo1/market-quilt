/**
 * Downloads the SEC documents the Intuitive Surgical refresh replay uses and
 * stores them in fixtures/sec/ISRG, so the replay and its tests run offline.
 *
 *   node scripts/refresh/fetch-fixtures.ts
 *
 * SEC asks automated clients for a User-Agent with contact details. Put yours
 * in ~/.sec-user-agent (one line). It is read here and never printed or saved.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { FIXTURE_DOCUMENTS, COMPANY_FACTS, type FixtureManifest } from "../../src/refresh/fixtures.ts";

const ROOT = join(import.meta.dirname, "../../fixtures/sec/ISRG");
const userAgent = readFileSync(join(homedir(), ".sec-user-agent"), "utf8").trim();

async function get(url: string): Promise<Buffer> {
  const res = await fetch(url, { headers: { "User-Agent": userAgent, Accept: "*/*" } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  await new Promise((r) => setTimeout(r, 250)); // stay well under SEC's rate limit
  return Buffer.from(await res.arrayBuffer());
}

const sha256 = (data: Buffer | string) => createHash("sha256").update(data).digest("hex");

const manifest: FixtureManifest = { cik: COMPANY_FACTS.cik, fetchedOn: new Date().toISOString().slice(0, 10), documents: [], companyFacts: null };

for (const doc of FIXTURE_DOCUMENTS) {
  const body = await get(doc.url);
  const path = join(ROOT, doc.path);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, body);
  manifest.documents.push({ ...doc, sha256: sha256(body), bytes: body.length });
  console.log(`saved ${doc.path} (${body.length} bytes)`);
}

// Company Facts is several megabytes; keep only the concepts the replay cites, with each fact object unchanged.
const facts = JSON.parse((await get(COMPANY_FACTS.url)).toString("utf8"));
const trimmed = {
  cik: facts.cik,
  entityName: facts.entityName,
  facts: {
    "us-gaap": Object.fromEntries(
      COMPANY_FACTS.concepts.map((concept) => {
        const entry = facts.facts["us-gaap"][concept];
        if (!entry) throw new Error(`Company Facts has no us-gaap:${concept}`);
        const units = Object.fromEntries(
          Object.entries(entry.units as Record<string, { end: string }[]>).map(([unit, values]) => [
            unit,
            values.filter((v) => v.end >= COMPANY_FACTS.keepFrom),
          ]),
        );
        return [concept, { label: entry.label, description: entry.description, units }];
      }),
    ),
  },
};
const factsJson = JSON.stringify(trimmed, null, 1) + "\n";
writeFileSync(join(ROOT, COMPANY_FACTS.path), factsJson);
manifest.companyFacts = {
  url: COMPANY_FACTS.url,
  path: COMPANY_FACTS.path,
  concepts: [...COMPANY_FACTS.concepts],
  keptFactsEndingOnOrAfter: COMPANY_FACTS.keepFrom,
  sha256: sha256(factsJson),
};
console.log(`saved ${COMPANY_FACTS.path} (trimmed to ${COMPANY_FACTS.concepts.length} concepts)`);

writeFileSync(join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("saved manifest.json");
