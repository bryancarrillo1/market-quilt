"use client";

import { useId, useRef, useState } from "react";
import { categories, companies } from "@/data/companies";
import { filterCompanies, groupByCategory, type CategoryFilter } from "@/lib/filter";
import { CompanyCard } from "./CompanyCard";

export function ExploreClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const searchRef = useRef<HTMLInputElement>(null);
  const searchId = useId();

  const results = filterCompanies(companies, { query, category });
  const groups = groupByCategory(results, categories);
  const filtersActive = query.trim() !== "" || category !== "all";
  const categoryName = categories.find((c) => c.id === category)?.name;

  function reset() {
    setQuery("");
    setCategory("all");
    searchRef.current?.focus();
  }

  return (
    <>
      <section className="filters" aria-label="Find a company">
        <div className="filters__search">
          <label htmlFor={searchId}>Search by company name or ticker</label>
          <input
            ref={searchRef}
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Costco or COST"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <fieldset className="filters__categories">
          <legend>Category</legend>
          <div className="segmented">
            {[{ id: "all" as const, name: "All" }, ...categories].map((option) => (
              <label key={option.id} className="segmented__option">
                <input
                  type="radio"
                  name="category"
                  value={option.id}
                  checked={category === option.id}
                  onChange={() => setCategory(option.id)}
                />
                <span>{option.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="filters__count" role="status" aria-live="polite">
          {results.length === companies.length
            ? `Showing all ${companies.length} companies`
            : `Showing ${results.length} of ${companies.length} companies`}
        </p>
        {filtersActive && results.length > 0 && (
          <button type="button" className="button button--quiet" onClick={reset}>
            Clear search and filters
          </button>
        )}
      </section>

      {results.length === 0 ? (
        <div className="empty" data-testid="no-results">
          <h2>No companies match</h2>
          <p>
            Nothing matches{query.trim() ? <> &ldquo;{query.trim()}&rdquo;</> : null}
            {category !== "all" ? <> in {categoryName}</> : null}. This list has six companies, so try a
            different name or ticker, or browse them all.
          </p>
          <button type="button" className="button" onClick={reset}>
            Clear search and filters
          </button>
        </div>
      ) : (
        groups.map(({ category: group, companies: groupCompanies }) => (
          <section key={group.id} className="category" aria-labelledby={`category-${group.id}`}>
            <h2 id={`category-${group.id}`}>{group.name}</h2>
            <p className="category__description">{group.description}</p>
            <ul className="card-grid">
              {groupCompanies.map((company) => (
                <li key={company.ticker}>
                  <CompanyCard company={company} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </>
  );
}
