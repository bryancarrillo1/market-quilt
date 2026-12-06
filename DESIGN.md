---
name: Stock research for fund investors
description: An editorial, light-only discovery app where themes are the headline and every claim carries its source.
colors:
  paper-white: "#ffffff"
  sunk-gray: "#f6f7f9"
  charcoal-ink: "#16181b"
  slate-ink: "#4b5058"
  muted-gray: "#646a73"
  hairline-gray: "#e3e5e9"
  rule-gray: "#cdd1d7"
  cobalt: "#1f44d4"
  cobalt-deep: "#1a37a8"
  cobalt-wash: "#eef1fc"
  saved-green: "#1d6b3a"
  saved-wash: "#e9f4ed"
  danger-red: "#b3261e"
  caution-wash: "#fff6dc"
  caution-rule: "#d9b44a"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.35rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.6rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  subtitle:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  citation:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.08em"
rounded:
  sm: "4px"
  md: "8px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  stack: "1.25rem"
  card-gap: "0.75rem"
  section-gap: "clamp(2rem, 3.5vw, 2.75rem)"
  measure: "62ch"
  container: "76rem"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1.05rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.paper-white}"
  button-quiet:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1.05rem"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.sunk-gray}"
  button-saved:
    backgroundColor: "{colors.saved-wash}"
    textColor: "{colors.saved-green}"
    rounded: "{rounded.md}"
  company-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
    padding: "1rem 1.1rem"
  company-card-active:
    backgroundColor: "{colors.sunk-gray}"
  featured-pick:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
    padding: "1.1rem 1.15rem 1rem"
  sector-pill:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.pill}"
    padding: "0 0.95rem"
    height: "44px"
  sector-pill-hover:
    backgroundColor: "{colors.sunk-gray}"
  sector-pill-current:
    backgroundColor: "{colors.cobalt-wash}"
    textColor: "{colors.cobalt-deep}"
  search-input:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
    padding: "0.7rem 0.9rem"
    height: "52px"
  ticker:
    textColor: "{colors.muted-gray}"
    typography: "{typography.label}"
  source-citation:
    textColor: "{colors.muted-gray}"
    typography: "{typography.citation}"
---

# Design System: Stock research for fund investors

## Overview

**Creative North Star: "The Front Page"**

The app reads like a crisp, modern editorial front page printed on white: themes are the headline story, companies are the clickable entries beneath them, and every claim carries its citation in small type directly underneath. Grouping comes from type weight, whitespace and hairline rules, not from panels. The only boxes on the page are things you can click, so a box is itself a promise of interaction.

Density is calm. Body copy is a generous 17px on a 62-character measure; headings are heavy and tightly tracked so the hierarchy is carried by Schibsted Grotesk alone. One cobalt accent marks links, focus and the current location; everything else is charcoal, slate and gray on white. Motion is brief and functional, and only runs when the reader has not asked for reduced motion.

The system is light only. There is no dark mode and no tinted ground: the page is white everywhere.

**Key Characteristics:**
- White ground, charcoal ink, gray hairline dividers; light only.
- One cobalt accent, reserved for links, focus rings and active or current states.
- Heavy (800), tightly tracked grotesk headings over a calm 17px body.
- Boxes only on clickable things: company cards, featured picks, sector pills, search, buttons.
- Sections open on a full-width charcoal rule; items inside a section are separated by gray hairlines.
- Sources sit directly under the claim they support as small muted citations.

## Colors

A near-monochrome editorial palette: charcoal and grays on white, with a single saturated cobalt that only ever means "you can go here" or "you are here."

### Primary
- **Cobalt** (`cobalt`): the one accent. Text links, the 2px focus ring, the underline under the current header nav item, the call-to-action line inside a featured pick, and the fill of the primary button. Never used for labels, headings or decoration.
- **Deep Cobalt** (`cobalt-deep`): hover state of links and the primary button; text color of a current (`aria-current`) sector pill or theme title.
- **Cobalt Wash** (`cobalt-wash`): the fill of a current sector pill and the pressed state of a pill. Nowhere else.

### Neutral
- **Paper White** (`paper-white`): page ground and the fill of every box. Surfaces are white too; there is no off-white card color.
- **Sunk Gray** (`sunk-gray`): hover and pressed fill for clickable boxes and quiet buttons, and the count badge in the header nav. A state color, not a surface.
- **Charcoal Ink** (`charcoal-ink`): headings, body text, non-link labels, and the full-width rule that opens each section. Also the border a clickable box takes on hover.
- **Slate Ink** (`slate-ink`): secondary prose (leads, card reasons, definitions), inactive header nav links, citation labels and citation links at rest.
- **Muted Gray** (`muted-gray`): metadata lines, tickers, citations, placeholders, counts.
- **Hairline Gray** (`hairline-gray`): dividers between items inside a section, the header and footer rules.
- **Rule Gray** (`rule-gray`): the 1px border of every clickable box at rest, and the hover underline in the header nav.

