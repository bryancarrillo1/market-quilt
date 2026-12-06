# Five-minute usability test: baseline before the Explore redesign

> **Archived.** This formal study was planned for the six-company MVP. Site reviews now use the short owner review checklist in [`stock-research-mvp.md`](../stock-research-mvp.md#owner-review-checklist). The script below is kept for reference only.

**Purpose.** Measure how well the current six-company app supports a first session, before Explore is redesigned. Run the same script after the redesign and compare.

**Pass rule (from the product brief).** At least 2 of 3 participants complete all four parts of the task, unaided, within five minutes:
1. Discover a company to research.
2. Explain how it makes money.
3. Identify one risk.
4. Describe what they would research next.

---

## Participants

- Three people who mainly invest through ETFs or mutual funds and have bought few or no individual stocks.
- None of them should have seen the app or this project before.
- Mix of comfort levels, if possible: at least one who rarely reads financial news.
- Don't ask what they own or how much they've invested. The test needs none of their financial details.

## Setup (per session)

- [ ] Build and serve the release version: `npm run build && npm start`, then open http://localhost:3000.
- [ ] Use a fresh browser profile or private window, so the shortlist is empty. You can also clear the `stock-research:shortlist:v1` key in dev tools.
- [ ] Start on the Explore page (`/`), with the window at a normal laptop size. Optionally run a fourth session on a phone-sized window (about 375px wide).
- [ ] Start a timer when you finish reading the task aloud. Note the time at each milestone.
- [ ] Have the recording sheet below ready. Screen or audio recording only with the participant's consent.

## Script (read aloud, word for word)

> "Thanks for helping. We're testing the app, not you. There are no wrong answers, and it's fine to decide that nothing here interests you.
>
> Please think out loud as you go: say what you're looking at, what you expect, and anything confusing.
>
> **Here's the task:** Find a company you'd consider researching further. When you're ready, tell me how it makes money, one risk or unknown, and what you'd check next. Take as long as you need; I'll stay quiet unless you get completely stuck."

## Facilitator rules

- Don't explain the app, the companies, or financial terms. If asked, reply: "What would you do if I weren't here?"
- If they are stuck for **60 seconds**, note it as an assist and say only: "What are you looking for right now?" Any assist makes that participant's run *assisted* (not a pass).
- Don't react to their choice of company or their opinion of it. Don't imply that any company is a good or bad investment.
- Stop the task at **5:00**. Let them finish their sentence, then move to the follow-up questions.

## What to observe

| Moment | What to note |
|---|---|
| Choosing a company | Time to first brief opened. Did they search, filter by category, or scan the cards? Which cards did they hover over or read? What did they say about why they picked one? |
| Pauses on Explore | Where they hesitated, re-read, or scrolled back and forth. Any sign they didn't know where to start. |
| Reading the brief | Which sections they read, in what order, and which they skipped. Did they open a source link? Did they notice the metric's details or the optional concept question? |
| Shortlist (optional) | Did they save the company or use "Use this question"? Not required, but note it if it happens. |
| Language | Terms they stumbled over or asked about. Places the tone felt like a lecture, or too thin. |

## Scoring each part of the task

| Part | Counts as complete when the participant… |
|---|---|
| Discover a company | opens a brief and says they'd consider researching that company further (or explicitly decides to pass after reading). |
| How it makes money | describes the main source of revenue in their own words, in a way that matches the brief's "How it makes money" section. Example for Visa: fees from banks based on spending and transactions on its network, not interest on cards. |
| One risk | names a risk or unknown specific to that company (the brief's risk or another reasonable one), not just "the stock could go down". |
| What they'd research next | describes a concrete next step: the brief's question, their own question, or a specific document or figure to look at. |

A participant **passes** if all four parts are complete, unaided, within 5:00.

## Follow-up questions (after the task, 3 to 5 minutes)

1. "How did you decide which company to look at?"
2. "Was there a company you expected to find, or a way of browsing you wanted, that wasn't there?"
3. "Was anything on the brief confusing, or more detail than you wanted?"
4. "Would you come back to this? What would bring you back?"
5. "Where would you go next to answer the question you'd research?"

## Recording sheet

| | P1 | P2 | P3 |
|---|---|---|---|
| Date / device | | | |
| How they chose (search, category, scanning) | | | |
| Time to first brief opened (m:ss) | | | |
| Company chosen | | | |
| Discover a company ✓/✗ | | | |
| How it makes money ✓/✗ (their words) | | | |
| One risk ✓/✗ (their words) | | | |
| Research next ✓/✗ (their words) | | | |
| Total time (m:ss) | | | |
| Assists (count, where) | | | |
| Saved / used "Use this question"? | | | |
| Main pause points | | | |
| Notable quotes | | | |
| **Pass?** | | | |

## After all three sessions

- **Result:** passes out of 3 (the target is at least 2).
- **Where the time went:** compare the time to the first brief with the time spent reading. Per the product brief, if people can read a brief but struggle to pick a company, improve Explore before adding more data. That's the main input to the Explore redesign.
- **Patterns:** pauses or confusing terms that came up for two or more participants.
- Record the baseline here, with the date and app version (git commit), so the post-redesign run can be compared:

| Run | Date | Commit | Passes | Median time to first brief | Median total time | Top issue |
|---|---|---|---|---|---|---|
| Baseline (six-company MVP) | | | /3 | | | |
| After Explore redesign | | | /3 | | | |
