# Stock discovery for self-directed investors

## Product goal

Help someone who arrives without a ticker in mind find a business that interests them, understand why it belongs in a theme or sector, and decide whether to look into it further. Buying, waiting and passing are all valid outcomes.

**Audience.** Self-directed retail investors who want to discover and understand individual companies. This includes beginners who mostly own ETFs or mutual funds, and people who already invest in individual stocks.

**Positioning.** A standalone discovery app for retail investors. It works alongside whatever brokerage someone already uses and doesn't replace it. We don't execute trades, predict prices, or tell people what to buy. Brokerage integrations remain a possible future option (see [Exploratory work](#exploratory-work-outside-the-current-mvp)), not the current customer.

**Differentiation: discovery first.** Cross-sector themes and company comparisons surface connections people might not think to search for, such as why a warehouse club and a surgical-robot maker both earn repeat revenue. Company briefs stay concise, neutral and sourced. People decide for themselves how and where to research further. The product is the discovery experience, not the amount of financial data shown.

**Tone.** Approachable without being a tutorial. Introduce meaningful investing concepts where they come up naturally (a metric, a risk, a valuation question) and let people investigate further on their own. Analytical, neutral, concise, and specific to each company.

**First-session outcome.** Within a few minutes, someone with no ticker in mind can find a company that interests them, say why it belongs in its theme or sector and how it makes money, and decide whether it's worth a closer look. Saving it to the Shortlist is optional. A well-reasoned pass is a successful outcome.

**Build hypothesis.** Familiar businesses, businesses people use without noticing, and unexpected connections between companies in different sectors give people a way in. A short, sourced brief helps them decide whether a company deserves more of their time.

**Business model.** Open. Retail monetization is undecided. The mock brokerage and potential brokerage integrations stay as future options.

## Scope at a glance

| | What it covers |
|---|---|
| **Core MVP (exists)** | Standalone Explore, theme and sector browsing, company search, sourced briefs and an optional Shortlist, for nine hand-verified companies. The publishing gate and the claim-by-claim verification log. |
| **Next milestone** | Revise the standalone Explore experience with Impeccable, prioritizing the flow from opening Explore to finding an interesting company, on the current nine companies. Then expand in batches toward 100+ verified companies while testing the filing-refresh workflow. See [Next milestone](#next-milestone). |
| **Longer-term bets** | Company comparisons, activity-based discovery, S&P 500 coverage with periodic refreshes, valuation and price context, a retail business model, brokerage integrations. See [Longer-term bets](#longer-term-bets). |
| **Outside the MVP** | Research checklists, progress tracking and save-a-question prompts. Partner outreach and integration work. Accounts, quotes, order flows and personalization. |

## What exists: the standalone app (nine companies)

The app is a responsive, local-first web app with three screens and a curated universe of nine U.S. stocks in six sectors: Apple and Microsoft (**Technology**), Costco and Walmart (**Consumer staples**), Mastercard and Visa (**Financials**), McDonald's (**Consumer discretionary**), Intuitive Surgical (**Health care**) and ADP (**Industrials**). Sectors use the broad names fund fact sheets use; the assignments are our own. Two editorial themes connect companies across sectors: **Businesses behind other businesses** and **How companies earn repeat revenue**.

| Screen | User story | Requirements |
| --- | --- | --- |
| **Explore** | I have no ticker in mind and want to find a business worth a closer look. | Search, then a jump row (by idea, by sector, all companies), then **Explore by idea** first: each idea tile has a plain heading, one verified example, and chips naming the different ways its companies fit. Then sector buttons with counts, then every company by sector. Idea pages (`/themes/[theme]`) show "At a glance" (each way of fitting → its companies) and a card per company with a short fit label and one verified line; cards open briefs with `?idea=` so the brief links back. Sector pages list their companies A–Z. Uncovered sectors are listed as "Not covered yet". |
| **Company brief** | I want to understand this business quickly and decide for myself whether to dig deeper. | Opens with the company's sector, its one-line description, its review date and which themes it belongs to. "The short version" follows, with four panels: how it makes money, one number with its reporting period, the latest verified development, and one risk. Each panel has its source. Then the brief's open question, with a link to where to start. Deeper context follows: more on the business, the number explained, what changed, one risk, and the question the brief leaves open. "Keep browsing" ends the brief: how this company fits each theme and the other companies in it. A "Back to <idea>" link appears when the brief was opened from an idea page. Saving is a quiet, optional control. No prompts to save or to answer a question. |
| **Shortlist** | I want to keep track of companies I found interesting. | Saving is optional. Saved companies are listed with a link back to each brief; notes written in earlier versions stay readable and editable, but the app no longer prompts for new notes. Storage format, cross-tab safety and hidden entries for unpublished companies are unchanged. |

### Company brief content

- **How it makes money.** Two or three plain-language sentences. Define unfamiliar terms where they appear.
- **A number to understand.** Choose the metric that best explains this particular business, even if another company in the collection uses a similar one. (Comparable metrics will support comparisons later.) Lead with a plain sentence that states the value, then explain in neutral terms what the number does and doesn’t tell you. Keep the exact measure as the source labels it, units, reporting period, source, and a sentence on why it matters available below.
- **What changed.** Summarize one recent, material, sourced development, such as an earnings result or company event, in your own words. Show its publication date, what happened, and why a reader might investigate further.
- **One risk and one next question.** Tie the risk to a filing or other primary disclosure. Give a company-specific question that the user can realistically answer from public sources, and name the filing or release that discloses what they need. Avoid questions that depend on information the company doesn’t disclose. Optionally add one short question that introduces a real investing or valuation concept, such as “How does Costco’s price-to-earnings ratio compare with its own historical range, and what might explain the difference?”, and let interested readers look up the concept on their own.
- **Sources and freshness.** Show the original source next to each claim, with the document’s publication or filing date. Separately, show the date the brief was last reviewed against its sources. Label the collection as an editorial snapshot. If a figure or event cannot be verified, render an unavailable state for that field and document the gap.
- **Neutrality.** No buy or sell recommendations, price targets, or unsupported conclusions.

## Implementation guidance

1. Follow the repo’s existing conventions: Next.js, React, TypeScript. Editorial data lives in version-controlled typed files, one per company, and the shortlist and notes use `localStorage`. The app runs locally without a backend, API key, or account setup.
2. Use company investor-relations releases and SEC filings for content. Record the source title, URL, publication date, and location with each metric, event, or risk, and log every factual claim in `docs/source-verification.md`.
3. Keep the interface readable on mobile and desktop. Give search and filter controls accessible names, expose keyboard focus, and make navigation between screens clear. Prioritize the research question and source links on each company page.
4. Run the repo’s lint, type-check, unit, and end-to-end checks (`npm run verify`).

## Acceptance criteria

- Explore loads every published entry. Search is global (all published companies, from any Explore page), case-insensitive, and ranks exact ticker matches first. A zero-results state says how many companies are covered and offers a clear reset. Sector and idea pages list only published companies, and every sector shows how many companies it covers.
- Each supported ticker opens the right brief directly by URL. An unsupported ticker shows a clear way back to Explore.
- Every displayed metric has its exact source label, units, a reporting period, a plain-language interpretation, and a source. Every event has a publication date and a source. The last-reviewed date is visible on each brief.
- Saving the same ticker twice produces one entry. Users can edit its note, reload the page, and see the saved note. Removing a company removes it from the shortlist. Users can navigate back to a saved company’s brief.
- Shortlist storage failures or invalid stored data leave the app usable. The main flow is usable by keyboard and at a narrow mobile viewport.
- **Release rule:** a production build shows only completed, verified briefs, on Explore, sector and idea pages, the Shortlist and direct company URLs. During development, unfinished briefs may appear labelled “Brief in progress.” Brief text never ships to the browser for Explore.
- Every theme membership supports the theme's published inclusion rule with a company-specific reason and a primary source.

## Owner review checklist

A quick pass on the real site after each milestone. It replaces the earlier formal usability test.

1. Run `npm run build && npm start` and open http://localhost:3000 in a private window, so the Shortlist starts empty.
2. Starting on Explore with no ticker in mind, can you find a company that interests you within a couple of minutes? Note where you paused.
3. On that company's brief, can you say how it makes money, why it belongs in its theme or sector, and one risk?
4. Do the themes surface a connection you wouldn't have searched for?
5. Is it clear whether this company is worth a closer look, and where you'd go next?
6. Repeat steps 2–5 in a phone-sized window (about 375px wide).
7. Write down what to change before the next batch.

## Next milestone

1. **Revise the standalone Explore experience with Impeccable.** Prioritize the flow from opening Explore to finding an interesting company. Keep the current nine companies for this UI pass. Review it with the checklist above.
2. **Expand in batches toward 100+ verified companies.** Use each batch to test how well the filing-refresh workflow handles different kinds of businesses. Open choices for the first batch:
   - Whether to fill the three single-company sectors first (Consumer discretionary, Health care, Industrials). Candidates: Booking Holdings, UnitedHealth, Union Pacific; Coca-Cola for Consumer staples.
   - Whether the two themes read as clearly different, and whether to add a third ("A small cut of other people's sales": Visa, Mastercard, Apple, McDonald's).
   - Whether the cards give enough reason to open a brief.
   - Themes stay editorial guidelines, not fixed rules. Explore scales by keeping sector and idea pages server-rendered and sending only small card summaries to the browser.

## Longer-term bets

- **Comparisons.** Side-by-side comparison of two companies, building on themes that already group comparable businesses.
- **Dynamic discovery.** Let people discover companies through recent business activity as well as evergreen themes: earnings, material developments, guidance changes, and news. A “last reviewed” date is a freshness indicator, not a substitute.
- **Coverage and freshness.** S&P 500 coverage with periodic refreshes. Keep evergreen research, periodically updated financial metrics, and frequently updated company activity separate, each with its own sources and freshness.
- **Context, not recommendations.** Historical valuation context, price and performance data, and featured companies are deferred, not ruled out. They may be useful when presented with clear context and without recommendations.
- **Business model.** Retail monetization is open. Brokerage integrations are one option; see below.
- **Out of scope for now:** social media sentiment, trading execution, price predictions, and personalized stock recommendations. Before publishing or introducing anything like personalized picks, review data display and redistribution rights and the relevant investment-advice or brokerage rules.

## Exploratory work (outside the current MVP)

Built while testing a brokerage-first hypothesis. It stays in the repo as exploratory work and a possible future direction. Partner outreach and integration work are outside the current MVP. Notes and open questions are in [`docs/brokerage-pilot.md`](docs/brokerage-pilot.md).

- **Mock brokerage (`/demo/brokerage`).** A made-up "Demo Brokerage" shell, labelled as a mock on every page, around a discovery module built from the existing catalog and publishing gate. Pages: Discover (the featured idea, a Costco/Intuitive pair with each company's sourced reason and what they share, every member with how it fits, other ideas), idea pages, company research (the short version, how it fits, "Open the cited context" with the number explained, why the update matters, one risk and full sources), a mock stock-detail page (no prices, a disabled Trade button, a session-only watchlist) and a watchlist. Browsing stays open-ended. No checklists, completion tracking or question prompts. A small panel counts the events a partner could measure, for the current tab only.
- **Filing refresh prototype (Intuitive Surgical).** This one also feeds the next milestone: coverage expansion will test the same workflow on other businesses. `npm run refresh:replay` replays a real update: the brief's key metric and recent development as approved after the Q2 2026 release, then the Q3 2026 release (8-K, accession 0001035267-26-000067). Evidence extraction is code only; drafting is a separate, deterministic template that cites evidence IDs or returns "insufficient evidence"; excerpts are resolved from evidence records in code. Verification checks the excerpt, section, period, units, accounting basis, every calculation and that each number traces to its citations. A real Q2 excerpt labelled as Q3 fails. Candidates stay in `candidates/ISRG/`, outside the catalog, until a person approves the exact revision. Details in [`docs/filing-refresh.md`](docs/filing-refresh.md).
