import { describe, expect, it } from "vitest";
import { categories, companies, isBriefReady } from "@/data/companies";
import type { Source } from "@/data/types";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const today = new Date().toISOString().slice(0, 10);

function expectValidDate(value: string, label: string) {
  expect(value, `${label} should be YYYY-MM-DD`).toMatch(ISO_DATE);
  expect(Number.isNaN(Date.parse(value)), `${label} should be a real date`).toBe(false);
  expect(value <= today, `${label} should not be in the future`).toBe(true);
}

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

  it("has a complete Costco brief (Costco checkpoint)", () => {
    const costco = companies.find((c) => c.ticker === "COST")!;
    expect(isBriefReady(costco)).toBe(true);
    if (costco.nextQuestion.status !== "verified") throw new Error("unreachable");
    expect(costco.nextQuestion.conceptQuestion?.concept).toMatch(/price-to-earnings/i);
  });
});
