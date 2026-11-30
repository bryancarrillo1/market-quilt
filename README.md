# Stock research for fund investors

A local-first discovery and research companion for people who mainly own ETFs or mutual funds and want to explore individual stocks. It works alongside a brokerage; it doesn't replace one. It has three screens: **Explore** (six companies in three categories), a **Company brief** (sourced and dated), and a **Shortlist** (notes saved in your browser). Buying, waiting and passing are all valid outcomes.

The product brief is in [`stock-research-mvp.md`](stock-research-mvp.md). The script for the five-minute usability test is in [`docs/usability-test.md`](docs/usability-test.md).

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

Each company's brief lives in its own module in `src/data/companies/` (for example `cost.ts` or `aapl.ts`), typed by `src/data/types.ts`. `src/data/companies/index.ts` lists the companies and categories. The collection is an **editorial snapshot**: nothing updates automatically.

To add or update a brief:
1. Use primary sources only: the company's investor-relations releases and SEC filings. An earnings release can be cited by its EDGAR Exhibit 99.1 copy. Record each company's SEC `cik` (10 digits, zero-padded).
2. For each field, set `status: "verified"` and include the source `title`, `publisher`, `url` and `publishedDate` (YYYY-MM-DD). Add a `location` where you can, such as "Item 1A. Risk Factors".
3. Pick the metric that best explains the business, even if another company uses a similar one. Name it exactly as the source does (`metric.name`), and give its `units`, `period` and a plain-language `howToRead`. Use `contextLabel` to title the optional `context` line.
4. Make the research question one a reader can answer from public filings or releases, and say in `howToStart` where the data is.
5. If something can't be verified, leave the field as `{ status: "unavailable", reason: "…" }`. The brief shows a clear "Not yet verified" state.
6. Set `lastReviewed` to the date you checked the sources. It's separate from each source's `publishedDate`, and it must be on or after every one of them.
7. Log every claim in [`docs/source-verification.md`](docs/source-verification.md) under a `## TICKER: Name` heading, with the supporting excerpt and every cited URL.
8. Run `npm test`. The data test rejects:
   - missing units, periods or sources;
   - non-https URLs and future dates;
   - a `lastReviewed` older than a cited source;
   - a ready brief that's missing from the verification log;
   - recommendation language such as "price target" or "undervalued".

A company card shows "Brief in progress" until every brief field is verified and `lastReviewed` is set.

## Where the shortlist is stored

The shortlist lives only in your browser's `localStorage`, under the key `stock-research:shortlist:v1`:

```json
{ "version": 1, "items": [{ "ticker": "COST", "savedAt": "2026-11-29T…Z", "why": "…", "check": "…" }] }
```

Every change is written as you make it. To clear the shortlist, remove that key in your browser's dev tools (Application → Local Storage), or clear the site's data.

Several tabs can be open at once. Every change re-reads the stored shortlist first and applies only that change, so editing a note in one tab never erases what another tab saved. Open tabs also update when another tab changes the shortlist.

Saved entries are never deleted because a company is missing from the current catalog. They stay in storage, hidden, and reappear if the company comes back.

If the stored data is unreadable, the app resets it and shows a notice. If the browser blocks storage, the shortlist is kept in memory for the tab and a notice explains that it won't survive a reload.

## Content gaps

Release rule: a release shows only completed, verified briefs. During development, unfinished briefs stay visible and are labelled "Brief in progress".

All six briefs are complete and verified (`isBriefReady`), with every claim logged in `docs/source-verification.md`:

| Ticker | Last reviewed | Latest sources |
|---|---|---|
| AAPL | 2026-11-30 | FY2026 10-K (filed 2026-11-03); Q4 FY2026 release (2026-11-02) |
| MSFT | 2026-11-30 | Q1 FY2027 10-Q and release (2026-10-28) |
| COST | 2026-11-29 | FY2026 10-K (filed 2026-10-07); October sales release (2026-11-04); Q4 FY2026 release (2026-09-24) |
| WMT | 2026-11-30 | FY2026 10-K (filed 2026-03-13); Q3 FY2027 release (2026-11-19); Q3 10-Q (filed 2026-11-30) |
| MA | 2026-11-30 | 2025 10-K (filed 2026-02-11); Q3 2026 release and 10-Q (2026-10-29) |
| V | 2026-11-30 | FY2026 10-K (filed 2026-11-05); Q4 FY2026 release (2026-10-27) |

The briefs are a snapshot. Each company's next quarterly report will replace its "What changed" update and, for most companies, its metric.
