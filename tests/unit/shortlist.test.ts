import { describe, expect, it } from "vitest";
import {
  STORAGE_KEY,
  addItem,
  createShortlistStore,
  parseShortlist,
  serializeShortlist,
  type StorageLike,
} from "@/lib/shortlist";

const known = new Set(["AAPL", "COST", "V"]);
const fixedNow = () => new Date("2026-11-29T12:00:00Z");

class MemoryStorage implements StorageLike {
  data = new Map<string, string>();
  writes = 0;
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.writes++;
    this.data.set(key, value);
  }
  stored() {
    const raw = this.data.get(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }
}

function makeStore(storage: StorageLike | (() => StorageLike)) {
  return createShortlistStore({
    getStorage: typeof storage === "function" ? storage : () => storage,
    knownTickers: known,
    now: fixedNow,
  });
}

describe("save is idempotent", () => {
  it("addItem returns the same list when the ticker is already saved", () => {
    const once = addItem([], "COST", fixedNow());
    const twice = addItem(once, "COST", fixedNow());
    const lowercase = addItem(twice, "cost", fixedNow());
    expect(twice).toBe(once);
    expect(lowercase).toBe(once);
    expect(once).toHaveLength(1);
  });

  it("repeated saves through the store create exactly one stored entry", () => {
    const storage = new MemoryStorage();
    const store = makeStore(storage);
    store.save("COST");
    store.save("COST");
    store.save("cost");
    expect(store.getSnapshot().items).toHaveLength(1);
    expect(storage.stored().items).toHaveLength(1);
    expect(storage.stored().items[0].ticker).toBe("COST");
  });

  it("a repeat save keeps notes already written", () => {
    const storage = new MemoryStorage();
    const store = makeStore(storage);
    store.save("COST");
    store.setNote("COST", "why", "Membership model");
    store.save("COST");
    expect(store.getSnapshot().items[0].why).toBe("Membership model");
  });

  it("a repeat save after reloading (new store, same storage) still yields one entry", () => {
    const storage = new MemoryStorage();
    makeStore(storage).save("COST");
    const afterReload = makeStore(storage);
    afterReload.save("COST");
    expect(afterReload.getSnapshot().items).toHaveLength(1);
    expect(storage.stored().items).toHaveLength(1);
  });

  it("ignores tickers the app doesn't cover", () => {
    const storage = new MemoryStorage();
    const store = makeStore(storage);
    store.save("XYZ");
    expect(store.getSnapshot().items).toHaveLength(0);
  });
});

describe("remove and notes", () => {
  it("remove takes the company off the list and out of storage", () => {
    const storage = new MemoryStorage();
    const store = makeStore(storage);
    store.save("COST");
    store.save("AAPL");
    store.remove("COST");
    expect(store.getSnapshot().items.map((i) => i.ticker)).toEqual(["AAPL"]);
    expect(storage.stored().items.map((i: { ticker: string }) => i.ticker)).toEqual(["AAPL"]);
  });

  it("writes every note change to storage synchronously", () => {
    const storage = new MemoryStorage();
    const store = makeStore(storage);
    store.save("COST");
    store.setNote("COST", "why", "W");
    store.setNote("COST", "check", "Traffic vs ticket");
    // No await, no timers: the latest value is already in storage.
    expect(storage.stored().items[0]).toMatchObject({ why: "W", check: "Traffic vs ticket" });
    expect(makeStore(storage).getSnapshot().items[0]).toMatchObject({ why: "W", check: "Traffic vs ticket" });
  });
});

