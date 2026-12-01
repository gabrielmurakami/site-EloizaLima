---
name: Eloiza Lima, Psicóloga Clínica
description: One-page site in the Ψ logo's own palette, navy ground and paper chapters, carried by type and hairlines.
colors:
  navy: "hsl(217.3 30.6% 23.7%)"
  navy-deep: "hsl(217 33% 17%)"
  stone: "hsl(180 1% 72%)"
  paper: "hsl(43 13% 87%)"
  ink-soft: "hsl(218 18% 36%)"
  error-light: "hsl(8 80% 78%)"
typography:
  display:
    fontFamily: "Gloock, Gloock Fallback, Georgia, serif"
    fontSize: "clamp(2.9rem, 7vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Gloock, Gloock Fallback, Georgia, serif"
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gloock, Gloock Fallback, Georgia, serif"
    fontSize: "clamp(1.75rem, 2.9vw, 2.625rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  title-sm:
    fontFamily: "Gloock, Gloock Fallback, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.4vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"ss01\""
  body:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"ss01\""
  label:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.005em"
    fontFeature: "\"ss01\""
  fact:
    fontFamily: "Hanken Grotesk, Hanken Grotesk Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    letterSpacing: "0.01em"
    fontFeature: "\"tnum\", \"lnum\""
rounded:
  hairline: "2px"
  pill: "999px"
spacing:
  gutter-sm: "1.25rem"
  gutter-md: "2rem"
  gutter-lg: "3rem"
  column-gap: "2.5rem"
  chapter-sm: "6rem"
  chapter-md: "8rem"
  chapter-lg: "9rem"
  header: "4.5rem"
  container: "84rem"
components:
  door-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 1.75rem"
    height: "3.5rem"
  door-stone:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.navy}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 1.75rem"
    height: "3.5rem"
  door-lg:
    rounded: "{rounded.pill}"
    padding: "0 2.5rem"
    height: "8rem"
  door-header:
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.25rem"
  field:
    textColor: "{colors.navy}"
    typography: "{typography.body}"
    padding: "0.75rem 0"
  field-dark:
    textColor: "{colors.paper}"
    backgroundColor: "hsl(var(--paper) / 0.07)"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0.875rem 1.375rem"
  fact-label-navy:
    textColor: "{colors.stone}"
    typography: "{typography.label}"
  fact-label-paper:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
  fact-value:
    typography: "{typography.fact}"
---

# Design System: Eloiza Lima, Psicóloga Clínica

## Overview

**Creative North Star: "Papel e Tinta do Ψ"**

The system takes its palette from the Ψ logo, deep navy ground, stone grey and a warm off-white, and then gets out of the way. The logo itself appears as the real PNG at its native colours, set on a navy that matches its ground exactly, so it sits in the page without a seam. Nothing else is decorative: there are no drawn shapes, no scroll-linked figures, no ornaments. Structure, large type, and 1px hairlines carry the page.

The page is a sequence of full-bleed chapters alternating navy and paper. Density is low and type is large: a sharp contemporary serif at a single weight speaks at headline sizes, a calm grotesk carries everything practical, and every fact (hours, duration, registration number, phone, year) sits in one tabular register under a hairline. Interactive elements are flat pills; their state is an inset 1px ring in their own text colour and a small arrow shift, never a new fill.

Motion is limited to a short text rise on first paint and quiet state transitions, all on one ease-out curve with no bounce. Under reduced motion everything collapses to instant.

**Key Characteristics:**
- Logo-sampled palette only: navy, stone, paper, plus navy-deep and ink-soft.
- Full-bleed chapters alternating navy and paper; footer drops to navy-deep.
- The logo PNG as-is is the only brand image; a 4:5 portrait of Eloiza is the only photograph the system admits.
- Pill "doors" whose state is an inset currentColor ring and an arrow shift, never a new hue.
- Facts in tabular lining numerals under 1px hairlines.
- No shadows, no cards, no decorative shapes.

## Colors

Three colours sampled from the Ψ logo and two shades derived from them; contrast comes from value, never from a new hue.

