---
name: Saskia Thomi
description: A card-catalogue drawer of one researcher's work, set in a dark reading drawer inside the purple of the feminist movement.
colors:
  pressboard: "#3d1a5b"
  guide-1: "#5b2484"
  guide-2: "#6a2c91"
  guide-3: "#74339c"
  guide-4: "#7d3aa6"
  stamp: "#c6a2e6"
  link-hover: "#ecdcfa"
  drawer: "#1b1920"
  card: "#24212a"
  heading: "#f1e9f9"
  ink: "#ebe7f0"
  ink-2: "#b3abbe"
  line: "#36313e"
  line-strong: "#4a4256"
  quiet-border: "#5a4f68"
  mark-wash: "#3a2b4a"
  on-dark: "#f3eef8"
  on-dark-2: "#d6c8e3"
  focus-on-dark: "#f2c4ff"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "clamp(2rem, 4.6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.8vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  guide:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "clamp(1rem, 1.5vw, 1.3rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  record-title:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.005em"
  lead:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "clamp(1.15rem, 1.7vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  interface:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.09em"
    fontFeature: "tnum"
rounded:
  focus: "2px"
  chip: "3px"
  control: "4px"
  panel: "6px"
  tab: "10px"
spacing:
  gutter: "clamp(1rem, 3.6vw, 3.5rem)"
  pad: "clamp(1.25rem, 3vw, 2.75rem)"
  record-gap: "0.75rem"
  tile-gap: "1.5rem"
  max: "86rem"
components:
  button-primary:
    backgroundColor: "{colors.guide-2}"
    textColor: "{colors.white}"
    typography: "{typography.interface}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.05rem"
  button-primary-hover:
    backgroundColor: "{colors.guide-4}"
    textColor: "{colors.white}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.heading}"
    typography: "{typography.interface}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.05rem"
  button-small:
    rounded: "{rounded.control}"
    padding: "0.4rem 0.7rem"
  guide-tab:
    backgroundColor: "{colors.guide-2}"
    textColor: "{colors.white}"
    typography: "{typography.guide}"
    rounded: "{rounded.tab}"
    padding: "0.75rem 1rem 0.8rem"
  record-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "1rem 1.15rem 1.1rem"
  record-row:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "1.25rem 1.4rem 1.35rem"
  research-tile:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.panel}"
    padding: "clamp(1.5rem, 2.6vw, 2.25rem) clamp(1.35rem, 2.8vw, 2.5rem)"
  stamp:
    textColor: "{colors.stamp}"
    typography: "{typography.label}"
  language-chip-active:
    backgroundColor: "{colors.on-dark}"
    textColor: "{colors.pressboard}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.45rem 0.5rem"
---

# Design System: Saskia Thomi

## Overview

**Creative North Star: "The Card Catalogue Drawer"**

The site is a library drawer pulled open on an aubergine pressboard desk. Purple guide cards stand up out of the drawer as the four research topics. Everything she has written or said sits inside the drawer as a quiet dated record. The drawer itself is dark: a violet-tinged near-black, like a reading room at night, so the purple frame reads as rich colour and the text as calm, warm light. The voice is scholarly rather than corporate: a book serif for everything a person reads, a plain sans for dates and controls.

Density is moderate and unhurried. The pressboard frames every page (header above, footer below); the dark drawer is the single working surface where all reading happens. Depth is almost nil: panels rest flat with a hairline ring and lift only when pointed at or focused. The home page is kept spare: portrait, name, one-line positioning, Currently, two actions, and a short list of recent items as plain rows. It carries no topic tabs and no boxed cards.

Confirmed rejections: the academicpages sidebar-bio template; the headline over a row of feature cards; a light, white drawer; red rules and highlights; bold highlight words mixed into running text with links; a typewriter face for dates.

**Key Characteristics:**
- Purple as area, not accent: pressboard ground plus four guide-card steps, around a dark violet-grey drawer.
- Source Serif 4 for names, titles and text; Source Sans 3 for dates, labels and interface.
- Lavender is the only accent on the drawer: stamps, link underlines, focus, the nav underline.
- Quiet panels with softly rounded corners and a hairline ring, flat at rest.
- One ruled grid; a typed date column or a stamp line on every dated item.

## Colors

A purple field system around a dark, faintly violet drawer, with lavender as the single accent and no red.

### Primary
- **Aubergine Pressboard** (pressboard): the page ground behind header and footer, the browser theme colour, and the text of the active language chip.
- **Guide Card Purples** (guide-1 to guide-4): four close steps of the movement purple. Solid fills of the topic tabs (guide-2, guide-3, guide-4, guide-1 left to right) and the open mobile menu panel (guide-1). guide-2 fills the primary button, guide-4 is its hover.
- **Stamp Lavender** (stamp): the one accent on the drawer. Dates, kinds and short labels; list markers and Currently dashes; the outlined Upcoming mark; the focus ring; the nav hover/current underline; link underlines at 55% opacity.