### Status (functional only)
- **Saved Green** / **Saved Wash** (`saved-green`, `saved-wash`): the saved state of the shortlist button.
- **Danger Red** (`danger-red`): text of the destructive "remove" button.
- **Caution Wash** / **Caution Rule** (`caution-wash`, `caution-rule`): the storage notice bar, the "unavailable" state for unverifiable fields, and the development-only "Brief in progress" tag.

### Named Rules
**The One Accent Rule.** Cobalt appears only on links, focus and active/current states. A label that is not a link is charcoal, even when it wants emphasis.

**The Logo Exception.** Company logos are the only place brand color appears. Each sits in a neutral square tile (white, 1px `--border`, 24px on cards and compact rows, 32px on featured picks, 48px in the brief header) and always next to the company name and ticker, so the image is decorative (`alt=""`). A logo never sets a color for anything around it. Without a Logo.dev key, or when a logo fails, the tile shows the first letter of the name on `--sunk`.

**The White Only Rule.** The ground is always white (`paper-white`). No dark mode, no tinted sections, no colored page bands.

## Typography

**Display Font:** Schibsted Grotesk, self-hosted variable woff2 (weights 400–900, OFL), with a system sans fallback.
**Body Font:** Schibsted Grotesk, same file.

**Character:** One grotesk doing all the work. Extra-bold, negatively tracked headlines give the front-page voice; the same face at 400 and 17px stays quiet and readable for long briefs.

### Hierarchy
- **Display** (800, clamp 2.1–3.35rem, line-height 1, −0.04em): the lead theme's name on Explore. The same weight and tracking set the big figure in the brief's "short version" (clamp 2.6–3.4rem).
- **Headline** (800, clamp 2–3.1rem, 1.04, −0.035em): page titles (h1) on theme, sector and company pages. Explore's h1 runs smaller (clamp 1.9–2.4rem) so the theme story outranks it.
- **Title** (700, clamp 1.35–1.6rem, 1.15, −0.025em): section headings (h2). Secondary theme names in the ruled list step up to 800 at clamp 1.4–1.85rem.
- **Subtitle** (700, 1.2rem, −0.015em): h3, company names in featured picks, the brief's research question.
- **Body** (400, 1.0625rem / 17px, 1.6): all running text, held to a 62ch measure. Leads run at 1.1–1.25rem.
- **Citation** (400, 0.88rem, 1.5): source lines under claims, with a 600 slate label.
- **Label** (600, 0.8rem, +0.08em): tickers. Metadata lines use 0.92–0.95rem muted text at normal tracking.

### Named Rules
**The Weight Carries Hierarchy Rule.** Rank is shown by weight (800 / 700 / 600 / 400), size and tracking within the one family, never by color or a second typeface.

**The No Kicker Rule.** Nothing sits above a heading as an eyebrow or kicker label. Descriptors such as "Theme · Repeat revenue · 2 companies" or the industry line follow the h1 as a muted line beneath it.

## Layout

A single centered column capped at 76rem with a fluid gutter (`spacing.gutter`). Running text is capped at 62ch (`spacing.measure`); the company brief column is 46rem; intros and lens headers sit at 44–48rem.

At 60rem and up, Explore becomes a two-column front page (1fr / 1.05fr, gap clamp 2–5rem): title, promise, search and sector pills on the left; the lead theme story on the right. The lead theme uses the same split internally, and the all-companies index puts each sector's name and description in a 17rem left column beside its cards. Card grids are one column on phones, two from 40rem, three from 64rem; the featured pair is two-up from 40rem.

Below 40rem the sector pills become one horizontally scrolling row that bleeds to the gutter edge, and the "Jump to" row and theme intro hide so the lead theme reaches the first screen. Below 30rem the header tagline drops and brand and nav share one row. Ruled definition lists (at-a-glance rows, metric facts) switch from stacked to a fixed label column (16rem / 10rem) at 40rem / 36rem.

Vertical rhythm: sections open with clamp(2–2.75rem) above and 1.25rem below their rule; items inside separate with 1–1.5rem padding around a hairline. Every tappable text link and control has a 44px minimum height.

## Elevation & Depth

Flat. Depth is conveyed by rules and whitespace, not shadow. The single shadow in the system is a state response: a clickable box on hover lifts 2px and takes a soft, tight under-shadow while its border darkens to charcoal. At rest nothing casts a shadow.

### Shadow Vocabulary
- **Hover lift** (`box-shadow: 0 6px 18px -12px rgb(22 24 27 / 0.35)`): company cards and featured picks on hover only.
- **Target ring** (`box-shadow: 0 0 0 1px` cobalt): a theme company card reached by its anchor (`:target`), paired with a cobalt border.

### Named Rules
**The Flat At Rest Rule.** Surfaces are flat and white at rest; shadow appears only as hover feedback on something clickable.

**The Two Rules Rule.** A section opens on a full-width 1px charcoal rule. Items within it are divided by 1px hairline gray. Those two weights are the entire grouping vocabulary.

## Shapes

Gently rounded rectangles (8px, `rounded.md`) for every box: cards, picks, search field, buttons, notices. Sector pills and the nav count badge are full capsules (`rounded.pill`). The 4px radius (`rounded.sm`) appears only on the focus ring corner and the small "Brief in progress" tag. All borders are 1px; the only 2px line is the active-nav underline and the focus outline.