describe("parsing stored data", () => {
  it("treats missing data as an empty list without an issue", () => {
    expect(parseShortlist(null, known)).toEqual({ items: [], invalid: false });
  });

  it.each([
    ["not JSON", "{oops"],
    ["wrong version", JSON.stringify({ version: 2, items: [] })],
    ["items not an array", JSON.stringify({ version: 1, items: "COST" })],
    ["an array at the top level", JSON.stringify([{ ticker: "COST" }])],
  ])("resets to empty and flags %s", (_label, raw) => {
    expect(parseShortlist(raw, known)).toEqual({ items: [], invalid: true });
  });

  it("dedupes tampered duplicates, keeping the first entry", () => {
    const raw = JSON.stringify({
      version: 1,
      items: [
        { ticker: "COST", savedAt: "2026-11-01T00:00:00Z", why: "first", check: "" },
        { ticker: "cost", savedAt: "2026-11-02T00:00:00Z", why: "second", check: "" },
      ],
    });
    const { items } = parseShortlist(raw, known);
    expect(items).toHaveLength(1);
    expect(items[0].why).toBe("first");
  });

  it("drops unknown tickers and malformed entries, keeps the rest", () => {
    const raw = JSON.stringify({
      version: 1,
      items: [{ ticker: "ZZZZ" }, 42, { ticker: "V", why: 7 }],
    });
    const result = parseShortlist(raw, known);
    expect(result.invalid).toBe(true);
    expect(result.items).toEqual([{ ticker: "V", savedAt: new Date(0).toISOString(), why: "", check: "" }]);
  });

  it("round-trips through serialize", () => {
    const items = addItem([], "COST", fixedNow());
    expect(parseShortlist(serializeShortlist(items), known).items).toEqual(items);
  });
});

describe("storage failures leave the shortlist usable", () => {
  it("invalid stored data resets, raises a notice and is overwritten", () => {
    const storage = new MemoryStorage();
    storage.data.set(STORAGE_KEY, "{not json");
    const store = makeStore(storage);
    expect(store.getSnapshot()).toMatchObject({ ready: true, items: [], issue: "invalid-data" });
    expect(storage.stored()).toEqual({ version: 1, items: [] });
    store.save("COST");
    expect(store.getSnapshot().items).toHaveLength(1);
  });

  it("falls back to memory when storage can't be opened", () => {
    const store = makeStore(() => {
      throw new Error("SecurityError");
    });
    expect(store.getSnapshot().issue).toBe("storage-unavailable");
    store.save("COST");
    store.setNote("COST", "why", "still works");
    expect(store.getSnapshot().items[0].why).toBe("still works");
  });

  it("falls back to memory when writes throw (e.g. quota exceeded)", () => {
    const storage: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    const store = makeStore(storage);
    expect(store.getSnapshot().issue).toBeNull();
    store.save("COST");
    expect(store.getSnapshot()).toMatchObject({ issue: "storage-unavailable" });
    expect(store.getSnapshot().items).toHaveLength(1);
  });

  it("a dismissed storage notice doesn't come back on the next failed write", () => {
    const storage: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    const store = makeStore(storage);
    store.save("COST");
    store.dismissIssue();
    store.setNote("COST", "why", "typing");
    expect(store.getSnapshot().issue).toBeNull();
  });

  it("the server snapshot is empty and not ready, so hydration never mismatches", () => {
    const store = makeStore(new MemoryStorage());
    expect(store.getServerSnapshot()).toEqual({ ready: false, items: [], issue: null, handoff: null });
  });
});

