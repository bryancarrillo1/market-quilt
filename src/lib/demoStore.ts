/**
 * Mock brokerage state for the demo: a watchlist and a log of the events a
 * partner could measure in a pilot. Kept in sessionStorage so it resets with
 * the tab and never mixes with the real Shortlist (localStorage).
 */

export const DEMO_STORAGE_KEY = "stock-research:demo-brokerage:v1";

export type PilotEventName =
  /** A discovery module link opened a company's context. */
  | "discovery_company_open"
  /** Someone went from discovery content to the brokerage's stock-detail page. */
  | "discovery_to_stock_detail"
  /** Someone added a stock to the watchlist from a page they reached through discovery. */
  | "watchlist_add";

export interface PilotEvent {
  name: PilotEventName;
  ticker: string;
  /** The idea the visit came from, when known. */
  idea: string | null;
  at: string;
}

export interface DemoState {
  watchlist: string[];
  events: PilotEvent[];
}

const EMPTY: DemoState = { watchlist: [], events: [] };
const listeners = new Set<() => void>();
let cache: { raw: string | null; state: DemoState } = { raw: null, state: EMPTY };

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

function parse(raw: string | null): DemoState {
  if (!raw) return EMPTY;
  try {
    const value = JSON.parse(raw) as Partial<DemoState>;
    return {
      watchlist: Array.isArray(value.watchlist) ? value.watchlist.filter((t) => typeof t === "string") : [],
      events: Array.isArray(value.events) ? value.events : [],
    };
  } catch {
    return EMPTY;
  }
}

export function getDemoState(): DemoState {
  const raw = storage()?.getItem(DEMO_STORAGE_KEY) ?? null;
  if (raw !== cache.raw) cache = { raw, state: parse(raw) };
  return cache.state;
}

export const getServerDemoState = (): DemoState => EMPTY;

function write(next: DemoState) {
  try {
    storage()?.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: the demo still works, it just doesn't remember.
  }
  listeners.forEach((l) => l());
}

export function subscribeDemo(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function recordPilotEvent(name: PilotEventName, ticker: string, idea: string | null) {
  const state = getDemoState();
  write({ ...state, events: [...state.events, { name, ticker, idea, at: new Date().toISOString() }] });
}

export function toggleWatchlist(ticker: string, idea: string | null): boolean {
  const state = getDemoState();
  const on = state.watchlist.includes(ticker);
  const watchlist = on ? state.watchlist.filter((t) => t !== ticker) : [...state.watchlist, ticker];
  const events = on
    ? state.events
    : [...state.events, { name: "watchlist_add" as const, ticker, idea, at: new Date().toISOString() }];
  write({ watchlist, events });
  return !on;
}
