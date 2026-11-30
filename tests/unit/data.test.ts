import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { categories, companies, isBriefReady } from "@/data/companies";
import type { Company, Source } from "@/data/types";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const today = new Date().toISOString().slice(0, 10);

function expectValidDate(value: string, label: string) {
  expect(value, `${label} should be YYYY-MM-DD`).toMatch(ISO_DATE);
  expect(Number.isNaN(Date.parse(value)), `${label} should be a real date`).toBe(false);
  expect(value <= today, `${label} should not be in the future`).toBe(true);
}

/** Every source cited on a brief's verified fields. */
function sourcesOf(company: Company): Source[] {
  const { howItMakesMoney, metric, update, risk, nextQuestion } = company;
  return [
    howItMakesMoney.status === "verified" ? howItMakesMoney.source : null,
    metric.status === "verified" ? metric.source : null,
    update.status === "verified" ? update.source : null,
    ...(update.status === "verified" ? (update.additionalSources ?? []) : []),
    risk.status === "verified" ? risk.source : null,
    nextQuestion.status === "verified" ? nextQuestion.startHere : null,
  ].filter((s): s is Source => s !== null);
}

/** All reader-facing text on a brief, for the neutrality check. */
function briefText(company: Company): string {
  return JSON.stringify([company.oneLiner, company.howItMakesMoney, company.metric, company.update, company.risk, company.nextQuestion]);
}

const verificationLog = readFileSync("docs/source-verification.md", "utf8");

function expectValidSource(source: Source, label: string) {
  expect(source.title.trim(), `${label} title`).not.toBe("");
  expect(source.publisher.trim(), `${label} publisher`).not.toBe("");
  expect(source.url, `${label} url`).toMatch(/^https:\/\//);
  expectValidDate(source.publishedDate, `${label} publishedDate`);
}

describe("editorial data", () => {
  it("has the six starter companies", () => {
    expect(companies.map((c) => c.ticker).sort()).toEqual(["AAPL", "COST", "MA", "MSFT", "V", "WMT"]);
  });

  it("gives every category a plain-language description", () => {
    for (const category of categories) {
      expect(category.description.trim().length, category.id).toBeGreaterThan(20);
    }
  });

  it("gives every company a unique 10-digit SEC CIK", () => {
    for (const company of companies) {
      expect(company.cik, company.ticker).toMatch(/^\d{10}$/);
    }
    expect(new Set(companies.map((c) => c.cik)).size).toBe(companies.length);
  });

  it("gives every company a card description and a known category", () => {
    const ids = new Set(categories.map((c) => c.id));
    for (const company of companies) {
      expect(company.oneLiner.trim(), company.ticker).not.toBe("");
      expect(ids.has(company.category), company.ticker).toBe(true);
    }
  });

  for (const company of companies) {
    describe(company.ticker, () => {
      it("has complete, sourced verified fields", () => {
        const { howItMakesMoney, metric, update, risk, nextQuestion } = company;

        if (howItMakesMoney.status === "verified") {
          expect(howItMakesMoney.paragraphs.length).toBeGreaterThanOrEqual(2);
          expect(howItMakesMoney.paragraphs.length).toBeLessThanOrEqual(3);
          expectValidSource(howItMakesMoney.source, "howItMakesMoney.source");
        }
        if (metric.status === "verified") {
          for (const key of ["name", "shortName", "headline", "howToRead", "value", "units", "period", "whyItMatters"] as const) {
            expect(metric[key].trim(), `metric.${key}`).not.toBe("");
          }
          expect(metric.headline, "metric.headline leads with the value").toContain(metric.value);
          expectValidSource(metric.source, "metric.source");
        }
        if (update.status === "verified") {
          expectValidDate(update.publishedDate, "update.publishedDate");
          expect(update.whatHappened.trim()).not.toBe("");
          expectValidSource(update.source, "update.source");
          for (const extra of update.additionalSources ?? []) expectValidSource(extra, "update.additionalSources");
        }
        if (risk.status === "verified") {
          expect(risk.heading.trim()).not.toBe("");
          expectValidSource(risk.source, "risk.source");
        }
        if (nextQuestion.status === "verified") {
          expect(nextQuestion.question.trim()).toMatch(/\?$/);
          expectValidSource(nextQuestion.startHere, "nextQuestion.startHere");
          if (nextQuestion.conceptQuestion) {
            expect(nextQuestion.conceptQuestion.question.trim()).toMatch(/\?$/);
            expect(nextQuestion.conceptQuestion.concept.trim()).not.toBe("");
          }
        }
      });

      it("has a review date whenever any field is verified", () => {
        const anyVerified = [company.howItMakesMoney, company.metric, company.update, company.risk, company.nextQuestion].some(
          (field) => field.status === "verified",
        );
        if (anyVerified) {
          expect(company.lastReviewed).not.toBeNull();
          expectValidDate(company.lastReviewed!, "lastReviewed");
        }
      });

      it("gives every unavailable field a reason", () => {
        for (const field of [company.howItMakesMoney, company.metric, company.update, company.risk, company.nextQuestion]) {
          if (field.status === "unavailable") expect(field.reason.trim()).not.toBe("");
        }
      });
    });
  }

  it("has all six briefs complete and verified (Phase 1 release rule)", () => {
    const notReady = companies.filter((c) => !isBriefReady(c)).map((c) => c.ticker);
    expect(notReady, "briefs that are not ready").toEqual([]);
  });

  it("keeps the Costco concept question on P/E", () => {
    const costco = companies.find((c) => c.ticker === "COST")!;
    if (costco.nextQuestion.status !== "verified") throw new Error("unreachable");
    expect(costco.nextQuestion.conceptQuestion?.concept).toMatch(/price-to-earnings/i);
  });

  for (const company of companies.filter(isBriefReady)) {
    describe(`${company.ticker} provenance`, () => {
      it("was reviewed on or after every source it cites", () => {
        for (const source of sourcesOf(company)) {
          expect(company.lastReviewed! >= source.publishedDate, `${source.title} (${source.publishedDate})`).toBe(true);
        }
      });

      it("is logged in docs/source-verification.md with every cited URL", () => {
        expect(verificationLog).toContain(`## ${company.ticker}: `);
        for (const source of sourcesOf(company)) {
          expect(verificationLog, source.url).toContain(source.url);
        }
      });

      it("avoids recommendation language", () => {
        const text = briefText(company).toLowerCase();
        for (const phrase of ["buy now", "strong buy", "sell now", "undervalued", "overvalued", "price target", "you should buy", "must-own"]) {
          expect(text, phrase).not.toContain(phrase);
        }
      });
    });
  }
});
