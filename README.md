# Stock research for fund investors

A standalone, local-first discovery app for self-directed retail investors, from beginners who mostly own ETFs or mutual funds to people who already buy individual stocks. Someone with no ticker in mind can find a business that interests them, see why it belongs in a theme or sector, and decide whether to look into it further. It works alongside whatever brokerage they use; it doesn't replace one. It has three screens: **Explore** (nine companies in six sectors, browsable by theme, by sector or by search), a **Company brief** (short, sourced and dated), and an optional **Shortlist** (saved in your browser). Buying, waiting and passing are all valid outcomes.

The product brief, including the scope, the next milestone and a short checklist for reviewing the site, is in [`stock-research-mvp.md`](stock-research-mvp.md).

## Run it

Requires Node 20.9 or later (developed on Node 24).

```bash
npm install
npm run dev          # http://localhost:3000
```

It doesn't need a backend or account. One key is optional: the Logo.dev key for company logos (below).

- **Standalone app:** http://localhost:3000
- **Mock brokerage demo (exploratory):** http://localhost:3000/demo/brokerage. A made-up brokerage shell around the same discovery content, kept as a possible future integration direction. It isn't part of the current MVP. See [`docs/brokerage-pilot.md`](docs/brokerage-pilot.md).

### Open the dev server on your phone (same Wi-Fi)

The dev server only trusts `localhost` by default. From any other address it answers its own scripts with **403**, so the page renders but never becomes interactive: "Save to shortlist" stays disabled and the Shortlist page stays on "Loading your shortlist…".

1. Find your computer's LAN address. On a Mac: `ipconfig getifaddr en0` (for example `10.2.26.44`).
2. Add it to `.env.local` as a bare IP or hostname, with no `http://` and no port:
   ```bash
   DEV_LAN_HOST=10.2.26.44
   ```
3. Restart `npm run dev`. `next.config.ts` adds the host to `allowedDevOrigins`, so `http://localhost:3000` and `http://10.2.26.44:3000` both work.
4. On the phone, open `http://<that address>:3000`. If your network gives the computer a new address, update `DEV_LAN_HOST` and restart.

This only affects `next dev`; production builds ignore it. The Shortlist is still saved in each browser's own `localStorage`, so the phone and the computer each keep their own shortlist.

### Company logos (optional)

