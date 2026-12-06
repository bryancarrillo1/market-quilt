/**
 * The stored SEC documents the Intuitive Surgical replay uses, and a loader
 * that checks each file against the hash recorded when it was downloaded.
 * Refresh it with `node scripts/refresh/fetch-fixtures.ts`.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { htmlToLines } from "./html.ts";

export interface FixtureDocumentSpec {
  key: string;
  ticker: string;
  cik: string;
  form: string;
  exhibit: string;
  accession: string;
  url: string;
  /** Filing date on EDGAR. */
  filed: string;
  title: string;
  publisher: string;
  /** Path under fixtures/sec/<TICKER>. */
  path: string;
}

export const FIXTURE_DOCUMENTS: FixtureDocumentSpec[] = [
  {
    key: "isrg-2026-q2-release",
    ticker: "ISRG",
    cik: "0001035267",
    form: "8-K",
    exhibit: "EX-99.1",
    accession: "0001035267-26-000047",
    url: "https://www.sec.gov/Archives/edgar/data/1035267/000103526726000047/q226ex-991earningsrelease.htm",
    filed: "2026-07-16",
    title: "Intuitive Announces Second Quarter Earnings",
    publisher: "Intuitive Surgical, Inc., earnings release (Exhibit 99.1 to Form 8-K)",
    path: "0001035267-26-000047/q226ex-991earningsrelease.htm",
  },
  {
    key: "isrg-2026-q3-release",
    ticker: "ISRG",
    cik: "0001035267",
    form: "8-K",
    exhibit: "EX-99.1",
    accession: "0001035267-26-000067",
    url: "https://www.sec.gov/Archives/edgar/data/1035267/000103526726000067/q326ex-991earningsrelease.htm",
    filed: "2026-10-20",
    title: "Intuitive Announces Third Quarter Earnings",
    publisher: "Intuitive Surgical, Inc., earnings release (Exhibit 99.1 to Form 8-K)",
    path: "0001035267-26-000067/q326ex-991earningsrelease.htm",
  },
];

export const COMPANY_FACTS = {
  cik: "0001035267",
  url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001035267.json",
  path: "companyfacts.json",
  concepts: ["RevenueFromContractWithCustomerExcludingAssessedTax", "EarningsPerShareDiluted"],
  keepFrom: "2025-01-01",
} as const;

export interface FixtureManifest {
  cik: string;
  fetchedOn: string;
  documents: (FixtureDocumentSpec & { sha256: string; bytes: number })[];
  companyFacts: {
    url: string;
    path: string;
    concepts: string[];
    keptFactsEndingOnOrAfter: string;
    sha256: string;
  } | null;
}

/** One XBRL fact exactly as Company Facts publishes it. */
export interface CompanyFact {
  start?: string;
  end: string;
  val: number;
  accn: string;
  fy: number;
  fp: string;
  form: string;
  filed: string;
  frame?: string;
}

export interface CompanyFactsFile {
  cik: number;
  entityName: string;
  facts: Record<string, Record<string, { label: string; description: string; units: Record<string, CompanyFact[]> }>>;
}

export interface StoredDocument {
  spec: FixtureDocumentSpec;
  lines: string[];
}

export interface FixtureStore {
  manifest: FixtureManifest;
  documents: Map<string, StoredDocument>;
  companyFacts: CompanyFactsFile;
  /** Files whose bytes no longer match the hash in the manifest. */
  integrityFailures: string[];
}

export const DEFAULT_FIXTURE_ROOT = join(import.meta.dirname, "../../fixtures/sec/ISRG");

const sha256 = (data: Buffer | string) => createHash("sha256").update(data).digest("hex");

export function loadFixtureStore(root: string = DEFAULT_FIXTURE_ROOT): FixtureStore {
  const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8")) as FixtureManifest;
  const integrityFailures: string[] = [];
  const documents = new Map<string, StoredDocument>();
  for (const doc of manifest.documents) {
    const bytes = readFileSync(join(root, doc.path));
    if (sha256(bytes) !== doc.sha256) integrityFailures.push(doc.path);
    documents.set(doc.key, { spec: doc, lines: htmlToLines(bytes.toString("utf8")) });
  }
  if (!manifest.companyFacts) throw new Error("fixtures: manifest has no Company Facts entry");
  const factsText = readFileSync(join(root, manifest.companyFacts.path), "utf8");
  if (sha256(factsText) !== manifest.companyFacts.sha256) integrityFailures.push(manifest.companyFacts.path);
  return { manifest, documents, companyFacts: JSON.parse(factsText) as CompanyFactsFile, integrityFailures };
}
