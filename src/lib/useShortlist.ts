"use client";

import { useSyncExternalStore } from "react";
import { supportedTickers } from "@/data/companies";
import { STORAGE_KEY, createShortlistStore, type ShortlistSnapshot } from "./shortlist";

/** One store per tab, shared by the header count, the brief and the Shortlist page. */
export const shortlistStore = createShortlistStore({
  getStorage: () => window.localStorage,
  knownTickers: supportedTickers,
  // Another tab wrote the shortlist: re-read it so this tab shows (and builds on) the latest notes.
  watchExternalChanges: (onChange) => {
    const handler = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) onChange();
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  },
});

export function useShortlist(): ShortlistSnapshot {
  return useSyncExternalStore(
    shortlistStore.subscribe,
    shortlistStore.getSnapshot,
    shortlistStore.getServerSnapshot,
  );
}