### Named Rules
**The Box Means Click Rule.** A bordered box is reserved for things the reader can click: company cards, featured picks, sector pills, the search field and buttons. Tickers, labels, metadata and citations are never boxed. The exceptions are the logo tile, a frame for artwork rather than a control, and functional status (the caution-tinted storage notice and "unavailable" state).

## Components

### Buttons
Restrained and solid.
- **Shape:** gently rounded (8px), 44px minimum height, 600 weight.
- **Primary:** cobalt fill, white text; hover deepens to deep cobalt. Pressed nudges down 1px.
- **Quiet:** white fill, rule-gray border, charcoal text; hover fills sunk gray and darkens the border to charcoal.
- **Saved:** saved-wash fill, saved-green text and a green-tinted border; it does not change on hover.
- **Danger:** quiet button with danger-red text; hover turns the border red.

### Chips (sector pills)
- **Style:** white capsule, rule-gray border, charcoal 600 text, 44px tall, with a muted count beside the name.
- **State:** hover darkens the border to charcoal on a sunk-gray fill; pressed takes cobalt wash; the current sector is cobalt border, cobalt-wash fill, deep-cobalt text and count.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** white; sunk gray when pressed.
- **Shadow Strategy:** none at rest; hover lift (see Elevation).
- **Border:** 1px rule gray, charcoal on hover.
- **Internal Padding:** 1rem 1.1rem for company cards; 1.1rem 1.15rem 1rem for featured picks.
- **Behavior:** the whole card is clickable through its single link, which stretches over the card. Focus shows a 2px cobalt outline around the whole card (offset 2px), not around the link text. Header row: company name left, plain ticker right.

### Inputs / Fields
- **Style:** white fill, 1px rule-gray border, 8px radius, 0.7rem 0.9rem padding; the search field is 52px tall at 1.05rem. Labels are visible, 600 weight, above the field.
- **Hover:** border darkens to slate.
- **Focus:** 2px cobalt outline at zero offset, border turns cobalt.
- **Status line:** a muted 0.92rem line under the field, hidden when empty.

### Navigation
- **Header:** white bar with a hairline bottom rule. Brand in 800 charcoal with a muted 500 tagline. Nav links are slate 600 at 4rem tall; hover turns them charcoal with a rule-gray underline; the current page is charcoal with a 2px cobalt underline sitting on the header rule.
- **Back links and crumbs:** cobalt 600 text with a leading arrow, 44px tall, underlined on hover. The sector crumb is slate and turns cobalt on hover.

### Source Citation (signature)
Small (0.88rem) muted text placed directly under the claim it supports: a 600 slate label, a slate link with a rule-gray underline that turns cobalt on hover, and a muted date. Never boxed, never collected at the end of the page.

### Theme Story (signature)
The lead theme on Explore: display-size theme name linked in charcoal (cobalt on hover), a muted meta line, the shared-pattern sentence at 1.1rem, then two featured picks side by side, each a clickable box with the company name, plain ticker, a charcoal 600 fit line, a slate reason and a cobalt call-to-action line pinned to the bottom. Further themes follow as a ruled list of 800-weight names.

### The Short Version (signature)
The brief's opening: four claims on a two-column ruled grid (from 40rem), each with a small slate 700 heading, a large 800 figure or a 600 headline, a muted period line and its citation pinned to the bottom of the cell. Cells are separated by hairlines, not boxes.

### Ticker
Plain muted text, 0.8rem, 600, letterspaced +0.08em. Beside a page title it grows to 1rem and rides raised. Never boxed, filled or colored.

## Do's and Don'ts

### Do:
- **Do** keep the ground white (`paper-white`) on every screen; there is no dark mode.
- **Do** set text in charcoal, secondary prose in slate, and metadata in muted gray.
- **Do** use cobalt only for links, the 2px focus outline, and active/current states.
- **Do** open each section with a 1px charcoal rule and divide items inside it with 1px hairline gray.
- **Do** box only things that are clickable (company cards, featured picks, sector pills, search, buttons), at 1px rule gray and 8px radius, and make the whole box the hit area.
- **Do** place each source directly under the claim it supports, as a 0.88rem muted citation.
- **Do** keep transitions between 120ms and 180ms with the `cubic-bezier(0.22, 1, 0.36, 1)` ease-out, declared only inside `prefers-reduced-motion: no-preference`.
- **Do** give every tappable link and control a 44px minimum height.

### Don't:
- **Don't** add a dark mode, tinted page sections or a second accent color.
- **Don't** color a non-link label cobalt; labels are charcoal.
- **Don't** put a border, fill or pill around a ticker; tickers are plain letterspaced muted text.
- **Don't** box content that isn't clickable (stats, claims, sources, metadata); group it with rules and space.
- **Don't** put eyebrow or kicker labels above headings.
- **Don't** add research checklists, progress tracking or save-a-question prompts.
- **Don't** cast shadows at rest or animate anything when reduced motion is requested.
