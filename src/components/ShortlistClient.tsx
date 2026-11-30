"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { getCompany } from "@/data/companies";
import { NOTE_MAX_LENGTH, type Handoff, type NoteField, type ShortlistItem } from "@/lib/shortlist";
import { shortlistStore, useShortlist } from "@/lib/useShortlist";

const PROMPTS: Record<NoteField, { label: string; hint: string }> = {
  why: {
    label: "Why am I interested?",
    hint: "In your own words: what does the business do that caught your attention?",
  },
  check: {
    label: "What do I still need to check?",
    hint: "The question you'd need answered before deciding to buy, wait, or pass.",
  },
};

export function ShortlistClient() {
  // The "Use this question" handoff lives in the store, not in component state:
  // Next keeps this page mounted (hidden) after navigating away, so local state
  // would survive into the next visit. SiteHeader ends the visit on navigation.
  const { ready, items, handoff } = useShortlist();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // One-time jump: focus the note once, then mark it so it never jumps again.
  useEffect(() => {
    if (!ready || !handoff || handoff.focused) return;
    const note = document.getElementById(`note-${handoff.ticker}-${handoff.field}`);
    if (note instanceof HTMLTextAreaElement) {
      note.focus();
      note.setSelectionRange(note.value.length, note.value.length);
      note.scrollIntoView({ block: "center" });
    }
    shortlistStore.markHandoffFocused();
  }, [ready, handoff]);

  function remove(ticker: string) {
    shortlistStore.remove(ticker);
    // The item (and its Remove button) is gone; put focus somewhere predictable.
    headingRef.current?.focus();
  }

  return (
    <>
      <div className="intro">
        <h1 ref={headingRef} tabIndex={-1}>
          Your shortlist
        </h1>
        <p>
          Keep track of why a company interested you and what you still need to find out. Notes are saved in
          this browser as you type.
        </p>
      </div>

      {!ready ? (
        <p className="loading">Loading your shortlist…</p>
      ) : items.length === 0 ? (
        <div className="empty" data-testid="shortlist-empty">
          <h2>Your shortlist is empty</h2>
          <p>Save a company from its brief and it will show up here with space for your notes.</p>
          <p>
            <Link className="button" href="/">
              Browse companies on Explore
            </Link>
          </p>
        </div>
      ) : (
        <ul className="shortlist" aria-label="Saved companies">
          {items.map((item) => (
            <ShortlistEntry
              key={item.ticker}
              item={item}
              onRemove={remove}
              arrival={handoff?.ticker === item.ticker ? handoff : null}
            />
          ))}
        </ul>
      )}
    </>
  );
}

const ARRIVAL_MESSAGES = {
  filled: (name: string) =>
    `Added the question from the ${name} brief. Rewrite it in your own words if you like.`,
  kept: () => "Your existing note was kept.",
} as const;

function ShortlistEntry({
  item,
  onRemove,
  arrival,
}: {
  item: ShortlistItem;
  onRemove: (ticker: string) => void;
  arrival: Handoff | null;
}) {
  const company = getCompany(item.ticker);
  if (!company) return null;
  const idBase = `note-${item.ticker}`;

  return (
    <li className="shortlist__item" data-testid="shortlist-item" data-ticker={item.ticker}>
      <div className="shortlist__header">
        <h2>
          {company.name} <span className="ticker">{company.ticker}</span>
        </h2>
        <Link href={`/company/${company.ticker}`}>
          Open the brief<span className="visually-hidden"> for {company.name}</span>
        </Link>
      </div>

      {(Object.keys(PROMPTS) as NoteField[]).map((field) => {
        const arrivedHere = arrival?.field === field;
        const statusId = `${idBase}-${field}-status`;
        return (
          <div className="field" key={field}>
            <label htmlFor={`${idBase}-${field}`}>{PROMPTS[field].label}</label>
            <p className="field__hint" id={`${idBase}-${field}-hint`}>
              {PROMPTS[field].hint}
            </p>
            {arrivedHere && (
              <p className="field__status" id={statusId} role="status" data-testid="handoff-status">
                <span aria-hidden="true">✓ </span>
                {ARRIVAL_MESSAGES[arrival.outcome](company.name)}
              </p>
            )}
            <textarea
              id={`${idBase}-${field}`}
              aria-describedby={
                arrivedHere ? `${statusId} ${idBase}-${field}-hint` : `${idBase}-${field}-hint`
              }
              value={item[field]}
              maxLength={NOTE_MAX_LENGTH}
              rows={3}
              onChange={(e) => shortlistStore.setNote(item.ticker, field, e.target.value)}
            />
          </div>
        );
      })}

      <div className="shortlist__actions">
        <button
          type="button"
          className="button button--quiet button--danger"
          onClick={() => onRemove(item.ticker)}
        >
          Remove<span className="visually-hidden"> {company.name} from shortlist</span>
        </button>
      </div>
    </li>
  );
}
