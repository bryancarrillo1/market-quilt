/**
 * Shortlist storage.
 *
 * Stored in localStorage under STORAGE_KEY as
 *   { "version": 1, "items": [{ "ticker", "savedAt", "why", "check" }] }
 *
 * Every read and write is wrapped so that blocked storage, a full quota or
 * hand-edited data never breaks the app. When storage can't be used, the
 * shortlist lives in memory for the session and a notice explains why.
 *
 * Several tabs can share one shortlist. Every change re-reads storage first
 * and applies only that change (read-modify-write), so a tab that loaded
 * earlier never overwrites another tab's notes. Open tabs also pick up
 * changes from other tabs through the browser's `storage` event.
 *
 * Saved entries are never dropped because a ticker is missing from the
 * current catalog: they stay in storage, hidden, and reappear if the
 * company comes back.
 */

export const STORAGE_KEY = "stock-research:shortlist:v1";
export const NOTE_MAX_LENGTH = 1000;

export interface ShortlistItem {
  ticker: string;
  /** ISO timestamp of the first save. */
  savedAt: string;
  /** "Why am I interested?" */
  why: string;
  /** "What do I still need to check?" */
  check: string;
}

export type NoteField = "why" | "check";

/**
 * invalid-data: stored data couldn't be read and was reset.
 * storage-unavailable: the browser refused to read or write storage.
 */
export type ShortlistIssue = "invalid-data" | "storage-unavailable";

export interface ShortlistSnapshot {
  /** False until the client has read storage (always false on the server). */
  ready: boolean;
  items: readonly ShortlistItem[];
  issue: ShortlistIssue | null;
  /** A "Use this question" handoff in progress (memory only, never stored). */
  handoff: Handoff | null;
}

/** The subset of the Storage API the shortlist uses. */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/* ------------------------------------------------------------------ */
/* Pure helpers                                                        */
/* ------------------------------------------------------------------ */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function clampNote(value: unknown): string {
  return typeof value === "string" ? value.slice(0, NOTE_MAX_LENGTH) : "";
}

export interface ParseResult {
  items: ShortlistItem[];
  /** True when stored data was present but partly or wholly unusable. */
  invalid: boolean;
}

/** Tickers as stored: uppercase letters, digits, "." or "-" (e.g. BRK.B), up to 12 characters. */
const TICKER_PATTERN = /^[A-Z0-9][A-Z0-9.-]{0,11}$/;

/**
 * Parses stored shortlist data. Malformed entries are dropped, duplicates are
 * collapsed to the first entry, and anything that isn't the expected shape
 * resets to an empty list. Entries for tickers outside the current catalog
 * are kept: filtering for display happens in the store, never in storage.
 */
export function parseShortlist(raw: string | null): ParseResult {
  if (raw === null || raw === "") return { items: [], invalid: false };

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return { items: [], invalid: true };
  }

  if (!isRecord(data) || data.version !== 1 || !Array.isArray(data.items)) {
    return { items: [], invalid: true };
  }

  let invalid = false;
  const seen = new Set<string>();
  const items: ShortlistItem[] = [];

  for (const entry of data.items) {
    if (!isRecord(entry) || typeof entry.ticker !== "string") {
      invalid = true;
      continue;
    }
    const ticker = entry.ticker.trim().toUpperCase();
    if (!TICKER_PATTERN.test(ticker)) {
      invalid = true;
      continue;
    }
    if (seen.has(ticker)) continue; // duplicate: keep the first entry
    seen.add(ticker);
    items.push({
      ticker,
      savedAt: typeof entry.savedAt === "string" ? entry.savedAt : new Date(0).toISOString(),
      why: clampNote(entry.why),
      check: clampNote(entry.check),
    });
  }

  return { items, invalid };
}

export function serializeShortlist(items: readonly ShortlistItem[]): string {
  return JSON.stringify({ version: 1, items });
}

/** Idempotent: saving a ticker that is already on the list returns the list unchanged. */
export function addItem(items: readonly ShortlistItem[], ticker: string, now: Date): readonly ShortlistItem[] {
  const wanted = ticker.toUpperCase();
  if (items.some((item) => item.ticker === wanted)) return items;
  return [...items, { ticker: wanted, savedAt: now.toISOString(), why: "", check: "" }];
}

export function removeItem(items: readonly ShortlistItem[], ticker: string): readonly ShortlistItem[] {
  const wanted = ticker.toUpperCase();
  return items.some((item) => item.ticker === wanted) ? items.filter((item) => item.ticker !== wanted) : items;
}

