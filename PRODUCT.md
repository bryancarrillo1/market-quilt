# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Self-directed retail investors who want to discover and understand individual companies. This includes beginners who mostly own ETFs or mutual funds and people who already invest in individual stocks. They often arrive with no particular ticker in mind and browse on a phone or a computer. Their job is to find a business that interests them and understand it well enough to decide whether it deserves more of their time.

## Product Purpose

A standalone discovery app. Someone who arrives without a ticker in mind finds a business that interests them, understands why it belongs in a theme or sector, and decides whether to look into it further. They browse editorial themes and sectors or search, then read a short sourced brief. Success in a first session (a few minutes): the person found a company that interests them, can say why it belongs in its theme or sector and how it makes money, and has decided whether it's worth a closer look. Buying, waiting and passing are all valid outcomes; a well-reasoned pass counts as success. Saving a company to the shortlist is optional.

## Positioning

Discovery leads. Cross-sector themes and company comparisons surface connections people might not think to search for. Company briefs stay concise, neutral and sourced, and people decide for themselves how and where to research further. The differentiator is the discovery experience, not the volume of financial data. Every claim is tied to a primary source (company investor-relations releases and SEC filings), and the product never executes trades, predicts prices or tells people what to buy. It works alongside whatever brokerage someone uses and does not replace it. Brokerage integrations are a possible future option, not the current customer; the retail business model is undecided.

## Operating Context

- Three screens: Explore (search, ideas, sectors, all companies), Company brief (`/company/[ticker]`), Shortlist. Idea pages live at `/themes/[theme]`, sector pages at `/sectors/[sector]`.
- A curated universe of U.S. stocks (currently nine across six sectors), aiming toward S&P 500 coverage over time.
- Editorial data lives in typed, version-controlled files, one per company; claims are logged in `docs/source-verification.md`.
- The shortlist and notes are stored in the browser (`localStorage`); no backend or accounts.
- Company logos come from Logo.dev by ticker, using one optional publishable key (`NEXT_PUBLIC_LOGO_DEV_TOKEN`, set at build time). Visitors' browsers load the images from Logo.dev directly. Without the key, each company shows its initial.
- Exploratory work outside the MVP: a mock brokerage at `/demo/brokerage` and a filing-refresh prototype for Intuitive Surgical. Neither is the primary product surface.

## Capabilities and Constraints

- Every displayed claim shows its original source with a publication or filing date. Each brief shows its last-reviewed date, and the collection is labelled an editorial snapshot. Unverifiable fields render an explicit unavailable state.
- Metrics show the exact source label, units, reporting period and a plain-language interpretation.
- Production shows only completed, verified briefs; unfinished briefs may appear in development labelled "Brief in progress."
- Search is global, case-insensitive, and ranks exact ticker matches first; zero results say how many companies are covered and offer a reset.
- Neutrality: no buy or sell recommendations, price targets or unsupported conclusions.
- Deferred, not ruled out: side-by-side comparisons, activity-based discovery (earnings, news), price and performance data, historical valuation context, featured companies, brokerage integrations.
- Outside the MVP: research checklists, progress tracking and save-a-question prompts; partner outreach and integration work.
- Out of scope for now: social sentiment, trade execution, price predictions, personalized picks.

## Brand Commitments

- Working name: "Stock research for fund investors" (the current site title; it predates the broader retail audience and is not yet settled).
- Voice: approachable without being a tutorial; analytical, neutral, concise and specific to each company. Introduce investing concepts where they come up naturally and let readers look further on their own.

## Evidence on Hand

- Nine verified company briefs (AAPL, MSFT, COST, WMT, MA, V, MCD, ISRG, ADP) in `src/data/companies/`, with sources logged in `docs/source-verification.md`.
- No logo, testimonials, user counts or press exist; do not invent them.

## Product Principles

1. Sources beside claims: trust comes from showing where each fact came from and when.
2. Help people decide for themselves; never steer them toward a trade.
3. Discovery first: familiar businesses are the way in, and cross-sector themes show connections people wouldn't think to search for.
4. Short and specific beats comprehensive: one number, one development, one risk, one open question.
5. Passing on a company is a good outcome, so the interface never pressures saving or acting.

## Accessibility & Inclusion

Usable by keyboard with visible focus, and at a narrow mobile viewport. Search and filter controls have accessible names, and navigation between screens is clear.
