"use client";

import { useShortlist, useShortlistStore } from "@/lib/useShortlist";

const MESSAGES = {
  "invalid-data":
    "Your saved shortlist couldn't be read, so it was reset. You can keep browsing and save companies again.",
  "storage-unavailable":
    "This browser isn't letting the app save your shortlist. You can keep using it, but saved companies and notes will be lost when you close or reload this tab.",
} as const;

export function StorageNotice() {
  const shortlistStore = useShortlistStore();
  const { issue } = useShortlist();
  if (!issue) return null;

  return (
    <div className="notice" role="status">
      <div className="notice__inner">
        <p>{MESSAGES[issue]}</p>
        <button type="button" className="button button--quiet" onClick={() => shortlistStore.dismissIssue()}>
          Dismiss
        </button>
      </div>
    </div>
  );
}