export function updateNote(
  items: readonly ShortlistItem[],
  ticker: string,
  field: NoteField,
  value: string,
): readonly ShortlistItem[] {
  const wanted = ticker.toUpperCase();
  return items.map((item) => (item.ticker === wanted ? { ...item, [field]: clampNote(value) } : item));
}

export type AdoptOutcome = "filled" | "kept";

/**
 * Puts a brief's research question into "What do I still need to check?".
 * Saves the company if needed. Never overwrites a note that already has text.
 */
export function adoptQuestionIn(
  items: readonly ShortlistItem[],
  ticker: string,
  question: string,
  now: Date,
): { items: readonly ShortlistItem[]; outcome: AdoptOutcome } {
  const saved = addItem(items, ticker, now);
  const item = saved.find((i) => i.ticker === ticker.toUpperCase());
  if (item && item.check.trim() !== "") return { items: saved, outcome: "kept" };
  return { items: updateNote(saved, ticker, "check", question), outcome: "filled" };
}

/* ------------------------------------------------------------------ */
/* Store                                                               */
/* ------------------------------------------------------------------ */

/**
 * A one-time request to jump to a note on the Shortlist, and the confirmation
 * shown for that visit. Held in memory only, never written to storage.
 *
 * Lifecycle: adoptQuestion() creates it (focused: false) → the Shortlist
 * focuses the note and calls markHandoffFocused() → the confirmation stays
 * visible until endShortlistVisit() runs when the user navigates away.
 */
export interface Handoff {
  ticker: string;
  field: NoteField;
  outcome: AdoptOutcome;
  /** True once the Shortlist has moved focus to the note; it never jumps twice. */
  focused: boolean;
}

export interface ShortlistStore {
  subscribe(listener: () => void): () => void;
  getSnapshot(): ShortlistSnapshot;
  getServerSnapshot(): ShortlistSnapshot;
  save(ticker: string): void;
  remove(ticker: string): void;
  setNote(ticker: string, field: NoteField, value: string): void;
  dismissIssue(): void;
  /** Saves if needed, fills an empty check note, and records a one-time handoff. */
  adoptQuestion(ticker: string, question: string): AdoptOutcome | null;
  /** Records that the Shortlist focused the note, so it won't jump again. */
  markHandoffFocused(): void;
  /** Ends the Shortlist visit: clears a handoff whose note was already focused. */
  endShortlistVisit(): void;
  /** Re-reads storage, e.g. after another tab changed it. */
  refresh(): void;
}

export interface StoreOptions {
  /** Returns the storage to use. May throw (e.g. blocked site data). */
  getStorage: () => StorageLike;
  /** Tickers in the current catalog. Only these are shown; others stay stored but hidden. */
  knownTickers: ReadonlySet<string>;
  now?: () => Date;
  /** Calls `onChange` when another tab changes the stored shortlist. Returns an unsubscribe function. */
  watchExternalChanges?: (onChange: () => void) => () => void;
}

const SERVER_SNAPSHOT: ShortlistSnapshot = Object.freeze({ ready: false, items: [], issue: null, handoff: null });

