"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { NOTE_MAX_LENGTH, type NoteField, type ShortlistItem } from "@/lib/shortlist";
import { useShortlist, useShortlistStore } from "@/lib/useShortlist";
import { CompanyLogo } from "./CompanyLogo";

/** Past-tense labels: these describe notes people already wrote; the app no longer prompts for new ones. */
const NOTE_LABELS: Record<NoteField, string> = {
  why: "Why I was interested",
  check: "What I wanted to check",
};

/** Published companies the Shortlist can show, passed from the server (names only, no briefs). */
export interface ShortlistCompany {
  ticker: string;
  name: string;
}

export function ShortlistClient({ companies }: { companies: ShortlistCompany[] }) {
  const shortlistStore = useShortlistStore();
  const names = new Map(companies.map((c) => [c.ticker, c.name]));
  const { ready, items } = useShortlist();
  const headingRef = useRef<HTMLHeadingElement>(null);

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
        <p>Companies you&rsquo;ve saved, kept in this browser. Open a brief again whenever you like.</p>
      </div>

      {!ready ? (
        <p className="loading">Loading your shortlist…</p>
      ) : items.length === 0 ? (
        <div className="empty" data-testid="shortlist-empty">
          <h2>Your shortlist is empty</h2>
          <p>Saving a company is optional. If you save one from its brief, it shows up here.</p>
          <p>
            <Link className="button" href="/">
              Browse companies on Explore
            </Link>
          </p>
        </div>
      ) : (
        <ul className="shortlist" aria-label="Saved companies">
          {items.map((item) => (
            <ShortlistEntry key={item.ticker} item={item} name={names.get(item.ticker)} onRemove={remove} />
          ))}
        </ul>
      )}
    </>
  );
}

function ShortlistEntry({
  item,
  name,
  onRemove,
}: {
  item: ShortlistItem;
  name: string | undefined;
  onRemove: (ticker: string) => void;
}) {
  // Which note is open for editing. A note cleared while editing stays open until Done.
  const [editing, setEditing] = useState<NoteField | null>(null);
  // The store only shows published tickers, so a name is always known; this guards a mismatch.
  if (!name) return null;
  const notes = (Object.keys(NOTE_LABELS) as NoteField[]).filter(
    (field) => item[field].trim() !== "" || editing === field,
  );

  return (
    <li className="shortlist__item" data-testid="shortlist-item" data-ticker={item.ticker}>
      <div className="shortlist__header">
        <h2 className="shortlist__name">
          <CompanyLogo ticker={item.ticker} name={name} size="sm" />
          <span>
            {name} <span className="ticker">{item.ticker}</span>
          </span>
        </h2>
        <Link href={`/company/${item.ticker}`}>
          Open the brief<span className="visually-hidden"> for {name}</span>
        </Link>
      </div>

      {notes.map((field) => (
        <SavedNote
          key={field}
          item={item}
          field={field}
          companyName={name}
          editing={editing === field}
          onEdit={() => setEditing(field)}
          onDone={() => setEditing(null)}
        />
      ))}

      <div className="shortlist__actions">
        <button type="button" className="button button--quiet button--danger" onClick={() => onRemove(item.ticker)}>
          Remove<span className="visually-hidden"> {name} from shortlist</span>
        </button>
      </div>
    </li>
  );
}

/**
 * An existing note, shown as text with an Edit button. Editing writes through
 * the store (read-modify-write, so other tabs' changes are never lost).
 * Clearing a note and pressing Done removes it from view; the entry stays saved.
 */
function SavedNote({
  item,
  field,
  companyName,
  editing,
  onEdit,
  onDone,
}: {
  item: ShortlistItem;
  field: NoteField;
  companyName: string;
  editing: boolean;
  onEdit: () => void;
  onDone: () => void;
}) {
  const shortlistStore = useShortlistStore();
  const textareaId = useId();
  const label = NOTE_LABELS[field];

  return (
    <div className="saved-note field" data-testid={`note-${field}`}>
      {editing ? (
        <>
          <label htmlFor={textareaId} className="saved-note__label">
            {label}
          </label>
          <textarea
            id={textareaId}
            value={item[field]}
            maxLength={NOTE_MAX_LENGTH}
            rows={3}
            autoFocus
            onChange={(e) => shortlistStore.setNote(item.ticker, field, e.target.value)}
          />
          <button type="button" className="button button--quiet" onClick={onDone}>
            Done<span className="visually-hidden"> editing note for {companyName}</span>
          </button>
        </>
      ) : (
        <>
          <p className="saved-note__label">{label}</p>
          <p className="saved-note__text">{item[field]}</p>
          <button type="button" className="button button--quiet" onClick={onEdit}>
            Edit<span className="visually-hidden"> note for {companyName}: {label.toLowerCase()}</span>
          </button>
        </>
      )}
    </div>
  );
}
