import { describe, expect, it } from "vitest";
import { rankCompanies } from "@/lib/search";

const companies = [
  { ticker: "AAPL", name: "Apple" },
  { ticker: "ADP", name: "ADP" },
  { ticker: "COST", name: "Costco Wholesale" },
  { ticker: "ISRG", name: "Intuitive Surgical" },
  { ticker: "MA", name: "Mastercard" },
  { ticker: "MCD", name: "McDonald's" },
  { ticker: "MSFT", name: "Microsoft" },
  { ticker: "V", name: "Visa" },
  { ticker: "WMT", name: "Walmart" },
];

const tickers = (query: string) => rankCompanies(companies, query).map((c) => c.ticker);

describe("rankCompanies", () => {
  it("returns nothing for an empty query", () => {
    expect(tickers("")).toEqual([]);
    expect(tickers("   ")).toEqual([]);
    expect(tickers("$")).toEqual([]);
  });

  it("puts an exact ticker match first", () => {
    expect(tickers("ma")[0]).toBe("MA");
    expect(tickers("MA")).toEqual(["MA", "WMT"]);
    expect(tickers("v")).toEqual(["V"]);
    expect(tickers("adp")[0]).toBe("ADP");
  });

  it("ignores case, surrounding spaces and a leading $", () => {
    for (const query of ["cost", "COST", "  CoSt ", "$cost", "$ COST"]) {
      expect(tickers(query)[0], query).toBe("COST");
    }
  });

  it("ranks ticker prefixes, then name prefixes, then word starts, then name contains", () => {
    // "m" starts three tickers; Mastercard, McDonald's and Microsoft also start with it but rank no higher.
    expect(tickers("m")).toEqual(["MA", "MCD", "MSFT"]);
    // "w": WMT ticker prefix first, then "Costco Wholesale" (word start).
    expect(tickers("w")).toEqual(["WMT", "COST"]);
    // "sur": a word start in "Intuitive Surgical".
    expect(tickers("sur")).toEqual(["ISRG"]);
    // "art": only contained in "Walmart".
    expect(tickers("art")).toEqual(["WMT"]);
  });

  it("doesn't match single characters inside words", () => {
    // "t" is inside many names but starts no ticker or word.
    expect(tickers("t")).toEqual([]);
  });

  it("matches names with or without the apostrophe", () => {
    expect(tickers("mcdonalds")).toEqual(["MCD"]);
    expect(tickers("McDonald's")).toEqual(["MCD"]);
  });

  it("returns nothing for a query that matches no company", () => {
    expect(tickers("zzz")).toEqual([]);
    expect(tickers("tesla")).toEqual([]);
  });

  it("scales to a 500-company list with exact ticker first", () => {
    const many = Array.from({ length: 500 }, (_, i) => ({ ticker: `T${i}`, name: `Company ${i}` }));
    const ranked = rankCompanies([...many, { ticker: "V", name: "Visa" }], "t1");
    expect(ranked[0].ticker).toBe("T1");
    expect(ranked.length).toBe(111); // T1, T10–T19, T100–T199
  });
});
