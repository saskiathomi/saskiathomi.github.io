---
name: Saskia Thomi
description: One continuous, open light page of a researcher's work, bracketed in the purple of the feminist movement.
colors:
  guide-2: "#6a2c91"
  pressboard: "#3d1a5b"
  rule: "#8b4bb4"
  guide-1: "#5b2484"
  guide-3: "#74339c"
  guide-4: "#7d3aa6"
  stamp: "#6a2c91"
  link-hover: "#3d1a5b"
  ground: "#fcfbf9"
  card: "#f1edf3"
  heading: "#20132e"
  ink: "#241f2b"
  ink-2: "#5f5769"
  line: "#e4dfe9"
  quiet-border: "#bdb3c8"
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
    fontSize: "clamp(1.35rem, 2.2vw, 1.7rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  record-title:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.15rem"
    fontWeight: 600
    lineHeight: 1.3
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
  menu: "6px"
spacing:
  gutter: "clamp(1rem, 3.6vw, 3.5rem)"
  shell: "86rem"
  rail: "17rem"
  measure: "68ch"
  row-gap: "clamp(1.25rem, 2vw, 1.6rem)"
  record-gap: "clamp(1.9rem, 3vw, 2.4rem)"
  section-gap: "clamp(3rem, 6vw, 4.5rem)"
  date-column: "8rem"
  cv-date-column: "10.5rem"
components:
  top-band:
    backgroundColor: "{colors.guide-2}"
    height: "5px"
    width: "100%"
  footer:
    backgroundColor: "{colors.pressboard}"
    textColor: "{colors.on-dark}"
    typography: "{typography.interface}"
    padding: "clamp(2.25rem, 4vw, 3rem) clamp(1rem, 3.6vw, 3.5rem) clamp(2.5rem, 5vw, 3.5rem)"
  section-mark:
    backgroundColor: "{colors.rule}"
    width: "2rem"
    height: "3px"
  section-mark-target:
    backgroundColor: "{colors.stamp}"
    width: "5rem"
    height: "3px"
  record-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.record-title}"
    gap: "{spacing.record-gap}"
  record-row-hover:
    textColor: "{colors.stamp}"
  row-hover-line:
    backgroundColor: "{colors.rule}"
    width: "2px"
  stamp:
    textColor: "{colors.stamp}"
    typography: "{typography.label}"
  date:
    textColor: "{colors.ink-2}"
    typography: "sans 400 0.92rem/1.45, tabular numerals, sentence case"
  upcoming-mark:
    textColor: "{colors.stamp}"
    typography: "sans 600, inherits the date line's size; no border"
  text-action:
    textColor: "{colors.stamp}"
    typography: "sans 600 0.85rem"
    hoverTextColor: "{colors.link-hover}"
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
  topic-index-link:
    textColor: "{colors.ink}"
    typography: "{typography.interface}"
    padding: "0.3rem 0"
  language-chip-active:
    backgroundColor: "{colors.pressboard}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.45rem 0.5rem"
  mobile-menu:
    backgroundColor: "{colors.guide-1}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.menu}"
    padding: "1rem 1.25rem"
---

# Design System: Saskia Thomi

## Overview

**Creative North Star: "The Open Ledger"**

The site is one continuous, open light page, read top to bottom like a well-set ledger of a scholar's work. There are no containers: no frame, no inset surface, no cards, no tiles, no panels. Typography, spacing and 1px hairlines carry all of the structure. The ground is a warm off-white paper (it was a near-black until December 2026, when the owner asked for a light background), so the text reads like a printed page and the purple of the feminist movement reads as deep ink wherever it appears.

Purple brackets the page rather than boxing it. A thin band of movement purple runs across the top edge, a full-width aubergine footer closes the bottom, and in between purple appears only as small, exact marks: a short rule above every section heading, a line that draws down beside a row when it is pointed at, purple labels and upcoming dates, and the one solid primary button. The voice is scholarly rather than corporate: a book serif for everything a person reads, a plain sans for dates and controls.

Density is moderate and unhurried. Records are plain rows grouped by space alone, with a quiet date column; long text sits in a single 68ch measure. Confirmed rejections: the box-like look (pressboard frame around an inset drawer, guide tabs, record cards, research tiles, panels, lift shadows); the academicpages sidebar-bio template; the headline over a row of feature cards; red anywhere; bold highlight words in running text; a typewriter or monospace face for dates; eyebrow labels over headlines.

