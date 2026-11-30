# Stock discovery and research for fund investors

## Product goal

Help independent investors who mainly own ETFs or mutual funds discover individual businesses they may not have considered, understand what drives those businesses, and form their own view on whether a stock deserves more of their time. Buying, waiting, and passing are all valid outcomes.

**Positioning.** This is a discovery and research companion that works alongside a brokerage such as Robinhood; it isn't a replacement for one. The differentiator is the discovery and research experience, not how much financial data we show. We don't execute trades, predict prices, or tell people what to buy.

**Tone.** Approachable without being a tutorial. Introduce meaningful investing concepts where they come up naturally (a metric, a risk, a valuation question) and let people investigate further on their own. Analytical, neutral, concise, and specific to each company.

**First-session outcome.** Within five minutes, someone who mainly invests through funds can discover a company, explain how it makes money, name one risk, and describe what they would research next. Saving a candidate with a next step is optional. A well-reasoned pass is a successful outcome.

**Build hypothesis.** Familiar businesses, and businesses people use without noticing, give fund investors a way in. A short, sourced company brief and a concrete research question that can be answered from public sources help them decide whether a stock deserves more time.

## Current scope: six-company MVP

The app is a responsive, local-first web app with three screens and a curated universe of six U.S. stocks: Apple and Microsoft (**Technology**), Costco and Walmart (**Retail**), and Visa and Mastercard (**Payments**). Companies are listed alphabetically within categories.

| Screen | User story | Requirements |
| --- | --- | --- |
| **Explore** | I own funds and want a few companies to start researching. | Show every published company on first load. Let users filter by category and search by company name or ticker. Each card has the company name, ticker, category, a one-sentence business description, and a link to the brief. A clear control resets filters when there are no results. |
| **Company brief** | I want to understand this business and decide if it deserves a closer look. | Explain how the company makes money. Explain one business-specific metric in context, with its exact source label, units, reporting period, and source. Show one dated recent development, one material risk, and one company-specific research question. Link readers to the supporting filing or release. Include a save control. |
| **Shortlist** | I want to remember why a company interested me and what I need to check before deciding. | Let users save and remove companies and edit a short note for each. Prompt for “Why am I interested?” and “What do I still need to check?” A “Use this question” action on the brief saves the company if needed, puts the brief’s research question into an empty “What do I still need to check?” note (never overwriting existing text), and jumps to that note once. Save changes locally and restore them after reload. Show an empty state that links to Explore. |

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

- Explore loads every published entry. Searching by ticker or company name is case-insensitive. A category filter works with search, and a zero-results state offers a clear reset.
- Each supported ticker opens the right brief directly by URL. An unsupported ticker shows a clear way back to Explore.
- Every displayed metric has its exact source label, units, a reporting period, a plain-language interpretation, and a source. Every event has a publication date and a source. The last-reviewed date is visible on each brief.
- Saving the same ticker twice produces one entry. Users can edit its note, reload the page, and see the saved note. Removing a company removes it from the shortlist. Users can navigate back to a saved company’s brief.
- Shortlist storage failures or invalid stored data leave the app usable. The main flow is usable by keyboard and at a narrow mobile viewport.
- **Release rule:** a release shows only completed, verified briefs. During development, unfinished briefs may appear labelled “Brief in progress.”

## Usability test

Give three people who mainly invest through funds this task: “Find a company you’d consider researching further. Tell me how it makes money, one risk, and what you’d research next.” Watch where they pause. The prototype passes if at least two complete the task unaided within five minutes. Run it on the six-company MVP to set a baseline before redesigning Explore, then repeat it after the redesign. The script is in `docs/usability-test.md`.

## Next: Explore as the flagship

The current Explore page groups companies by category. That works for six companies but turns into a directory as coverage grows. The next stage makes Explore a discovery experience for people who arrive without a ticker in mind.

- Discovery themes that don’t require knowledge of financial ratios, such as businesses behind other businesses, or businesses paid on repeat. Themes are editorial guidelines rather than fixed rules. A company can belong to several themes, and each membership explains, with a source, why the company belongs.
- Conventional sector browsing and ticker or name search stay.
- Concise cards: company name, ticker, business description, why it fits the theme, and its research question. The card shouldn’t duplicate the brief.
- No implication that a featured or listed company is a better investment. Production shows only completed, verified briefs.
- It scales from six companies to the full S&P 500.

## Later

- **Dynamic discovery.** Let people discover companies through recent business activity as well as evergreen themes: earnings, material developments, guidance changes, and news. A “last reviewed” date is a freshness indicator, not a substitute.
- **Coverage and freshness.** The aim is S&P 500 coverage with periodic refreshes. Keep evergreen research, periodically updated financial metrics, and frequently updated company activity separate, each with its own sources and freshness.
- **Comparisons.** Side-by-side comparison of two companies.
- **Context, not recommendations.** Historical valuation context, price and performance data, and featured companies are deferred, not ruled out. They may be useful when presented with clear context and without recommendations.
- **Out of scope for now:** social media sentiment, trading execution, price predictions, and personalized stock recommendations. Before publishing or introducing anything like personalized picks, review data display and redistribution rights and the relevant investment-advice or brokerage rules.
