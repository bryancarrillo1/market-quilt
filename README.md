# Stock research for fund investors

A local-first web app that helps people who own ETFs or mutual funds research their first individual stock. It has three screens: **Explore** (six companies in three categories), a **Company brief** (sourced, dated), and a **Shortlist** (notes saved in your browser).

The product brief is in [`stock-research-mvp.md`](stock-research-mvp.md).

## Run it

Requires Node 20.9 or later (developed on Node 24).

```bash
npm install
npm run dev          # http://localhost:3000
```

It doesn't need a backend, API key or account.

## Checks

```bash
npm run lint
npm run typecheck
npm test             # unit tests (Vitest)
npm run test:e2e     # production build + Playwright main-flow test
npm run verify       # all of the above, in order
```

The first `test:e2e` run on a new machine may need `npx playwright install chromium`.

## Editorial data

All company content lives in `src/data/companies.ts`, typed by `src/data/types.ts`. It is an **editorial snapshot**: nothing updates automatically.

To add or update a brief:
1. Use primary sources only: the company's investor-relations releases and SEC filings.
2. For each field, set `status: "verified"` and include the source `title`, `publisher`, `url` and `publishedDate` (YYYY-MM-DD). Add a `location` where you can, such as "Item 1A. Risk Factors".
3. Name the metric exactly as the source does (`metric.name`). Give its `units` and `period`.
4. If something can't be verified, leave the field as `{ status: "unavailable", reason: "…" }`. The brief shows a clear "Not yet verified" state.
5. Set `lastReviewed` to the date you checked the sources.
6. Log every claim in [`docs/source-verification.md`](docs/source-verification.md), with the supporting excerpt.
7. Run `npm test`. The data test rejects missing units, periods, sources, non-https URLs and future dates.

A company card shows "Brief in progress" until every brief field is verified and `lastReviewed` is set.

## Where the shortlist is stored

The shortlist lives only in your browser's `localStorage`, under the key `stock-research:shortlist:v1`:

```json
{ "version": 1, "items": [{ "ticker": "COST", "savedAt": "2026-11-29T…Z", "why": "…", "check": "…" }] }
```

Every change is written as you make it. To clear the shortlist, remove that key in your browser's dev tools (Application → Local Storage), or clear the site's data.

If the stored data is unreadable, the app resets it and shows a notice. If the browser blocks storage, the shortlist is kept in memory for the tab and a notice explains that it won't survive a reload.

## Content gaps

Release rule: the final release shows only completed, verified briefs. During development, unfinished briefs stay visible and are labelled "Brief in progress".

- **COST:** complete and verified (see `docs/source-verification.md`).
- **AAPL, MSFT, WMT, MA, V:** briefs in progress. All fields show "Not yet verified."
