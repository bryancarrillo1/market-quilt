"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { STORAGE_KEY, createShortlistStore, type ShortlistSnapshot, type ShortlistStore } from "./shortlist";

/*
 * One store per tab, shared by the header count, the brief and the Shortlist
 * page. The provider sits in the root layout, which passes in the published
 * tickers from the server, so no brief data is imported into the browser.
 */

const ShortlistContext = createContext<ShortlistStore | null>(null);

function watchStorageEvents(onChange: () => void) {
  // Another tab wrote the shortlist: re-read it so this tab shows (and builds on) the latest notes.
  const handler = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

export function ShortlistProvider({ knownTickers, children }: { knownTickers: string[]; children: ReactNode }) {
  const [store] = useState(() =>
    createShortlistStore({
      getStorage: () => window.localStorage,
      knownTickers: new Set(knownTickers),
      watchExternalChanges: watchStorageEvents,
    }),
  );
  return <ShortlistContext.Provider value={store}>{children}</ShortlistContext.Provider>;
}

export function useShortlistStore(): ShortlistStore {
  const store = useContext(ShortlistContext);
  if (!store) throw new Error("useShortlistStore must be used inside <ShortlistProvider>");
  return store;
}

export function useShortlist(): ShortlistSnapshot {
  const store = useShortlistStore();
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
}
