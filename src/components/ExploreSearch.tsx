"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import type { CompanySummary } from "@/data/types";
import { normaliseQuery, rankCompanies } from "@/lib/search";
import { CompanyCard } from "./CompanyCard";

/**
 * Global search on every Explore page. While the box has text, ranked results
 * from all covered companies replace the page body (`children`); clearing it
 * brings the page back. Renders two siblings, the search box and
 * `.search-body`, so a page can lay them out in its own grid. `aside` renders
 * under the search box and stays visible while searching.
 */
export function ExploreSearch({
  companies,
  returnLabel,
  aside,
  children,
}: {
  companies: CompanySummary[];
  /** Where clearing the search returns to, e.g. "Financials". */
  returnLabel: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const searching = normaliseQuery(query) !== "";
  const results = searching ? rankCompanies(companies, query) : [];
  const total = companies.length;

  function clear() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <>
      <div className="search-panel">
        <div className="search" role="search" aria-label="Search companies">
          <label htmlFor={inputId}>Search by company name or ticker</label>
          <input
            ref={inputRef}
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Costco or COST"
            autoComplete="off"
            spellCheck={false}
          />
          <p className="search__status" role="status" aria-live="polite">
            {searching
              ? results.length === 0
                ? ""
                : `${results.length} ${results.length === 1 ? "match" : "matches"} across all ${total} companies`
              : ""}
          </p>
        </div>
        {aside}
      </div>

      <div className="search-body">
        {!searching ? (
          children
        ) : results.length === 0 ? (
          <div className="empty" data-testid="no-results">
            <h2>No covered company matches &ldquo;{query.trim()}&rdquo;</h2>
            <p>
              We cover {total} companies so far. Try another name or ticker, or clear the search to browse by theme
              or sector.
            </p>
            <button type="button" className="button" onClick={clear}>
              Clear search
            </button>
          </div>
        ) : (
          <section className="search-results" aria-labelledby={`${inputId}-results`}>
            <div className="search-results__header">
              <h2 id={`${inputId}-results`}>Search results</h2>
              <button type="button" className="button button--quiet" onClick={clear}>
                Clear search<span className="visually-hidden"> and return to {returnLabel}</span>
              </button>
            </div>
            <ul className="card-grid" data-testid="search-results">
              {results.map((company) => (
                <li key={company.ticker}>
                  <CompanyCard company={company} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