Logos come from [Logo.dev](https://logo.dev), looked up by ticker and loaded straight from its image CDN by the browser. Without a key, every company shows the first letter of its name in the same square tile, and no logo requests are made. A logo that can't be found or fails to load falls back to the same initial.

- **Local:** copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_LOGO_DEV_TOKEN` to your **publishable** key (it starts with `pk_` and is safe in browser code; never use the `sk_` secret key here), then restart `npm run dev`. `.env.local` is git-ignored.
- **Production:** set `NEXT_PUBLIC_LOGO_DEV_TOKEN` in the hosting environment *before* the build runs. Next.js writes `NEXT_PUBLIC_` values into the built JavaScript, so adding, changing or removing the key takes a new build and deploy, not just a restart.
- **Credit:** whenever a key is set, the footer shows "Logos provided by Logo.dev". Logo.dev requires that link on its free (Community) plan for commercial sites; paid plans and personal projects don't need it. If you move to a paid plan, you can remove it in `src/app/layout.tsx`.
- **Tests:** `npm run test:e2e` builds with a placeholder key and Playwright answers every logo request itself, so the checks never depend on the live CDN.

### Filing refresh replay (Intuitive Surgical)

```bash
npm run refresh:replay      # offline replay of the Q3 2026 release; writes candidates/ISRG/*.diff.md
npm run refresh:approve -- candidates/ISRG/0001035267-26-000067.candidate.json --reviewer "Your name"
```

Runs from stored SEC files in `fixtures/sec/ISRG`, with no model or API key. Candidates stay outside the published catalog until a person approves the exact revision. Details in [`docs/filing-refresh.md`](docs/filing-refresh.md).

## Checks

```bash
npm run lint
npm run typecheck
npm test             # unit tests (Vitest)
npm run test:e2e     # production build + client-bundle check + Playwright
npm run verify       # all of the above, in order
```

The first `test:e2e` run on a new machine may need `npx playwright install chromium`.

## Editorial data

Each company's brief lives in its own module in `src/data/companies/` (for example `cost.ts` or `mcd.ts`), typed by `src/data/types.ts` and listed in `src/data/companies/index.ts`. Sectors are in `src/data/sectors.ts` (all eleven broad sectors, so Explore can say which aren't covered yet) and discovery ideas ("themes") in `src/data/themes.ts`. The collection is an **editorial snapshot**: nothing updates automatically.

To add or update a brief:
1. Use primary sources only: the company's investor-relations releases and SEC filings. An earnings release can be cited by its EDGAR Exhibit 99.1 copy. Record each company's SEC `cik` (10 digits, zero-padded). EDGAR's archive requires a User-Agent with a contact email.
2. For each field, set `status: "verified"` and include the source `title`, `publisher`, `url` and `publishedDate` (YYYY-MM-DD). Add a `location` where you can, such as "Item 1A. Risk Factors".
3. Pick the metric that best explains the business, even if another company uses a similar one. Name it exactly as the source does (`metric.name`), and give its `units`, `period` and a plain-language `howToRead`.
4. Make the research question one a reader can answer from public filings or releases, and say in `howToStart` where the data is.
5. Set `sector` and a plain `industry`. Optionally add a card `hook` ("What stands out" on home and sector cards) with its own source; leave it out if the one-liner already says why to open the brief.
6. Add `themes` memberships only when the filings support the theme's published `criterion`. Each membership has its own company-specific `reason`, a short `mechanism` label naming how it fits (e.g. "Membership fees"), and a `source`; a company can be in several themes for different reasons, or in none. Each theme's `example` must restate a logged fact about one of its members.
7. If something can't be verified, leave the field as `{ status: "unavailable", reason: "…" }`.
8. Set `lastReviewed` to the date you checked the sources (on or after every cited source).
9. Log every claim, hook and membership in [`docs/source-verification.md`](docs/source-verification.md) under a `## TICKER: Name` heading, with the supporting excerpt and every cited URL.
10. Run `npm test`. The data test rejects missing units, periods or sources; non-https URLs and future dates; a `lastReviewed` older than a cited source; a ready brief missing from the verification log; unknown themes; hooks that repeat the one-liner; and recommendation language such as "price target" or "undervalued".

### Publishing gate and the lightweight catalog

- `src/data/catalog.ts` decides what is published. Production builds show only ready briefs (every field verified and `lastReviewed` set) on Explore, sector and idea pages, direct `/company/TICKER` URLs and the Shortlist. `next dev` also shows drafts, labelled "Brief in progress". To preview drafts in a production build, set `SHOW_DRAFT_BRIEFS=1` when building.
- Briefs never ship to the browser. `src/data/companies/index.ts` and `catalog.ts` are `server-only`; client components get small `CompanySummary` objects (name, ticker, sector, one-liner, hook, theme mechanisms and reasons). `npm run test:e2e` fails if brief-only text appears in `.next/static`.
- Unlisted URLs (an unknown or draft ticker, an uncovered sector) show the not-found page marked `noindex`. Because of how Next streams these routes, the HTTP status stays 200.

## Where the shortlist is stored

The shortlist lives only in your browser's `localStorage`, under the key `stock-research:shortlist:v1`:

```json
{ "version": 1, "items": [{ "ticker": "COST", "savedAt": "2026-11-29T…Z", "why": "…", "check": "…" }] }
```

Saving is optional, and the app no longer prompts for notes ("Use this question" and the note prompts were removed in the discovery pass). Notes saved earlier stay readable on the Shortlist and can be edited. Every change is written as you make it. To clear the shortlist, remove that key in your browser's dev tools (Application → Local Storage), or clear the site's data.

Several tabs can be open at once. Every change re-reads the stored shortlist first and applies only that change, so editing a note in one tab never erases what another tab saved. Open tabs also update when another tab changes the shortlist.

Saved entries are never deleted because a company is missing from the published catalog (a draft in production, or a company removed). They stay in storage, hidden, and reappear when the company is published again. The store gets the published tickers from the server through `ShortlistProvider` in the root layout.

If the stored data is unreadable, the app resets it and shows a notice. If the browser blocks storage, the shortlist is kept in memory for the tab and a notice explains that it won't survive a reload.

## Content gaps

Release rule: a release shows only completed, verified briefs. During development, unfinished briefs stay visible and are labelled "Brief in progress".

All nine briefs are complete and verified (`isBriefReady`), with every claim, card hook and theme membership logged in `docs/source-verification.md`:

| Ticker | Sector | Last reviewed | Latest sources |
|---|---|---|---|
| AAPL | Technology | 2026-11-30 | FY2026 10-K (filed 2026-11-03); Q4 FY2026 release (2026-11-02) |
| MSFT | Technology | 2026-11-30 | Q1 FY2027 10-Q and release (2026-10-28) |
| COST | Consumer staples | 2026-11-29 | FY2026 10-K (filed 2026-10-07); October sales release (2026-11-04); Q4 FY2026 release (2026-09-24) |
| WMT | Consumer staples | 2026-11-30 | FY2026 10-K (filed 2026-03-13); Q3 FY2027 release (2026-11-19); Q3 10-Q (filed 2026-11-30) |
| MA | Financials | 2026-11-30 | 2025 10-K (filed 2026-02-11); Q3 2026 release and 10-Q (2026-10-29) |
| V | Financials | 2026-11-30 | FY2026 10-K (filed 2026-11-05); Q4 FY2026 release (2026-10-27) |
| MCD | Consumer discretionary | 2026-12-03 | 2025 10-K (filed 2026-02-24); Q3 2026 release (2026-11-04) |
| ISRG | Health care | 2026-12-03 | 2025 10-K (filed 2026-02-03); Q3 2026 release (2026-10-20) |
| ADP | Industrials | 2026-12-03 | FY2026 10-K (filed 2026-08-05); Q1 FY2027 10-Q (filed 2026-10-30) and release (2026-10-28) |

The briefs are a snapshot. Each company's next quarterly report will replace its "What changed" update and, for most companies, its metric.
