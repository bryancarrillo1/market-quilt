---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/themes/[theme]/page.tsx","src/app/sectors/[sector]/page.tsx","src/app/company/[ticker]/page.tsx"]
---

# Surface brief: standalone retail app (Explore, theme, sector, company brief)

Scope: `/` (Explore), `/themes/[theme]`, `/sectors/[sector]`, `/company/[ticker]`. Mode: Read (a discovery index and a short reference document). Out of scope: `/demo/brokerage`, filing pipeline, Shortlist layout beyond inheriting the shell.

Audience/job: self-directed retail investors with no ticker in mind find a business that interests them, see why it belongs in a theme or sector, decide whether to look further. Constraints: preserve search, routing, `?idea=` back links, source links, Shortlist storage; no checklists or save-a-question prompts; light only (user chose white only); self-hosted Schibsted Grotesk.

## Direction contract

THESIS: Explore is an editorial front page where themes are the headline story, not a dashboard of equal tiles. Refuses the category default of a hero + search bar + grid of same-size cards.

OWN-WORLD: White ground, charcoal ink (#16181b), gray hairline dividers, one cobalt accent for links, focus and active states only. Schibsted Grotesk throughout: heavy tight display headings, calm 17px body, tabular numerals for figures. Grouping by rules and whitespace; boxes only on things you click (company rows-as-cards, sector pills, search field).

STORY: The visitor sees a real theme with two real companies side by side, understands the pattern that links a warehouse club and a surgical-robot maker, opens one, reads the short version, and returns to the theme or sector it came from.

FIRST VIEWPORT: Left: page title and one-line promise, search field directly under it, sector pills in a compact row. Right/below: the featured theme story: theme name as a large headline, the shared-pattern sentence, then Costco and Intuitive Surgical as two clickable company cards each with its fit label and what makes it interesting. Second theme visible as a ruled list entry beneath. Primary action: open a company card or the theme.

FORM: Pinned by the user, no roll. seed: none (pinned) — "a crisp, modern editorial look. Use a white page background, dark charcoal text, subtle gray dividers, and one restrained accent color for links and active states." / "Make theme discovery the focal point… Use the repeat-revenue theme to show why Costco and Intuitive Surgical belong together."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
