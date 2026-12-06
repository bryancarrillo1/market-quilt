# Auditable filing refresh (prototype)

One company (Intuitive Surgical), one replayed filing update, and only two parts of the brief: **the key metric** and **the recent development**. Everything else stays hand-written.

```bash
npm run refresh:replay                     # offline; no model, no API key
npm run refresh:approve -- candidates/ISRG/0001035267-26-000067.candidate.json --reviewer "Your name"
npm run refresh:replay                     # now shows the approved candidate applied
npm run refresh:fetch                      # re-download the fixtures (needs ~/.sec-user-agent)
```

## What the replay does

1. **Baseline (last approved).** The brief's metric and update as drafted from the Q2 2026 release (8-K, accession 0001035267-26-000047, filed 2026-07-16), reviewed 2026-07-17. It's simulated and labelled so. `src/refresh/replayBaseline.ts` builds it directly from a verified Q2 candidate rather than through `applyRefresh`, because the publishing check correctly refuses to put Q2 figures over the published Q3 brief. The replay shows that refusal too ("Rollback guard").
2. **New filing.** The Q3 2026 release (8-K Exhibit 99.1, accession 0001035267-26-000067, filed 2026-10-20) and Company Facts for the Q3 10-Q (accession 0001035267-26-000071).
3. **Output.** Each run regenerates three files, overwriting the previous ones:
   - `candidates/ISRG/0001035267-26-000067.candidate.json`: the candidate (fields, citations, evidence, calculations, sources).
   - `candidates/ISRG/0001035267-26-000067.verification.json`: every check, for that candidate's revision.
   - `candidates/ISRG/0001035267-26-000067.diff.md`: the reviewable diff against the simulated Q2 baseline.

   `candidates/ISRG/0001035267-26-000067.approval.json` is written only by `npm run refresh:approve` and is never regenerated. If the candidate's revision changes (new drafter wording, new evidence fields), an existing approval no longer matches and the replay reports it. Nothing is written to the published catalog.
4. **Regression case.** The Q2 release's real sentence "Worldwide procedures … grew approximately 16% compared with the second quarter of 2025", labelled as Q3 2026 evidence. It must fail on its period. The replay exits non-zero if it passes.

The Q3 draft reproduces the hand-verified brief's metric and "what happened" text exactly (a unit test checks this). "Why look closer" differs because the template only states what the release flags; the hand-written version adds editorial advice about the injunctive relief.

The stored filings in `fixtures/sec/ISRG/` (two releases, trimmed Company Facts, `manifest.json`) are required: the replay and the unit tests run offline from them, and verification fails if any file's hash changes.

## Pipeline

| Step | Code | Notes |
|---|---|---|
| Stored filings | `fixtures/sec/ISRG/`, `src/refresh/fixtures.ts` | Raw HTML exactly as downloaded from EDGAR, plus Company Facts trimmed to the two concepts used (fact objects unchanged). `manifest.json` records URL, accession, filing date and SHA-256; a changed file fails verification. |
| Evidence extraction | `src/refresh/extract.ts` | Code only. Patterns written for Intuitive's release wording. Each record keeps accession, document URL, section or table (or XBRL concept), period, role (current, prior-year, outlook), units, accounting basis and the exact excerpt. Company Facts supplies GAAP revenue and diluted EPS; the release supplies company-specific figures (procedures, placements, instruments revenue, outlook, the settlement charge). |
| Calculations | `calculate()` in `extract.ts` | Revenue growth and revenue in billions, computed from Company Facts with inputs recorded, and cross-checked against the figure the release states (22%, $3.05 billion). |
| Drafting | `src/refresh/draft.ts` | Separate from extraction. Returns `DraftOutput`: per field, text plus evidence/calculation IDs, or `insufficient_evidence` with a reason. The template drafter is deterministic. A model-based drafter could replace it; its output must pass `validateDraftOutput` (known IDs only, every field once, no excerpts of its own), or nothing is assembled. |
| Citation resolution | `resolveCitations()` | Excerpts are looked up from evidence records by ID in code, never taken from the drafter. |
| Verification | `src/refresh/verify.ts` | Re-reads the stored filings. Checks: fixture hashes; excerpt found verbatim in the cited document and accession; section; period (the document's own dateline, the claimed period, the filing's period, and every quarter the excerpt mentions); units (value and unit appear together in the excerpt; Company Facts unit); accounting basis (GAAP vs non-GAAP vs operating, per record and in the drafted text); every calculation (including that its inputs are the current and prior-year values, in that order); schema; that every number in the text appears in what it cites; **binding** (below); completeness. |
| Binding | `src/refresh/claims.ts` | Every extracted value carries its metric and role (current, prior year, outlook low or high), and the verifier re-extracts the filing to confirm them, so relabelling a value fails. Each field has a few known sentence forms; each number in a form is a slot bound to a metric and role, and must equal that cited value. "Rose", "fell" and "was/were unchanged" (and "up/down/unchanged" for placements) are derived from the bound current and prior-year values. Quarter and year words must name the filing's period. Text that matches no form fails. A model-based drafter would need to write in these forms, or the forms would be extended in code. |
| Revision and approval | `src/refresh/revision.ts`, `scripts/refresh/approve.ts` | The revision is a SHA-256 of the canonical candidate JSON. Approval re-runs verification, refuses a failing or incomplete candidate, and records reviewer, date and revision. |
| Publishing | `src/refresh/apply.ts`, `src/data/refreshes.ts` | `applyRefresh` applies a candidate only if verification passed for that exact revision, the approval names that revision, and the candidate's reporting period is newer than both the published metric's and update's `reportingPeriod` (structured ISO dates, not display text). An older candidate never rolls content back; a same-period candidate is refused by default; a brief without a structured period can't be refreshed. In every refused case the brief keeps its published content and review date. The result goes through `isBriefReady` and the catalog's publishing gate. `APPROVED_REFRESHES` is empty: no refresh is published yet. |

## Corrections (not built)

Same-period replacements are refused by default, so a filing for the quarter already published can't silently overwrite it, even when approved. A future correction (an amended release, or a mistake in an approved refresh) would be handled explicitly:

- The approval would carry a `correction` block naming the revision of the content it replaces and the reason (for example "8-K/A restated revenue").
- `applyRefresh` would accept a same-period candidate only with that block, only if the named revision is the one currently published, and still only after verification passes for the new revision.
- The diff would label the change as a correction, and the brief would show the new review date.
- Older-period candidates would stay refused even as corrections.

## Known limits

- Patterns are company-specific; a second company needs its own, and a changed release format yields `insufficient_evidence` rather than a guess.
- In a live run on the release date, Company Facts wouldn't have the quarter yet (the 10-Q came a day later); the drafter then cites the release's own revenue growth.
- The baseline is simulated; it keeps today's evergreen text with the Q2 metric and update.
- Only the Intuitive brief has structured reporting periods; other briefs would need them before they could be refreshed.
- The sentence forms are written for the template's wording; they are deliberately strict.
- Scheduled ingestion and automated PRs are out of scope.