export function createShortlistStore({
  getStorage,
  knownTickers,
  now = () => new Date(),
  watchExternalChanges,
}: StoreOptions): ShortlistStore {
  let snapshot: ShortlistSnapshot | null = null;
  /** Everything stored, including entries hidden because their ticker isn't in the catalog. */
  let entries: readonly ShortlistItem[] = [];
  /** The raw stored string `entries` was last read from or written as. */
  let lastRaw: string | null = null;
  /** Once the reader dismisses the storage notice, repeated write failures don't bring it back. */
  let storageNoticeDismissed = false;
  const listeners = new Set<() => void>();
  let stopWatching: (() => void) | null = null;

  function storage(): StorageLike | null {
    try {
      return getStorage();
    } catch {
      return null;
    }
  }

  /** The entries to show: only tickers in the current catalog. Keeps the same array when nothing is hidden. */
  function visible(all: readonly ShortlistItem[]): readonly ShortlistItem[] {
    return all.every((item) => knownTickers.has(item.ticker)) ? all : all.filter((item) => knownTickers.has(item.ticker));
  }

  /** Writes synchronously so the latest change survives an immediate reload. */
  function persist(items: readonly ShortlistItem[]): boolean {
    const store = storage();
    if (!store) return false;
    const raw = serializeShortlist(items);
    try {
      store.setItem(STORAGE_KEY, raw);
      lastRaw = raw;
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Brings `entries` up to date with storage. Returns the issue found, if any.
   * When storage can't be read, the in-memory entries stay as they are.
   */
  function sync(): ShortlistIssue | null {
    const store = storage();
    if (!store) return "storage-unavailable";
    let raw: string | null;
    try {
      raw = store.getItem(STORAGE_KEY);
    } catch {
      return "storage-unavailable";
    }
    if (raw === lastRaw) return null;
    const { items, invalid } = parseShortlist(raw);
    entries = items;
    lastRaw = raw;
    if (invalid) {
      // Replace the unreadable data so the notice doesn't come back on every load.
      persist(items);
      return "invalid-data";
    }
    return null;
  }

  function load(): ShortlistSnapshot {
    const issue = sync();
    return { ready: true, items: visible(entries), issue, handoff: null };
  }

  function current(): ShortlistSnapshot {
    if (snapshot === null) snapshot = load();
    return snapshot;
  }

  function emit(next: ShortlistSnapshot) {
    snapshot = next;
    listeners.forEach((listener) => listener());
  }

  /** Publishes `entries` if the visible list changed, keeping the snapshot stable otherwise. */
  function publish(issue: ShortlistIssue | null) {
    const prev = current();
    const items = sameItems(prev.items, visible(entries)) ? prev.items : visible(entries);
    if (items === prev.items && issue === prev.issue) return;
    emit({ ...prev, items, issue });
  }

  /**
   * Read-modify-write: re-reads storage, applies one change to the latest
   * entries, and writes the result. A change that leaves the list as it was
   * writes nothing.
   */
  function mutate(change: (items: readonly ShortlistItem[]) => readonly ShortlistItem[]) {
    const prevIssue = current().issue;
    const syncIssue = sync();
    const next = change(entries);
    let issue: ShortlistIssue | null = syncIssue === "invalid-data" ? "invalid-data" : prevIssue;
    if (next !== entries) {
      entries = next;
      const ok = persist(next);
      if (!ok && !storageNoticeDismissed) issue = "storage-unavailable";
    }
    publish(issue);
  }

  function setHandoff(handoff: Handoff | null) {
    emit({ ...current(), handoff });
  }

  function refresh() {
    if (snapshot === null) return; // not loaded yet: the first read will be current
    const issue = sync();
    publish(issue === "invalid-data" ? issue : current().issue);
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1 && watchExternalChanges) stopWatching = watchExternalChanges(refresh);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && stopWatching) {
          stopWatching();
          stopWatching = null;
        }
      };
    },
    getSnapshot: current,
    getServerSnapshot: () => SERVER_SNAPSHOT,
    save(ticker) {
      if (!knownTickers.has(ticker.toUpperCase())) return;
      mutate((items) => addItem(items, ticker, now()));
    },
    remove(ticker) {
      mutate((items) => removeItem(items, ticker));
    },
    setNote(ticker, field, value) {
      mutate((items) => {
        const item = items.find((i) => i.ticker === ticker.toUpperCase());
        if (!item || item[field] === clampNote(value)) return items;
        return updateNote(items, ticker, field, value);
      });
    },
    adoptQuestion(ticker, question) {
      if (!knownTickers.has(ticker.toUpperCase())) return null;
      let outcome: AdoptOutcome = "kept";
      mutate((items) => {
        const result = adoptQuestionIn(items, ticker, question, now());
        outcome = result.outcome;
        return result.items;
      });
      setHandoff({ ticker: ticker.toUpperCase(), field: "check", outcome, focused: false });
      return outcome;
    },
    markHandoffFocused() {
      const { handoff } = current();
      if (handoff && !handoff.focused) setHandoff({ ...handoff, focused: true });
    },
    endShortlistVisit() {
      const { handoff } = current();
      if (handoff?.focused) setHandoff(null);
    },
    refresh,
    dismissIssue() {
      const prev = current();
      if (prev.issue === null) return;
      if (prev.issue === "storage-unavailable") storageNoticeDismissed = true;
      emit({ ...prev, issue: null });
    },
  };
}

function sameItems(a: readonly ShortlistItem[], b: readonly ShortlistItem[]): boolean {
  return (
    a === b ||
    (a.length === b.length &&
      a.every((x, i) => x.ticker === b[i].ticker && x.savedAt === b[i].savedAt && x.why === b[i].why && x.check === b[i].check))
  );
}