### Neutral
- **Night Drawer** (drawer): the dark working surface under all content.
- **Panel** (card): research tiles, record cards on list pages, the citation block, the portrait backdrop.
- **Heading Lavender-White** (heading): page titles, the name, section and tile headings, quiet-button text.
- **Ink** (ink) and **Faded Ink** (ink-2): body text and link text; secondary text (venues, notes, tile body).
- **Link Glow** (link-hover): link text on hover.
- **Hairline** (line): the 1px ring around resting panels and dividers between rows.
- **Strong Hairline** (line-strong): the rule above CV sections and long-form section headings.
- **Quiet Border** (quiet-border): the outline of the quiet button.
- **Mark Wash** (mark-wash): the brief fill when a topic tab lands on its research tile.
- **Pressboard Light** (on-dark), **Pressboard Muted** (on-dark-2), **Focus Lilac** (focus-on-dark): text, inactive language codes and the focus ring on the pressboard.

### Named Rules
**The Purple Owns Areas Rule.** Purple arrives as whole fields: the pressboard, a guide tab, the primary button. On the drawer it appears only as lavender ink and lines, never as tinted panels or gradients.

**The One Accent Rule.** On the dark drawer the only accent is stamp lavender. No red, no second accent colour; emphasis comes from weight, size and the heading tint.

## Typography

**Display Font:** Source Serif 4 Variable (with Georgia, serif)
**Body Font:** Source Serif 4 Variable (with Georgia, serif)
**Label / Interface Font:** Source Sans 3 (with system-ui, sans-serif)

**Character:** A law-journal pairing. The serif carries every name, title and sentence with the authority of a printed journal, and its optical sizing keeps the large headings refined and the small text sturdy. The matching sans handles facts and controls, so dates and buttons read as interface, not prose.

### Hierarchy
- **Display** (serif 700, clamp 2rem to 3.5rem, line-height 1.02, -0.015em): her name on the home page.
- **Headline** (serif 700, clamp 2.25rem to 3.75rem, 1.15, -0.015em): page titles.
- **Title** (serif 600): research tile headings (clamp 1.25rem to 1.5rem, 1.25), long-form section headings (clamp 1.35rem to 1.7rem), CV section and About headings (1.5rem), group titles (1.35rem).
- **Guide** (serif 600, clamp 1rem to 1.3rem, 1.15): topic tab labels, white on purple; 1.05rem on phones.
- **Record title** (serif 600, 1.05rem, 1.35): titles in the recent list and on records; 1.15rem on list rows.
- **Lead** (serif 400, clamp 1.15rem to 1.35rem, 1.45, max 34ch): the one-line positioning.
- **Body** (serif 400, 1.0625rem, 1.65): running text, capped at 68ch (62ch inside tiles at 1rem / 1.7). Secondary lines 0.9 to 0.97rem in faded ink.
- **Interface** (sans 400/600, 0.95rem): brand (600, uppercase, 0.08em), menu links, buttons, text links, footer.
- **Label** (sans 600, 0.78rem, 0.09em, uppercase, tabular numerals): dates, kinds, the Upcoming mark, and short labels such as Currently and Recent & Upcoming. Language codes 0.85rem, 0.08em.

### Named Rules
**The Serif Reads, the Sans Operates Rule.** Everything a visitor reads as language is the serif. Dates, kinds, labels, navigation, buttons and the footer are the sans.

**The No Highlight Rule.** Running text carries no bold highlight words; `strong` renders at the surrounding weight. Links are the only marked words in a paragraph.

## Layout

A centred column capped at 86rem with a fluid gutter (clamp 1rem to 3.5rem). The header (name bar, then the guide tabs on inner pages) sits on pressboard; the drawer below is inset by the gutter so the pressboard shows on both sides, and the footer returns to pressboard. Inner padding uses a fluid pad (clamp 1.25rem to 2.75rem).

Guide tabs appear on every page except home: a 2 x 2 grid on phones, four equal columns from 48em, labels only. On the home page the drawer sits 0.5rem below the bar with 10px rounded top corners instead.

Home: on phones a small portrait beside the name, then intro, then Recent & Upcoming. From 40em the portrait takes its own column (11rem, 15rem from 64em); from 76em three columns: portrait 17rem, intro, and a 25rem Recent & Upcoming column of plain rows divided by hairlines. The About text below reuses the portrait column width.

Research: tiles in one column, two equal columns from 56em with a 1.5rem gap. Lists: records stack with a 0.75rem gap; from 48em each list row has a 9.5rem date column. CV entries use a 10.5rem date column from 40em, and CV sections a 15rem (17rem from 76em) heading column.

**The Ruled Grid Rule.** Every dated item aligns to a typed date column or a stacked stamp line above its title. New lists reuse the record row or the plain news row, not a new layout.

## Elevation & Depth

Flat by default. Depth is a hairline ring at rest and a deep, soft lift as a response to pointer or focus. The open mobile menu and the portrait carry the same lift; nothing else is raised. Dark shadows need more opacity than on a light ground to read.

