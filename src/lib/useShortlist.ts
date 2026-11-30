"use client";

import { useSyncExternalStore } from "react";
import { supportedTickers } from "@/data/companies";
import { createShortlistStore, type ShortlistSnapshot } from "./shortlist";

/** One store per tab, shared by the header count, the brief and the Shortlist page. */
export const shortlistStore = createShortlistStore({
  getStorage: () => window.localStorage,
  knownTickers: supportedTickers,
});

export function useShortlist(): ShortlistSnapshot {
  return useSyncExternalStore(
    shortlistStore.subscribe,
    shortlistStore.getSnapshot,
    shortlistStore.getServerSnapshot,
  );
}
