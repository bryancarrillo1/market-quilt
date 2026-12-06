import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { companies } from "@/data/companies";

/**
 * Runs after `next build` (see `npm run test:e2e`). Briefs must stay on the
 * server: the browser only ever gets lightweight card summaries. This fails if
 * text that appears only in a brief ends up in any client JavaScript.
 */

const STATIC_DIR = ".next/static";

function filesUnder(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

describe("client bundle", () => {
  const scripts = filesUnder(STATIC_DIR).filter((f) => f.endsWith(".js"));
  const bundle = scripts.map((f) => readFileSync(f, "utf8")).join("\n");

  it("exists (run `next build` first)", () => {
    expect(scripts.length).toBeGreaterThan(0);
  });

  for (const company of companies) {
    it(`doesn't ship the ${company.ticker} brief`, () => {
      const briefOnly = [
        company.risk.status === "verified" ? company.risk.heading : null,
        company.howItMakesMoney.status === "verified" ? company.howItMakesMoney.paragraphs[0] : null,
        company.metric.status === "verified" ? company.metric.whyItMatters : null,
      ].filter((text): text is string => text !== null);
      for (const text of briefOnly) {
        // Compare on a distinctive slice so JS string escaping of quotes doesn't hide a match.
        const probe = text.slice(0, 60).replace(/["'’“”]/g, "");
        expect(bundle.includes(probe), `brief text found in client JS: "${probe}"`).toBe(false);
      }
    });
  }
});
