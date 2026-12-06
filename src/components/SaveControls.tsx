"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useShortlist, useShortlistStore } from "@/lib/useShortlist";

/**
 * "Save to shortlist" is idempotent: once saved, the same button reads
 * "On your shortlist" and pressing it again changes nothing. Removing is a
 * separate, explicit action.
 */
export function SaveControls({ ticker, name }: { ticker: string; name: string }) {
  const shortlistStore = useShortlistStore();
  const { ready, items } = useShortlist();
  const saved = items.some((item) => item.ticker === ticker);
  const saveRef = useRef<HTMLButtonElement>(null);
  const [announcement, setAnnouncement] = useState("");

  function save() {
    shortlistStore.save(ticker);
    setAnnouncement(`${name} is on your shortlist.`);
  }

  function remove() {
    shortlistStore.remove(ticker);
    setAnnouncement(`${name} was removed from your shortlist.`);
    // The Remove button disappears, so keep focus on the save button.
    saveRef.current?.focus();
  }

  return (
    <div className="save-controls">
      <button
        ref={saveRef}
        type="button"
        className={saved ? "button button--saved" : "button button--quiet"}
        onClick={save}
        disabled={!ready}
        aria-describedby={saved ? `saved-help-${ticker}` : undefined}
      >
        {saved ? (
          <>
            <span aria-hidden="true">✓ </span>On your shortlist
          </>
        ) : (
          "Save to shortlist"
        )}
      </button>
      {saved && (
        <>
          <Link href="/shortlist" className="button button--quiet" id={`saved-help-${ticker}`}>
            View shortlist
          </Link>
          <button type="button" className="button button--quiet button--danger" onClick={remove}>
            Remove<span className="visually-hidden"> {name} from shortlist</span>
          </button>
        </>
      )}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
