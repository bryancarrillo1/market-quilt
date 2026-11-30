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
    expect(parseShortlist(null)).toEqual({ items: [], invalid: false });
  });

  it.each([
    ["not JSON", "{oops"],
    ["wrong version", JSON.stringify({ version: 2, items: [] })],
    ["items not an array", JSON.stringify({ version: 1, items: "COST" })],
    ["an array at the top level", JSON.stringify([{ ticker: "COST" }])],
  ])("resets to empty and flags %s", (_label, raw) => {
    expect(parseShortlist(raw)).toEqual({ items: [], invalid: true });
  });

  it("dedupes tampered duplicates, keeping the first entry", () => {
    const raw = JSON.stringify({
      version: 1,
      items: [
        { ticker: "COST", savedAt: "2026-11-01T00:00:00Z", why: "first", check: "" },
        { ticker: "cost", savedAt: "2026-11-02T00:00:00Z", why: "second", check: "" },
      ],
    });
    const { items } = parseShortlist(raw);
    expect(items).toHaveLength(1);
    expect(items[0].why).toBe("first");
  });

  it("drops malformed entries but keeps tickers outside the catalog", () => {
    const raw = JSON.stringify({
      version: 1,
      items: [{ ticker: "ZZZZ", savedAt: "2026-11-01T00:00:00Z", why: "kept", check: "" }, 42, { ticker: "" }, { ticker: "V", why: 7 }],
    });
    const result = parseShortlist(raw);
    expect(result.invalid).toBe(true);
    expect(result.items).toEqual([
      { ticker: "ZZZZ", savedAt: "2026-11-01T00:00:00Z", why: "kept", check: "" },
      { ticker: "V", savedAt: new Date(0).toISOString(), why: "", check: "" },
    ]);
  });

  it("round-trips through serialize", () => {
    const items = addItem([], "COST", fixedNow());
    expect(parseShortlist(serializeShortlist(items)).items).toEqual(items);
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

describe("catalog changes never delete saved notes", () => {
  it("hides an entry whose ticker leaves the catalog, keeps it stored, and shows it again when the ticker returns", () => {
    const storage = new MemoryStorage();
    const withV = createShortlistStore({ getStorage: () => storage, knownTickers: new Set(["COST", "V"]), now: fixedNow });
    withV.save("V");
    withV.setNote("V", "why", "Network effects");
    withV.save("COST");

    // A release without Visa in the catalog.
    const withoutV = createShortlistStore({ getStorage: () => storage, knownTickers: new Set(["COST"]), now: fixedNow });
    expect(withoutV.getSnapshot().items.map((i) => i.ticker)).toEqual(["COST"]);
    expect(withoutV.getSnapshot().issue).toBeNull();
    // Edits to other companies in that release don't drop the hidden entry.
    withoutV.setNote("COST", "check", "Traffic vs ticket");
    withoutV.save("COST");
    expect(storage.stored().items.map((i: { ticker: string }) => i.ticker)).toEqual(["V", "COST"]);

    // Visa returns: its note is still there.
    const restored = createShortlistStore({ getStorage: () => storage, knownTickers: new Set(["COST", "V"]), now: fixedNow });
    expect(restored.getSnapshot().items).toEqual([
      { ticker: "V", savedAt: fixedNow().toISOString(), why: "Network effects", check: "" },
      { ticker: "COST", savedAt: fixedNow().toISOString(), why: "", check: "Traffic vs ticket" },
    ]);
  });

  it("existing v1 data from before this change loads unchanged", () => {
    const storage = new MemoryStorage();
    const legacy = { version: 1, items: [{ ticker: "COST", savedAt: "2026-11-29T10:00:00.000Z", why: "I shop there", check: "Comps" }] };
    storage.data.set(STORAGE_KEY, JSON.stringify(legacy));
    const store = makeStore(storage);
    expect(store.getSnapshot()).toMatchObject({ issue: null, items: legacy.items });
    expect(storage.writes).toBe(0);
  });
});

describe("several tabs share one shortlist (read-modify-write)", () => {
  function twoTabs() {
    const storage = new MemoryStorage();
    storage.data.set(
      STORAGE_KEY,
      JSON.stringify({ version: 1, items: [{ ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "", check: "" }] }),
    );
    const a = makeStore(storage);
    const b = makeStore(storage);
    a.getSnapshot();
    b.getSnapshot(); // both tabs have loaded before either edits
    return { storage, a, b };
  }

  it("a note edited in tab A survives a different note edited later in stale tab B", () => {
    const { storage, a, b } = twoTabs();
    a.setNote("COST", "why", "From A");
    b.setNote("COST", "check", "From B");
    expect(storage.stored().items).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "From A", check: "From B" },
    ]);
    expect(b.getSnapshot().items[0]).toMatchObject({ why: "From A", check: "From B" });
  });

  it("saving or removing another company in a stale tab keeps unrelated notes", () => {
    const { storage, a, b } = twoTabs();
    a.save("AAPL");
    a.setNote("COST", "why", "From A");
    b.save("V");
    b.remove("AAPL");
    expect(storage.stored().items).toEqual([
      { ticker: "COST", savedAt: "2026-11-01T00:00:00.000Z", why: "From A", check: "" },
      { ticker: "V", savedAt: fixedNow().toISOString(), why: "", check: "" },
    ]);
  });

  it("Use this question in a stale tab fills an empty note without losing tab A's edit", () => {
    const { storage, a, b } = twoTabs();
    a.setNote("COST", "why", "From A");
    expect(b.adoptQuestion("COST", "Q?")).toBe("filled");
    expect(storage.stored().items[0]).toMatchObject({ why: "From A", check: "Q?" });
    expect(b.getSnapshot().handoff).toMatchObject({ ticker: "COST", outcome: "filled", focused: false });
  });

  it("Use this question in a stale tab keeps a check note another tab already wrote", () => {
    const { storage, a, b } = twoTabs();
    a.setNote("COST", "check", "Mine from A");
    expect(b.adoptQuestion("COST", "Q?")).toBe("kept");
    expect(storage.stored().items[0].check).toBe("Mine from A");
    expect(b.getSnapshot().items[0].check).toBe("Mine from A");
  });

  it("refresh() picks up another tab's change and notifies subscribers; an unchanged read keeps the snapshot", () => {
    const { a, b } = twoTabs();
    let calls = 0;
    b.subscribe(() => calls++);
    const before = b.getSnapshot();
    b.refresh();
    expect(b.getSnapshot()).toBe(before);
    a.setNote("COST", "why", "From A");
    b.refresh();
    expect(calls).toBe(1);
    expect(b.getSnapshot().items[0].why).toBe("From A");
  });

  it("watches external changes only while someone is subscribed", () => {
    const storage = new MemoryStorage();
    let watching = 0;
    let fire: () => void = () => {};
    const store = createShortlistStore({
      getStorage: () => storage,
      knownTickers: known,
      now: fixedNow,
      watchExternalChanges: (onChange) => {
        watching++;
        fire = onChange;
        return () => watching--;
      },
    });
    store.getSnapshot();
    const off = store.subscribe(() => {});
    expect(watching).toBe(1);
    storage.data.set(STORAGE_KEY, JSON.stringify({ version: 1, items: [{ ticker: "V", savedAt: "x", why: "", check: "" }] }));
    fire();
    expect(store.getSnapshot().items.map((i) => i.ticker)).toEqual(["V"]);
    off();
    expect(watching).toBe(0);
  });
});