### Shadow Vocabulary
- **Resting ring** (`box-shadow: 0 0 0 1px #36313e`): research tiles, record cards, the citation block.
- **Lift** (`box-shadow: 0 2px 4px rgb(0 0 0 / 0.3), 0 14px 30px rgb(8 4 14 / 0.55)`): a record on hover or focus, the open mobile menu, the portrait.

### Named Rules
**The One Lifted Card Rule.** Records rest flat and rise 3px only while pointed at or focused; tabs rise 4px on hover. Research tiles and recent rows never lift.

## Shapes

Panels (research tiles, record cards) have softly rounded corners (6px) and no top rule. Guide tabs are rounded at the top only (10px 10px 0 0) so they read as tabs standing out of the drawer; on phones the top row is fully rounded. Controls are gently rounded (4px buttons, 3px language chips and Upcoming mark, 6px menu panel). The portrait is a 4:5 photo with a 1px hairline edge. Icons are drawn line icons, one 1.6 stroke on a 20px grid.

## Components

### Buttons
- **Shape:** gently rounded (4px), 2px border matching the fill.
- **Primary:** guide-2 fill, white sans 600 at 0.95rem, padding 0.7rem 1.05rem, optional leading line icon. Used for the main contact action and the 404 return.
- **Hover / Focus:** fill and border shift to guide-4 over 200ms; focus is the 2px lavender outline offset 3px.
- **Quiet:** transparent with a quiet-border outline and heading-colour text; hover adds a 7% light wash and a lavender border.
- **Small:** 0.4rem 0.7rem padding, 1.5px border, 0.85rem; used quiet inside records (Copy citation, Read, Open).
- **Text link:** sans 600 with a trailing external icon, beside the buttons.

### Guide Tabs (signature)
Solid purple tabs in the four guide steps, rounded at the top, one white serif label each, no sub-line. Hover raises the tab 4px with the house ease. Shown on inner pages only.

### Recent Rows (home)
Plain rows, no box: a stamp line (date, kind, optional Upcoming mark), the title in ink (serif 600), the venue in faded ink, a 1px hairline between rows. Title hover turns link-glow with a lavender underline.

### Research Tiles
- **Corner Style:** 6px.
- **Background:** panel on the drawer, resting ring, no top rule.
- **Internal Padding:** clamp 1.5rem to 2.25rem vertical, clamp 1.35rem to 2.5rem horizontal.
- **Content:** serif title, body in faded ink at 1rem / 1.7 capped at 62ch. Links in ink with a 55% lavender underline; no bold words.
- **Behaviour:** a topic tab landing on a tile flashes it with mark wash for 1.6s.

### Record Cards (list and detail pages)
- **Corner Style:** 6px; panel background; resting ring.
- **Internal Padding:** 1rem 1.15rem 1.1rem; list rows 1.25rem 1.4rem 1.35rem.
- **Content order:** stamp line, record title, venue in faded ink, optional excerpt (3 lines) and small quiet actions.
- **Behaviour:** the whole card is the link target; hover or focus lifts it 3px with the lift shadow over 260ms, and focus draws the lavender outline around the card.
- **Detail page:** the same card full width (max 52rem), with the citation in a panel block and a Copy citation button.

### Navigation
Name in uppercase sans 600 (0.08em) at left on pressboard. From 60em the menu lies flat in the bar: 0.95rem sans links in pressboard light, current and hover marked with a 2px lavender underline; language codes set off by a hairline, the active one a light chip with pressboard text. Below 60em the menu is a disclosure button (hairline border, 4px) that opens a guide-1 panel with the lift shadow.

### Footer
Pressboard ground, full name in sans 600, email, ORCID and university profile as light links with line icons.

## Do's and Don'ts

### Do:
- **Do** keep the drawer dark (#1b1920) with panels one step lighter (#24212a) and a 1px hairline ring.
- **Do** set names, titles and running text in Source Serif 4, and dates, labels, navigation and buttons in Source Sans 3.
- **Do** type dates, kinds and short labels in Source Sans 3 600 uppercase at 0.78rem with 0.09em tracking and tabular numerals, in stamp lavender.
- **Do** let purple fill whole regions (pressboard, guide tabs, primary button) and use lavender as the only accent on the drawer.
- **Do** keep the home page spare: no topic tabs, recent items as plain rows, two actions.
- **Do** keep motion to the eased lift (cubic-bezier(0.16, 1, 0.3, 1), 200 to 260ms) of tabs and records, and remove it under reduced motion.

### Don't:
- **Don't** use red anywhere: no top rules, highlights, underlines or focus rings.
- **Don't** put bold highlight words into running text; links are the only marked words.
- **Don't** bring back a light or white drawer.
- **Don't** add sub-lines to the topic tabs or make them tall tiles.
- **Don't** set dates or labels in a typewriter or monospace face.
- **Don't** lift panels at rest or give them hard or offset shadows; the resting state is the hairline ring.
- **Don't** place a label above a headline as an eyebrow; stamp lines belong to records and stand alone as short section labels.
- **Don't** use emoji or glyph icons; icons are the drawn line set.
- **Don't** return to the sidebar-bio template or a headline over a row of feature cards.
