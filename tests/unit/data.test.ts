import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { companies, isBriefReady } from "@/data/companies";
import { sectors } from "@/data/sectors";
import { themes } from "@/data/themes";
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
    company.hook?.source ?? null,
    ...company.themes.map((m) => m.source),
  ].filter((s): s is Source => s !== null);
}

/** All reader-facing text on a brief, for the neutrality check. */
function briefText(company: Company): string {
  return JSON.stringify([
    company.oneLiner,
    company.hook?.text,
    company.themes.map((m) => m.reason),
    company.howItMakesMoney,
    company.metric,
    company.update,
    company.risk,
    company.nextQuestion,
  ]);
}

const verificationLog = readFileSync("docs/source-verification.md", "utf8");

function expectValidSource(source: Source, label: string) {
  expect(source.title.trim(), `${label} title`).not.toBe("");
  expect(source.publisher.trim(), `${label} publisher`).not.toBe("");
  expect(source.url, `${label} url`).toMatch(/^https:\/\//);
  expectValidDate(source.publishedDate, `${label} publishedDate`);
}

const BANNED_PHRASES = [
  "buy now",
  "strong buy",
  "sell now",
  "undervalued",
  "overvalued",
  "price target",
  "you should buy",
  "must-own",
  "top pick",
  "best stock",
  "bargain",
  "outperform",
  "beat the market",
];

describe("editorial data", () => {
  it("has the nine Phase 2 milestone companies", () => {
    expect(companies.map((c) => c.ticker).sort()).toEqual(["AAPL", "ADP", "COST", "ISRG", "MA", "MCD", "MSFT", "V", "WMT"]);
  });

  it("gives every sector a plain-language description and unique id", () => {
    for (const sector of sectors) {
      expect(sector.description.trim().length, sector.id).toBeGreaterThan(20);
    }
    expect(new Set(sectors.map((s) => s.id)).size).toBe(sectors.length);
  });

  it("gives every theme a question, a description and an inclusion rule, without recommendation language", () => {
    for (const theme of themes) {
      expect(theme.label.trim(), theme.id).not.toBe("");
      expect(theme.mechanismLabel.trim(), theme.id).not.toBe("");
      // The example restates a fact from a member's brief, so it must name a company in the theme.
      const member = companies.find((c) => c.ticker === theme.example.ticker);
      expect(member?.themes.some((m) => m.theme === theme.id), `${theme.id} example ticker`).toBe(true);
      expect(theme.example.text.trim(), theme.id).toMatch(/\.$/);
      expect(verificationLog, `${theme.id} example logged`).toContain(theme.example.text);
      expect(theme.question.trim(), theme.id).toMatch(/\?$/);
      expect(theme.description.trim().length, theme.id).toBeGreaterThan(40);
      expect(theme.criterion.trim().length, theme.id).toBeGreaterThan(40);
    }
    const copy = JSON.stringify([themes, sectors]).toLowerCase();
    for (const phrase of BANNED_PHRASES) expect(copy, phrase).not.toContain(phrase);
  });

  it("gives every company a unique 10-digit SEC CIK", () => {
    for (const company of companies) {
      expect(company.cik, company.ticker).toMatch(/^\d{10}$/);
    }
    expect(new Set(companies.map((c) => c.cik)).size).toBe(companies.length);
  });

  it("gives every company a card description, a known sector and an industry", () => {
    const ids = new Set(sectors.map((s) => s.id));
    for (const company of companies) {
      expect(company.oneLiner.trim(), company.ticker).not.toBe("");
      expect(ids.has(company.sector), company.ticker).toBe(true);
      expect(company.industry.trim(), company.ticker).not.toBe("");
    }
  });

  it("gives every theme membership a known theme, a short reason and a valid source", () => {
    const ids = new Set(themes.map((t) => t.id));
    for (const company of companies) {
      const seen = new Set<string>();
      for (const membership of company.themes) {
        const label = `${company.ticker} ${membership.theme}`;
        expect(ids.has(membership.theme), label).toBe(true);
        expect(seen.has(membership.theme), `${label} listed twice`).toBe(false);
        expect(membership.mechanism.trim().length, `${label} mechanism`).toBeGreaterThan(3);
        expect(membership.mechanism.length, `${label} mechanism is a short label`).toBeLessThanOrEqual(40);
        seen.add(membership.theme);
        expect(membership.reason.trim(), label).toMatch(/\.$/);
        expect(membership.reason.length, `${label} reason length`).toBeLessThanOrEqual(240);
        expectValidSource(membership.source, `${label} source`);
      }
    }
  });

  it("keeps each card hook distinct from the one-liner, with a valid source", () => {
    for (const company of companies) {
      if (!company.hook) continue;
      const hook = company.hook.text.trim();
      expect(hook, company.ticker).toMatch(/\.$/);
      expect(hook.length, `${company.ticker} hook length`).toBeLessThanOrEqual(200);
      expect(hook.toLowerCase(), `${company.ticker} hook repeats the one-liner`).not.toContain(
        company.oneLiner.trim().toLowerCase().replace(/\.$/, ""),
      );
      expectValidSource(company.hook.source, `${company.ticker} hook source`);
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

  it("has every brief complete and verified (release rule)", () => {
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
        for (const phrase of BANNED_PHRASES) {
          expect(text, phrase).not.toContain(phrase);
        }
      });
    });
  }
});
