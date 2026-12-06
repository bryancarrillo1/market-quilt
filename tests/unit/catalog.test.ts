import { describe, expect, it } from "vitest";
import { getPublishedCompanies, getPublishedCompany, getSectorCoverage, getSummaries, getThemeCoverage, toSummary } from "@/data/catalog";
import { companies } from "@/data/companies";
import type { Company } from "@/data/types";
import { groupBySector } from "@/lib/group";
import { sectors } from "@/data/sectors";

const ready = companies[0];
const draft: Company = {
  ...ready,
  ticker: "DRFT",
  name: "Draft Example",
  cik: "0000000001",
  lastReviewed: null,
  risk: { status: "unavailable", reason: "Brief in progress" },
};
const list = [ready, draft];

describe("publishing gate", () => {
  it("hides drafts when drafts are off (production)", () => {
    expect(getPublishedCompanies(list, false).map((c) => c.ticker)).toEqual([ready.ticker]);
    expect(getPublishedCompany("DRFT", list, false)).toBeUndefined();
    expect(getPublishedCompany("drft", list, false)).toBeUndefined();
    expect(getSummaries(list, false).map((s) => s.ticker)).toEqual([ready.ticker]);
  });

  it("shows drafts, marked not ready, when drafts are on (development)", () => {
    expect(getPublishedCompany("DRFT", list, true)?.ticker).toBe("DRFT");
    const summary = getSummaries(list, true).find((s) => s.ticker === "DRFT");
    expect(summary?.ready).toBe(false);
  });

  it("finds published companies by ticker in any case, and nothing for unknown tickers", () => {
    expect(getPublishedCompany(ready.ticker.toLowerCase(), list, false)?.ticker).toBe(ready.ticker);
    expect(getPublishedCompany("ZZZZ", list, false)).toBeUndefined();
  });
});

describe("lightweight summaries", () => {
  it("carry only card and search fields, never brief bodies", () => {
    for (const company of companies) {
      const summary = toSummary(company);
      expect(Object.keys(summary).sort()).toEqual(["hook", "name", "oneLiner", "ready", "sector", "themes", "ticker"]);
      const text = JSON.stringify(summary);
      if (company.risk.status === "verified") expect(text).not.toContain(company.risk.heading);
      if (company.howItMakesMoney.status === "verified") expect(text).not.toContain(company.howItMakesMoney.paragraphs[0]);
      for (const membership of summary.themes) expect(Object.keys(membership).sort()).toEqual(["mechanism", "reason", "theme"]);
      if (company.nextQuestion.status === "verified") expect(text).not.toContain(company.nextQuestion.question);
    }
  });
});

describe("coverage", () => {
  const summaries = getSummaries(companies, false);

  it("counts every sector, including ones not covered yet", () => {
    const coverage = getSectorCoverage(summaries);
    expect(coverage).toHaveLength(sectors.length);
    expect(coverage.reduce((sum, c) => sum + c.count, 0)).toBe(summaries.length);
  });

  it("lists theme members A–Z and drops themes with no published member", () => {
    for (const { members } of getThemeCoverage(summaries)) {
      expect(members.length).toBeGreaterThan(0);
      expect(members.map((m) => m.name)).toEqual([...members.map((m) => m.name)].sort((a, b) => a.localeCompare(b, "en")));
    }
    expect(getThemeCoverage([])).toEqual([]);
  });

  it("groups by sector A–Z, alphabetical within each, dropping empty sectors", () => {
    const groups = groupBySector(summaries, sectors);
    expect(groups.map((g) => g.sector.name)).toEqual([...groups.map((g) => g.sector.name)].sort());
    for (const group of groups) {
      expect(group.companies.length).toBeGreaterThan(0);
      const names = group.companies.map((c) => c.name);
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en")));
    }
  });
});