### Primary
- **Logo Navy** (`{colors.navy}`, #2a384f): the ground of the page, set exactly to the logo PNG's ground so the mark seams into the hero and header. Hero, Method and Appointment chapters, the header when scrolled (at 95% with backdrop blur), the mobile menu sheet, the text colour of every paper chapter, and the browser `theme-color`.

### Secondary
- **Plane Stone** (`{colors.stone}`, #b7b8b8): secondary text on navy (ledes, descriptions, labels at 80%), the stone door, hairlines on navy at 15–30%, text selection on navy, the scrollbar thumb at 50%.

### Neutral
- **Overlap Paper** (`{colors.paper}`, #e2dfd8): headlines and primary text on navy, the ground of the paper chapters (About, Services), the paper door, the footer wordmark.
- **Navy Deep** (`{colors.navy-deep}`): one step below the ground. The footer and the scrollbar track.
- **Ink Soft** (`{colors.ink-soft}`): quiet text on paper only: fact labels and service labels.
- **Error Light** (`{colors.error-light}`): the single functional exception, used only for the contact form's failure message on navy.

### Named Rules
**The Logo-Only Rule.** Every surface, line and text colour is navy, stone or paper (or navy-deep and ink-soft) at some opacity. There is no accent hue; error light is the only functional exception.

**The Chapter Alternation Rule.** Sections are full-bleed and alternate: navy hero, paper About, navy Method, paper Services, navy Appointment (with the contact form inside it), navy-deep footer. A paper chapter is a whole-section class that flips ground, text and selection together; never place a paper panel inside a navy chapter.

**The Hairline Rule.** Lines are 1px in the chapter's text colour at reduced alpha: stone at 15–30% on navy, navy at 25% on paper. A hairline opens every column, fact cell, step and sub-block; it replaces every box.

## Typography

**Display Font:** Gloock (with "Gloock Fallback", Georgia, serif), self-hosted woff2, weight 400 only
**Body Font:** Hanken Grotesk (with "Hanken Grotesk Fallback", system-ui, sans-serif), self-hosted variable woff2, stylistic set `ss01` on

**Fallbacks:** both web fonts load with `font-display: swap` behind metric-matched local faces declared in the global stylesheet, so text keeps its size while the fonts arrive. "Gloock Fallback" is local Georgia at size-adjust 105.67%, ascent 92.27%, descent 21.29%, line-gap 0. "Hanken Grotesk Fallback" is local Arial at size-adjust 99.93%, ascent 100.07%, descent 30.32%, line-gap 0. Every stack names its fallback face second.

**Character:** A high-contrast contemporary serif with sharp wedge terminals, at one weight and always large, against a calm neutral grotesk that never competes. The serif speaks; the grotesk informs.

### Hierarchy
The scale is a fixed set of named roles; components choose a role, never a raw size.
- **Display** (Gloock 400, clamp(2.9rem, 7vw, 6rem), 0.98, -0.025em): the hero sentence only.
- **Headline** (Gloock 400, clamp(2.5rem, 5vw, 4.5rem), 1.03, -0.02em): one per chapter, `text-wrap: balance`; also the mobile menu items and the Method themes sentence from `md`.
- **Title** (Gloock 400, clamp(1.75rem, 2.9vw, 2.625rem), 1.1): Method parts, service values, step names, door titles from `sm`, the contact sub-heading, the footer statement.
- **Title Small** (Gloock 400, 1.375rem, 1.15): the header name and door titles on phones. The smallest the serif ever goes.
- **Lede** (Hanken 400, clamp(1.1875rem, 1.4vw, 1.3125rem), 1.6): the paragraph after a headline and the About text, measure about 34rem.
- **Body** (Hanken 400, 1.0625rem, 1.6): running text, descriptions, links and door labels (doors at 500); `text-wrap: pretty`, measure 18–28rem.
- **Label** (Hanken 400, 0.9375rem, 1.45, +0.005em): fact and form labels, nav links, step numbers, legal line. Sentence case, never uppercase.
- **Fact** (Hanken 400, tabular and lining numerals, +0.01em): applied over body, label or title for every number and factual value.

### Named Rules
**The Role Scale Rule.** Text sizes come only from the seven roles (display, headline, title, title-sm, lede, body, label). A new size means a new role in the config, not an inline value.

**The One Register Rule.** Facts appear in exactly one register: tabular lining numerals under a hairline, sentence-case label above in stone or ink-soft. Never a badge, chip or oversized stat.

**The Single Weight Serif Rule.** Gloock is used at 400 only, and never below title-sm (1.375rem).

**The Wordmark Rule.** The footer closes on "Eloiza Lima" in Gloock at 19.9cqi of the content container (the container is an inline-size query container), leading 0.8, tracking -0.035em, so the word spans the grid edge to edge at every width. It is decorative (aria-hidden) and appears once.

## Layout

A single centred container (max 84rem) with gutters of 1.25rem, 2rem from `sm`, 3rem from `lg`, over a 12-column grid with a 2.5rem column gap at `lg`. Chapters pad vertically 6rem / 8rem / 9rem at base / `sm` / `lg`. The fixed header is 4.5rem tall and transparent until the page scrolls 24px; anchor scrolling is offset by the same 4.5rem.

- **Hero:** fills `100svh`. The logo PNG sits at the right (58vw on phones, 52vw from `sm`, min(40vw, 72svh, 40rem) and vertically centred from `lg`); the copy sits bottom-left on phones and centred-left within 52% on desktop; a four-cell fact rail closes the viewport (2 × 2 on phones, 4 across from `lg`).
- **About:** headline in 5 columns, text in 6 columns from column 7. When a portrait file exists, the split becomes a 4:5 portrait in 5 columns and headline plus text in 6. Either way a four-cell fact rail closes the chapter (2 × 2, 4 across from `lg`).
- **Method:** headline in 6 columns, lede in 5 from column 8 aligned to its foot; three equal columns from `md` (Pensamento, Emoção, Comportamento), each opened by a hairline; then a single serif sentence naming the themes.
- **Services:** a 3-column grid (2 from `sm`) whose first cell is the headline; the five service cells fill the rest, each opened by a hairline.
- **Appointment:** headline (max 16ch), two full-width doors stacked, an e-mail line, a four-step rail (2 × 2, 4 across from `lg`), then the contact form as a sub-block opened by a stone hairline: intro in 5 columns, form in 6 from column 7.
- **Footer:** statement in 5 columns, nav in 3 from column 7, contact details in 3 from column 10; then the wordmark; then a hairline legal row.

On phones everything stacks to one column. The rhythm between blocks inside a chapter is 4rem to 6rem (`mt-16` / `lg:mt-24`).

## Elevation & Depth

The system is flat. There are no drop shadows. Depth is value alone: paper chapters against navy, navy-deep under the footer. The only `box-shadow` values in the build are strokes: the door's inset 1px currentColor ring on hover and focus, and the 1px line under a focused field. The scrolled header uses navy at 95% with backdrop blur, the one glass surface.

**The Stroke-Not-Shadow Rule.** To mark a state, draw a 1px line in the element's own text colour; never lift anything with a shadow.

## Shapes

Two forms only. Interactive controls are full pills (`{rounded.pill}`) or circles: doors, the header's Agendar pill, the menu toggle, the skip link. Form fields follow the doors: inputs are full pills and the message textarea takes a 1.625rem radius (a pill cannot hold paragraphs). Everything else is square-edged: chapters, the portrait, hairline cells. The focus outline is the one place a small radius (`{rounded.hairline}`) appears.

**The Pill-Or-Square Rule.** A control is a pill; content is square. No intermediate radius, no rounded cards.

**The Logo-As-Is Rule.** The Ψ appears only as the logo PNG at its native colours on the navy ground, in the hero and the header. Never redraw, recolour, decompose or animate it.

## Components

### Buttons (doors)
Flat, generous, equal-weight pills: the two primary actions always share size and shape.
- **Shape:** full pill, min-height 3.5rem, 1.75rem side padding, 0.75rem gap, weight 500 at body size.
- **Variants:** paper door (WhatsApp, the first action on navy and the form submit), stone door (Agenda, the second action). Each pairs a 1.5-stroke line icon, the label and an up-right arrow (a right arrow on submit).
- **Hover / Focus:** an inset 1px currentColor ring fades in (0.4s, `--ease-out`) and the arrow shifts 3px up-right (0.5s). The fill never changes. Focus also draws the global 2px currentColor outline at 3px offset.
- **Large door:** from `md`, 8rem tall, 2.5rem padding, serif title and grotesk description in two equal columns, 2rem arrow. On phones it stays a 3.5rem pill with a title-sm title and the description set as body text beneath it.
- **Header door:** a quiet outline pill (paper 40% border, full paper on hover), label size, regular weight, hidden on phones.
- **Disabled / busy:** 70% opacity with a wait cursor; the label changes to "Enviando…".

### Inputs / Fields
- **Style:** on paper, no box: transparent ground, a single 1px rule beneath. On navy (the shipped form), a filled pill box; see below.
- **On navy (field-dark, the shipped form):** a visible pill box. Paper 7% fill, 1px stone 50% border (stone 80% on hover), full-stone placeholder, min height 3.25rem, padding 0.875rem 1.375rem. Labels in paper, label size, medium weight, indented 1.375rem to sit over the text. Focus: full paper border plus a 1px paper ring and a slightly lighter fill. The textarea uses a 1.625rem radius.
- **On paper (field):** navy text and caret, navy 35% rule, ink-soft placeholder. Focus turns the rule full navy and doubles it.
- **Error:** reported once beside the submit in error light, with a WhatsApp fallback link; success in paper.

### Navigation
- **Header:** logo PNG (36px) plus the serif name in title-sm; links in label size at paper 80%, full paper on hover. The current section carries a 1px underline drawn left to right (0.5s) via the link-line treatment, shared by every nav and footer text link.
- **Mobile:** a two-line toggle that crosses into an X; the menu is a full navy sheet with headline-size serif items on stone 20% hairline rows (rise, 50ms stagger), followed by the paper and stone doors stacked.

### Fact Rail
The signature information pattern, used in the hero (navy) and About (paper).
- A row of cells on a hairline top rule, cells divided by vertical hairlines; 2 × 2 on phones, 4 across from `lg`.
- Each cell: label above (stone 80% on navy, ink-soft on paper), value below in the fact register.

### Column Cells
Method parts, service cells and appointment steps share one form: a hairline top rule, then a label or tabular step number, a serif title, and a body description in stone (navy) or navy 80% (paper). They sit in 3 or 4 equal columns and never get a box.

### Portrait (conditional)
About is photo-ready: a file at `src/assets/eloiza.(jpg|jpeg|png|webp)` turns on a 4:5, object-cover, square-edged portrait in 5 columns. Without it the chapter is text-only with no placeholder.

## Do's and Don'ts

### Do:
- **Do** take every colour from navy, stone and paper (plus navy-deep and ink-soft), varying opacity rather than hue.
- **Do** alternate full-bleed navy and paper chapters and flip text, rules and selection with the chapter.
- **Do** show interactive state with an inset 1px currentColor ring, an underline drawn in, or an opacity change; keep the fill the same hue.
- **Do** pick text sizes from the seven named roles and keep both metric-matched fallback faces in every font stack.
- **Do** set every fact in tabular lining numerals under a 1px hairline with a sentence-case label.
- **Do** give the two primary actions (WhatsApp and Agenda) identical size and shape, side by side.
- **Do** keep motion to the text rise and state transitions on `cubic-bezier(0.16, 1, 0.3, 1)`, 0.3–1.2s.
- **Do** keep icons as line icons at 1.5 stroke, 16–32px, inside doors.

### Don't:
- **Don't** add a hue outside the logo palette, a gradient, or a coloured accent for emphasis.
- **Don't** use drop shadows, raised cards, or boxed panels.
- **Don't** add decorative shapes, illustrations, scroll-linked figures, or a redrawn Ψ; the logo PNG appears as-is.
- **Don't** use stock photography; the only photograph is Eloiza's own portrait.
- **Don't** set labels in uppercase or letter-spaced small caps, and don't put an eyebrow line above headlines.
- **Don't** use the serif below title-sm (1.375rem) or at any weight other than 400.
- **Don't** animate with bounce, spring overshoot, or scale pops.
- **Don't** show facts as badges, chips or oversized statistics.
