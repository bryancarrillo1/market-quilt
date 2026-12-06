# Brokerage pilot: working assumptions and open questions

> **Status: exploratory, outside the current MVP.** The MVP is the standalone app for self-directed retail investors (see [`stock-research-mvp.md`](../stock-research-mvp.md)). Brokerage integrations remain a possible future option. These notes and the mock at `/demo/brokerage` are kept for that, but partner outreach and integration work aren't scheduled.

The hypothesis these notes explored: brokerages and investing apps pay for a discovery experience that helps investors who open the app without a ticker in mind find companies through how those businesses make money. The mock at `/demo/brokerage` shows what that could look like. Everything below is an assumption until a partner confirms it.

## What a partner would need to confirm

| Question | Working assumption in the demo | Why it matters |
|---|---|---|
| **Where the module belongs** | On a Discover or Explore tab, below the account summary, leading with one featured idea. Company research opens inside the app and hands off to the partner's own stock-detail page. | Placement decides traffic and which metrics are measurable. A watchlist or post-trade placement would change the content. |
| **Coverage** | Nine companies and two ideas, enough to show the experience, not to run a pilot. | A partner will likely want a set it already features (popular holdings, top fund constituents) or a fixed share of the S&P 500. Coverage drives the refresh workload. |
| **Who approves content** | We write, verify and approve every claim; the partner sees the review date and sources. The refresh prototype needs a named reviewer and an exact revision before anything publishes. | Partners may require their own compliance review, which adds a second approval step and lead time. Investment-advice and communications rules depend on the partner's jurisdiction and licences. |
| **Embed or content feed** | Embed-style: a self-contained module with our layout, labelled as sourced research. | A content feed (structured JSON of ideas, members, reasons, sources and review dates) lets the partner own the design but makes our editorial labelling and freshness indicators their responsibility. Both can come from the same catalog. |
| **Data and quotes** | None. The demo shows no prices; the partner's quote and chart sit next to our content. | Avoids market-data redistribution rights. Showing prices inside the module would need a licence review. |
| **Personalization** | None. Everyone sees the same ideas. | Personalised picks raise suitability and advice questions. Deferred until a partner asks and the rules are reviewed. |

## Pilot metrics a partner could measure

The demo counts three events in the browser tab, to show what a partner's analytics would log. Each link and button carries a `data-pilot-event` attribute naming its event.

| Metric | Event in the demo | Read it as |
|---|---|---|
| **Discovery → stock-detail visits** | `discovery_to_stock_detail` | The primary signal: discovery content leading people to look at a stock. Compare with the partner's baseline from other entry points. |
| **Company opened from discovery** | `discovery_company_open` | Whether the idea framing earns a click at all. |
| **Watchlist adds from discovery** | `watchlist_add` (with the idea the visit came from) | Intent to keep following a company, without implying a trade. |
| Return visits to the module | not in the demo | Needs the partner's own user IDs. |
| Repeat-idea browsing (more than one company per session) | not in the demo | Shows open-ended exploration rather than one-click lookups. |

We would deliberately not use trades placed from discovery as a success metric. It could create pressure toward recommendation-like content, and buying, waiting and passing are all valid outcomes.

## Open questions

- **Willingness to pay.** Unknown. Possible models are a licence fee per covered company, a flat platform fee, or a revenue share tied to engagement. A partner conversation needs to test this directly. The demo doesn't settle it.
- **Refresh cadence and SLAs.** How soon after an earnings release must content update, and what happens when a refresh fails verification? The prototype keeps the last approved version and its review date.
- **Branding and attribution.** Whether the partner shows our name, its own, or "sourced research" only.
- **Accessibility and localisation requirements** for an embedded module.

## Not in scope

Real partner integrations, accounts, quotes, order flows, personalization, scheduled ingestion and automated pull requests for refreshes.