**Key Characteristics:**
- One continuous light ground (paper) from top band to footer; nothing is boxed.
- Purple as brackets and marks: a 5px top band, an aubergine footer, a 2rem section mark, purple ink, the primary button.
- Source Serif 4 reads; Source Sans 3 operates.
- Records are plain rows with no separators, grouped by space alone, with a quiet date column in faded ink.
- Motion is small and drawn: a line grows, a mark stretches, a title changes colour.

## Colors

A warm paper page bracketed by movement purple, with movement purple as the single accent ink on the ground and no red.

### Primary
- **Movement Purple** (guide-2): the 5px band across the top edge of every page and the fill of the primary button. The brightest solid purple on the page and the rarest.
- **Aubergine Pressboard** (pressboard): the full-width footer ground, and the fill of the active language chip in the bar. Closes the page as one solid field.
- **Section Rule Violet** (rule): the short section mark above every section heading and the 2px line that draws beside a list row on hover or focus. Purple as a line, never as a fill.

### Secondary
- **Stamp** (stamp, now movement purple #6a2c91; it was lavender on the dark ground): the one accent ink on the paper. The short label Currently; list markers and the Currently dashes; upcoming dates on the home page and the Upcoming mark on list pages; the text actions (Copy citation, Full text, Open, About me); the focus ring; the nav hover/current underline; a hovered row's title; the topic-index arrows; link underlines at 40% opacity in research and About text. The targeted section mark turns this colour.
- **Guide Purples** (guide-1, guide-3, guide-4): supporting steps of the movement purple, each with one job. guide-1 fills the open mobile menu; guide-3 is the text-selection fill and the scrollbar thumb; guide-4 is the primary button's hover fill.

### Neutral
- **Paper** (ground): the single page ground behind everything between the top band and the footer, and the browser theme colour. Form fields alone sit on white, so they read as fields.
- **Placeholder** (card): one step lighter than the ground; only the skip link and the portrait's backdrop while it loads. Never a content surface.
- **Heading Aubergine-Black** (heading): page titles, the name, the brand, section and group headings, quiet-button text.
- **Ink** (ink) and **Faded Ink** (ink-2): body text, record titles and in-text links; secondary text (venues, excerpts, notes, CV sub-lines, the citation).
- **Link Glow** (link-hover): link text on hover.
- **Hairline** (line): above Currently, around the citation, and between the language codes and the menu. Between CV entries it runs at 60% (mixed into the ground). Never between rows on the list pages or the home rows.
- **Quiet Border** (quiet-border): the outline of the quiet button.
- **Pressboard Light** (on-dark), **Pressboard Muted** (on-dark-2), **Focus Lilac** (focus-on-dark): text and the focus ring on purple: the footer and the open mobile menu. The bar itself sits on the paper and uses ink.

### Named Rules
**The No Containers Rule.** Nothing on the page sits in a box. No background fills behind content, no rings, no rounded panels, no lift shadows; structure comes from type, space and 1px hairlines. The only filled regions are the top band, the footer, buttons, chips and the mobile menu.

**The Purple Brackets Rule.** Solid purple appears at the edges of the page (the 5px top band and the footer) and in the primary button. Between them, purple is a line or ink: the section mark, the row line, purple stamps. Never a tinted panel or a gradient.

**The One Accent Rule.** On the paper the only accent is movement purple ink (stamp). No red, no second accent colour; emphasis comes from weight, size and the heading tint.

## Typography

**Display Font:** Source Serif 4 Variable (with Georgia, serif)
**Body Font:** Source Serif 4 Variable (with Georgia, serif)
**Label / Interface Font:** Source Sans 3 (with system-ui, sans-serif)

**Character:** A law-journal pairing. The serif carries every name, title and sentence with the authority of a printed journal, and its optical sizing keeps the large headings refined and the small text sturdy. The matching sans handles facts and controls, so dates and buttons read as interface, not prose.

### Hierarchy
- **Display** (serif 700, clamp 2rem to 3.5rem, line-height 1.02, -0.015em): her name on the home page.
- **Headline** (serif 700, clamp 2.25rem to 3.75rem, 1.15, -0.015em): page titles. Detail-page titles use serif 600 at clamp 1.6rem to 2.4rem, -0.02em.
- **Title** (serif 600, clamp 1.35rem to 1.7rem, 1.25, -0.015em): research topic and long-form section headings. CV section and About headings 1.5rem; publication group titles 1.35rem. Every one carries the section mark above it.
- **Record title** (serif 600, 1.15rem, 1.3, -0.005em): titles on list rows; 1.05rem / 1.35 in the home page's recent rows.
- **Lead** (serif 400, clamp 1.15rem to 1.35rem, 1.45, pretty wrapping, no measure cap): the positioning on the home page, running across the intro column and broken after its dash: the fields on the first line, the focus ("with a focus on …") on the second.
- **Body** (serif 400, 1.0625rem, 1.65): running text, capped at 68ch. Secondary lines 0.9 to 0.97rem in faded ink.
- **Interface** (sans 600, 0.95rem, 1.2): buttons, text links, the topic index, the back link, menu links (400), footer. The brand, "Dr. Saskia Thomi", is the serif at 600, clamp 1.25rem to 1.5rem.
- **Date** (sans 400, 0.92rem, sentence case, tabular numerals, faded ink): every date on the site, and the kind that follows it on detail pages and home rows ("September 2026 · Referat"). Month and year only, the month written out in full; a placeholder date on 1 or 2 January shows the year alone.
- **Label** (sans 600, 0.78rem, 0.09em, uppercase): only the short standalone label Currently (and the contact page's email label). Language codes 0.85rem, 0.08em.

### Named Rules
**The Serif Reads, the Sans Operates Rule.** Everything a visitor reads as language is the serif. Dates, kinds, labels, navigation, buttons, the topic index and the footer are the sans.

**The No Highlight Rule.** Running text carries no bold highlight words; `strong` renders at the surrounding weight. Links are the only marked words in a paragraph.

## Layout

One continuous column on the page ground. The shell is centred and capped at 86rem with a fluid gutter (clamp 1rem to 3.5rem); content runs to the shell's right edge, page headers and detail-page headings included. From 64em the CV and contact pages use the rail: a 15rem label column (17rem from 76em, the portrait's width, so every page shares one left line) beside a content column that fills the rest of the shell. The rail sticks to the top while the content scrolls. Measures are set on the text itself, never by capping the page, so nothing looks cut off short of the shell. Running text, research topics and the about text hold a 68ch measure. Pages open with clamp 2rem to 4rem of space above the title and close with clamp 4rem to 6.5rem before the footer.

Vertical rhythm: rows breathe on a fluid row gap (clamp 1.25rem to 1.6rem); sections and groups are separated by a larger section gap (clamp 3rem to 4.5rem) and the section mark, never by boxes.

Lists: records stack as rows with no separators, held apart by the record gap (clamp 1.9rem to 2.4rem), far more than the 0.2 to 0.7rem inside a record. From 48em each row splits into an 8rem date column, set on the title's first baseline, and the record, whose title, venue, excerpt and actions run to the right edge of the shell. Talks, publications, teaching and media keep the old site's structure: on publications the group title with its section mark is the only divider, 1.6rem above its first row.

Research: the page title with a wrapping topic index under it, then the topic sections; from 64em the topics sit in two columns across the full width (no boxes), each with its section mark.

CV: each section is a heading above its entries on narrow screens; from 64em a 15rem heading column (17rem from 76em) beside the entries. Entries use a 10.5rem date column from 40em.

Home: kept short on purpose. On phones a small portrait (6.5rem) beside the name, then the intro. Directly under the portrait sit the profile links (CV, ORCID, Unifr profile): a row under the name on phones, a stacked list under the photo from 40em. From 40em the portrait takes its own column (11rem, 15rem from 64em, 17rem from 76em), cropped 5:6 (the source photo's full width) so the photo and its links end about level with the introduction; the name's capitals start level with the photo's top edge (text-box trim), and the tagline, Currently and the actions follow directly beneath it (the contact button and an "About me" text action). Below the introduction come the news groups, Upcoming then Recent, each laid out like a CV section: the heading with its section mark in the portrait's column from 64em, plain record rows running to the right edge. The long introduction lives on its own About me page (/about/): page title, then the rail with the portrait and the prose at 68ch, closing with the contact button.

Breakpoints: 40em, 48em, 64em, 70em (menu flattens into the bar; seven items since About me was added), 76em.

**The Full Width Rule.** List entries (records, recent rows, CV entries) run to the right edge of the shell. A measure belongs only to running prose: 68ch for research topics and About, 56rem (about 100 characters) for the detail-page body; never cap an entry's text column, because a narrow column beside empty space reads as text cut off at random.

**The Quiet Rows Rule.** Every dated item aligns to a date column or a date line above its title. On the list pages rows are held apart by space alone, with no hairlines; dates are references in faded ink, never labels. New lists reuse the record row or the plain recent row, not a new layout and never a card.

## Elevation & Depth

Flat. The page has no resting shadows and no lifted surfaces; depth is replaced by hairlines and the contrast between the paper and the solid purple edges. The single exception is the open mobile menu, a floating disclosure panel that needs a shadow to separate from the page beneath it.

### Shadow Vocabulary
- **Menu float** (`box-shadow: 0 2px 4px rgb(32 19 46 / 0.12), 0 14px 30px rgb(32 19 46 / 0.22)`): the open mobile menu panel only.

### Named Rules
**The Nothing Lifts Rule.** No row, image or section rises on hover. Interaction is drawn, not lifted: a line grows, a mark stretches, a colour shifts.

## Shapes

The page's form language is lines, not shapes. Hairlines are 1px; the section mark is a flat 2rem by 3px bar; the row line is 2px wide; the top band is 5px. Corners appear only on controls: gently rounded buttons and the menu disclosure (4px), language chips and the Upcoming mark (3px), the mobile menu panel (6px), focus outlines (2px). The portrait is a square-cornered 4:5 photo with no frame and no shadow. Icons are drawn line icons, one 1.6 stroke on a 20px grid (arrow, external, mail, copy, menu, send). The profile links use a separate set of solid marks on soft tiles (see Profile Links).

## Components

### Top Band and Footer (the purple brackets)
- **Top band:** a 5px solid movement-purple border across the full top edge of the page, above the bar.
- **Footer:** full-width aubergine ground, full name in sans 600, email, ORCID and university profile as light links with line icons; hover goes to white.

### Section Mark (signature)
A short flat bar of section-rule violet (2rem by 3px, 0.85rem above the heading) above every section heading: publication group titles, research topics, CV sections, About, and prose h2. When a research topic is reached from the topic index, its mark stretches to 5rem and turns stamp purple over 600ms with the house ease.

### Record Rows (list pages)
- **Form:** plain rows, no background, no separators; the record gap between rows.
- **Content order:** date in faded ink (with a purple Upcoming line beneath it on future talks), then title in ink (pretty wrapping, not balanced, so it fills the column like the lines below), venue in faded ink at 0.9rem, an optional excerpt clamped to three lines at 82% ink, a step brighter than the venue so the two do not merge, and text actions: sans 600 purple links with line icons, no border, underlined on hover.
- **Behaviour:** the whole row is the link target. On hover or focus a 2px section-rule line draws down the row's left edge in the gutter (320ms, top to bottom) and the title turns purple; keyboard focus also draws the purple outline around the row. Reduced motion shows the line without the draw.

### News Groups (home)
Two groups below the introduction, newest first throughout: **Upcoming** (every item with a date from today on, up to six) and **Recent** (the four latest past items). A group with nothing in it is left out. Each group is a section heading with its mark (in the portrait column from 64em) beside record rows: the date column holds the date and, below it, the kind (Talk, Publication, Media, News) in faded ink; on phones they share one line above the title ("November 2026 · Talk"). The two groups differ only by their headings and by the upcoming dates, which are set sans 600 in movement purple; recent dates stay faded ink. Rows behave like the list pages (whole row is the link, drawn line on hover).

### Topic Index (research)
A wrapping row of text links under the research page title: sans 600 at 0.95rem in ink, each led by a purple arrow icon pointing down. Hover turns the label purple. Shown on the Research page only.

### Profile Links (home)
University of Fribourg (Universität Freiburg, Université de Fribourg), LinkedIn, ORCID and CV, in that order, directly under the portrait: a stacked list from 40em, a 2 by 2 grid on phones. Labels are sans 600 at 0.95rem in ink. Each leads with a mark (`ProfileMark.astro`): a solid purple glyph (a classical building, LinkedIn "in", ORCID "iD", a résumé sheet with a person) on a soft tile, 1.9rem square, 6px corners, stamp mixed 11% into the ground. Hovering the link fills the tile with stamp purple, turns the glyph white and the label deep aubergine. No external-link icon: the marks already say where each one goes. These marks are the one place a filled glyph appears; everything else uses the drawn line icons.

### Contact Form (/contact/)
Page title and a serif lead (54ch), then the rail: on wide screens a stamp label and the plain email address on the left, the form at 40rem on the right; on phones the email follows the form. Labels are sans 600 at 0.88rem in faded ink; inputs and the textarea are white with a 1px quiet border (#bdb3c8) and 4px corners, typed text in the serif. Hover darkens the border; focus draws the purple outline and border; a field left invalid gets a 2px dashed purple border (never red). The topic is a row of native radios with a guide-4 accent. The primary button sends (with a send icon) and reads "Sending …" while disabled. Success replaces the form with a section heading and a back link; a failed send keeps the input and shows the error with a purple dash and the email as a fallback. Delivery goes through FormSubmit (`site.form`), so no mail client opens.

### Buttons
- **Shape:** gently rounded (4px), 2px border matching the fill.
- **Primary:** movement-purple fill, white sans 600 at 0.95rem, padding 0.7rem 1.05rem, optional leading line icon. Used for the main contact action (which opens the contact form), sending the form, and the 404 return.
- **Hover / Focus:** fill and border shift to guide-4 over 200ms; focus is the 2px purple outline offset 3px (lilac on the footer and mobile menu).
- **Quiet:** transparent with a quiet-border outline and heading-colour text; hover adds a 6% purple wash and a purple border.
- **Small:** 0.4rem 0.7rem padding, 1.5px border, 0.85rem; used quiet on the detail page (Copy citation, Read, Open). List rows use text actions instead.

### Detail Page
Full width, with only the body text held to a measure (56rem, about 100 characters, wider than the site's 68ch so it sits close to the full-width title): date line (date · kind), the title (pretty wrapping, not balanced), the venue in faded ink, prose at 56rem, then the citation as plain faded text between two hairlines (no panel), small quiet actions, and a back link in sans 600 with a reversed arrow.

### Navigation
"Dr. Saskia Thomi" in serif 600 (clamp 1.25rem to 1.5rem, heading colour) at left. Menu order: About me, Current Research, Publications, Talks, Teaching, Media, CV. From 70em the menu lies flat in the bar: 0.95rem sans links in ink, current and hover marked with a 2px purple underline; language codes in faded ink set off by a hairline, the active one an aubergine chip with white text. Below 70em the menu is a disclosure button (quiet-border outline, 4px) that opens a guide-1 panel with pressboard-light text and the menu float shadow.

## Do's and Don'ts

### Do:
- **Do** keep one continuous paper ground (#fcfbf9) from the top band to the footer, with structure carried by type, space and 1px hairlines (#e4dfe9).
- **Do** bring in purple as brackets and marks: the 5px top band, the aubergine footer, the 2rem by 3px section mark above every section heading, purple labels and upcoming dates, and the primary button.
- **Do** set names, titles and running text in Source Serif 4, and dates, labels, navigation and buttons in Source Sans 3.
- **Do** set dates in Source Sans 3 400 at 0.92rem, sentence case, tabular numerals, in faded ink: month written out and year, never the day. Keep the uppercase purple label for the short standalone label Currently only.
- **Do** answer hover and focus on a row with the drawn 2px line in the gutter and a purple title, never with a box.
- **Do** keep motion short and drawn (cubic-bezier(0.16, 1, 0.3, 1); 200ms colour, 320ms row line, 600ms section mark) and remove it under reduced motion.

### Don't:
- **Don't** put content in cards, tiles, panels or framed regions: no background fill, ring, radius or shadow behind records, research topics or the citation.
- **Don't** bring back the pressboard frame around an inset drawer or purple guide tabs.
- **Don't** fill areas of the ground with tinted purple or gradients; purple is a band, a footer, a line, ink or the primary button.
- **Don't** use red anywhere: no rules, highlights, underlines or focus rings.
- **Don't** put bold highlight words into running text; links are the only marked words.
- **Don't** set dates or labels in a typewriter or monospace face.
- **Don't** place a label above a headline as an eyebrow; the uppercase label stands alone, only as the short section label Currently.
- **Don't** use emoji or glyph icons; icons are the drawn line set.
- **Don't** return to the sidebar-bio template or a headline over a row of feature cards.
- **Don't** put the long introduction back on the home page; it lives on About me, and the home page stays short.