describe("Use this question (adoptQuestion)", () => {
  const QUESTION = "Are comparable sales growing because members shop more often, or because they spend more per visit?";

  it("unsaved company: saves it once, fills the check note, and records a one-time handoff", () => {
    const storage = new MemoryStorage();
    const store = makeStore(storage);
    expect(store.adoptQuestion("COST", QUESTION)).toBe("filled");
    expect(store.getSnapshot().items).toEqual([
      { ticker: "COST", savedAt: fixedNow().toISOString(), why: "", check: QUESTION },
    ]);
    expect(storage.writes).toBe(1); // one synchronous write: survives an immediate reload
    expect(storage.stored().items[0].check).toBe(QUESTION);
    expect(store.getSnapshot().handoff).toEqual({ ticker: "COST", field: "check", outcome: "filled", focused: false });
  });

  it.each([
    ["empty", ""],
    ["whitespace-only", "   \n"],
  ])("saved company with a %s check note: fills it and keeps the other note and savedAt", (_label, check) => {
    const storage = new MemoryStorage();
    storage.data.set(
      STORAGE_KEY,
      JSON.stringify({ version: 1, items: [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "I shop there", check }] }),
    );
    const store = makeStore(storage);
    expect(store.adoptQuestion("COST", QUESTION)).toBe("filled");
    expect(store.getSnapshot().items).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "I shop there", check: QUESTION },
    ]);
    expect(store.getSnapshot().handoff?.outcome).toBe("filled");
  });

  it("saved company with an existing note: keeps both notes, writes nothing, still hands off", () => {
    const storage = new MemoryStorage();
    storage.data.set(
      STORAGE_KEY,
      JSON.stringify({ version: 1, items: [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "W", check: "My own question" }] }),
    );
    const store = makeStore(storage);
    const before = store.getSnapshot().items;
    const writesBefore = storage.writes;
    expect(store.adoptQuestion("COST", QUESTION)).toBe("kept");
    expect(store.getSnapshot().items).toBe(before);
    expect(storage.writes).toBe(writesBefore);
    expect(store.getSnapshot().items[0]).toMatchObject({ why: "W", check: "My own question" });
    expect(store.getSnapshot().handoff).toEqual({ ticker: "COST", field: "check", outcome: "kept", focused: false });
  });

  it("a second use after filling keeps the note and never duplicates the entry", () => {
    const store = makeStore(new MemoryStorage());
    store.adoptQuestion("COST", QUESTION);
    expect(store.adoptQuestion("COST", QUESTION)).toBe("kept");
    expect(store.getSnapshot().items).toHaveLength(1);
  });

  it("the handoff is in memory only: absent from storage and after a reload", () => {
    const storage = new MemoryStorage();
    const store = makeStore(storage);
    store.adoptQuestion("COST", QUESTION);
    expect(storage.stored()).not.toHaveProperty("handoff");
    expect(makeStore(storage).getSnapshot().handoff).toBeNull(); // a reload starts a new store
  });

  it("jumps once, keeps the confirmation for the visit, and clears it when the visit ends", () => {
    const store = makeStore(new MemoryStorage());
    store.adoptQuestion("COST", QUESTION);
    // Leaving the brief for the Shortlist must not drop a handoff that hasn't been shown yet.
    store.endShortlistVisit();
    expect(store.getSnapshot().handoff).toMatchObject({ outcome: "filled", focused: false });
    // The Shortlist focuses the note: the confirmation stays, but it won't jump again.
    store.markHandoffFocused();
    store.markHandoffFocused(); // idempotent (Strict Mode runs effects twice in dev)
    expect(store.getSnapshot().handoff).toMatchObject({ outcome: "filled", focused: true });
    // Navigating away ends the visit: no stale confirmation on a normal return.
    store.endShortlistVisit();
    expect(store.getSnapshot().handoff).toBeNull();
    // A fresh use starts a new one-time jump.
    expect(store.adoptQuestion("COST", QUESTION)).toBe("kept");
    expect(store.getSnapshot().handoff).toMatchObject({ outcome: "kept", focused: false });
  });

  it("works in memory when storage is blocked", () => {
    const store = makeStore(() => {
      throw new Error("SecurityError");
    });
    expect(store.adoptQuestion("COST", QUESTION)).toBe("filled");
    expect(store.getSnapshot().items[0].check).toBe(QUESTION);
  });

  it("ignores tickers the app doesn't cover", () => {
    const store = makeStore(new MemoryStorage());
    expect(store.adoptQuestion("XYZ", QUESTION)).toBeNull();
    expect(store.getSnapshot().handoff).toBeNull();
  });
});
