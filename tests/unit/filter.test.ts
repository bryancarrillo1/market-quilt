import { describe, expect, it } from "vitest";
import { categories, companies } from "@/data/companies";
import { filterCompanies, groupByCategory } from "@/lib/filter";

const tickers = (query: string, category: Parameters<typeof filterCompanies>[1]["category"] = "all") =>
  filterCompanies(companies, { query, category }).map((c) => c.ticker);

describe("filterCompanies", () => {
  it("returns all six with no query and no category", () => {
    expect(tickers("")).toHaveLength(6);
  });

  it.each(["cost", "COST", "Costco", "costco wholesale", "  CoStCo  "])(
    "matches Costco case-insensitively by ticker or name: %j",
    (query) => {
      expect(tickers(query)).toEqual(["COST"]);
    },
  );

  it("matches tickers that are substrings of names too", () => {
    // "ma" is in Mastercard's ticker and in Walmart's name.
    expect(tickers("ma").sort()).toEqual(["MA", "WMT"]);
  });

  it("combines category with search", () => {
    expect(tickers("ma", "payments")).toEqual(["MA"]);
    expect(tickers("", "retail").sort()).toEqual(["COST", "WMT"]);
  });

  it("returns nothing for a query that matches no company", () => {
    expect(tickers("zzz")).toEqual([]);
    expect(tickers("visa", "technology")).toEqual([]);
  });
});

describe("groupByCategory", () => {
  it("orders groups Technology, Retail, Payments, alphabetical within each", () => {
    const groups = groupByCategory(companies, categories);
    expect(groups.map((g) => g.category.id)).toEqual(["technology", "retail", "payments"]);
    expect(groups.map((g) => g.companies.map((c) => c.name))).toEqual([
      ["Apple", "Microsoft"],
      ["Costco Wholesale", "Walmart"],
      ["Mastercard", "Visa"],
    ]);
  });

  it("drops empty groups", () => {
    const groups = groupByCategory(filterCompanies(companies, { query: "visa", category: "all" }), categories);
    expect(groups.map((g) => g.category.id)).toEqual(["payments"]);
  });
});
