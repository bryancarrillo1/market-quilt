# Stock research for first-time stock pickers

## Product goal

Help self-directed investors who have only owned ETFs or mutual funds discover individual companies they understand, identify one or two stocks worth researching, and make a reasoned decision about whether to buy, wait, or pass.

**First-session outcome.** Within five minutes, a beginner can discover a company, explain how it makes money, name one risk or unanswered question, and save a candidate with a next step if it interests them. Treat a well-reasoned pass as a successful outcome.

**Build hypothesis.** Familiar businesses give beginners an entry point. A short, sourced company brief and a concrete research prompt help them decide whether a stock deserves more time.

## MVP scope

Build a responsive, local-first web app with three screens and a curated universe of six U.S. stocks. Use business categories people recognize. Start with Apple and Microsoft under **Technology**, Costco and Walmart under **Retail**, and Visa and Mastercard under **Payments**. List companies alphabetically within categories.

| Screen | User story | Requirements |
| --- | --- | --- |
| **Explore** | I own funds and want a few companies to start researching. | Show all six companies on first load. Let users filter by category and search by company name or ticker. Each card has the company name, ticker, category, a one-sentence business description, and a link to the brief. A clear control resets filters when there are no results. |
| **Company brief** | I want to understand this business and decide if it deserves a closer look. | Explain how the company makes money. Explain one business or financial metric in context using its units, reporting period, and source. Show one dated earnings or company update, one material risk, and one stock-specific question to investigate next. Link readers to the supporting filing or release. Include a save control. |
| **Shortlist** | I want to remember why a company interested me and what I need to check before deciding. | Let users save and remove companies and edit a short note for each. Prompt for “Why am I interested?” and “What do I still need to check?” A “Use this question” action on the brief saves the company if needed, puts the brief’s research question into an empty “What do I still need to check?” note (never overwriting existing text), and jumps to that note once. Save changes locally and restore them after reload. Show an empty state that links to Explore. |

### Company brief content

- **How it makes money.** Two or three plain-language sentences. Define unfamiliar terms where they appear.
- **A number to understand.** Choose a metric that helps explain this particular business. Lead with a plain sentence that states the value, then explain in neutral terms what the number does and doesn’t tell you. Keep the exact measure, units, reporting period, source, and a sentence on why it matters available below. For a retailer this might be comparable sales; for a payments company it might be payment volume.
- **What changed.** Summarize one sourced earnings result or company event in your own words. Show the publication date, what happened, and why a reader might investigate further.
- **One risk and one next question.** Tie the risk to a filing or other primary disclosure. Give a question the user can actually pursue, such as “Did comparable sales rise because more shoppers came in or because they spent more per visit?” Link to the source that helps them start. Optionally add one short question that introduces a real investing concept, such as “How does Costco’s price-to-earnings ratio compare with its own historical range, and what might explain the difference?”, and let interested readers look up the concept on their own.
- **Sources and freshness.** Show the original source next to the claim and display the date the profile was last reviewed. Label the collection as an editorial snapshot. If a figure or event cannot be verified, render an unavailable state for that field and document the gap. Ship complete, verified entries for the six starter stocks before calling the content done.

## Implementation instructions for Claude Code

1. Inspect the repo and follow its existing conventions. For an empty repo, use Next.js, React, and TypeScript. Keep the data in a version-controlled typed file and use `localStorage` for the shortlist and notes. The app should run locally without a backend, API key, or account setup.
2. Build one complete path first with a single sourced company. A user can open Explore, read a brief, save it, write a note, refresh, and revisit it. Then populate the other five companies and verify their source links and dates.
3. Keep the interface readable on mobile and desktop. Give search and filter controls accessible names, expose keyboard focus, and make navigation between screens clear. Prioritize the research question and source links on each company page.
4. Use company investor-relations releases and SEC filings for seed content. Use the actual, dated documents and record the source title and URL with the relevant metric, event, or risk. If external sources are inaccessible during implementation, deliver the working UI with explicit unavailable states and report which content still needs sourcing.
5. Run the repo’s available lint, type-check, and build commands. Use the acceptance criteria below for an end-to-end check. Add a short README with setup instructions, how to update the editorial data, and where shortlist information is stored.

## Acceptance criteria

- Explore loads all six entries. Searching by ticker or company name is case insensitive. A category filter works with search, and a zero-results state offers a clear reset.
- Each supported ticker opens the right brief directly by URL. An unsupported ticker shows a clear way back to Explore.
- Every displayed metric has units, a reporting period, and a source. Every event has a publication date and a source. The as-of date is visible on each brief.
- Saving the same ticker twice produces one entry. Users can edit its note, reload the page, and see the saved note. Removing a company removes it from the shortlist. Users can navigate back to a saved company’s brief.
- Shortlist storage failures or invalid stored data leave the app usable. The main flow is usable by keyboard and at a narrow mobile viewport.
- **Final release:** show only completed, verified briefs. During development, unfinished briefs may appear labelled “Brief in progress.”

## First user test

Give three people who mainly invest through funds this task: “Find a company you’d consider researching further. Tell me how it makes money, one risk or unknown, and what you’d check next.” Watch where they pause. The prototype passes the first usability check if at least two can complete the task unaided within five minutes. If people can read a brief but struggle to pick a company, improve Explore before adding more data.

## Later, if the first test works

Try a side-by-side comparison of two companies first. Consider automated earnings and news updates after testing whether people return for updates on their saved stocks. Put live quotes, automated fund overlap, and social sentiment after those experiments. Before publishing or introducing personalized picks or order execution, review data display and redistribution rights and the relevant investment-advice or brokerage rules.
