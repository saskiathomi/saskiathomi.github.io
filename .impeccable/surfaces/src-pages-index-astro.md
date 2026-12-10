---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home page (saskiathomi.ch, DE/EN/FR)

Scope: the front page and the shared shell (top band, bar, footer) every page inherits. Mode: Persuade.
Audience: academics and hiring committees, journalists, students, policymakers. Job: understand who she is and what she works on within seconds, see what is new, reach her. Proof: real publications, talks, roles; nothing invented.
Constraints: Astro rebuild, Markdown content collections, DE default at `/`, EN `/en/`, FR `/fr/`; news = newest talks + publications automatically, plus optional `news/` entries. Code-led (no image generation).
Resolved (December 2026): the owner asked for a light background; the ground is now warm paper (#fcfbf9).

## Direction contract

THESIS: The site is an open ledger of her work: one continuous light page where typography, spacing and hairlines carry the structure and every publication, talk and news item is a dated row. It refuses containers (the earlier pressboard frame, guide tabs, record cards and tiles), the academicpages sidebar-bio template and the headline-over-a-row-of-cards hero.

OWN-WORLD: A single warm paper ground (#fcfbf9) from top to bottom, bracketed in the purple of the feminist movement: a 5px movement-purple band (#6a2c91) across the top edge and a full-width aubergine footer (#3d1a5b). Between them purple appears only as marks: a 2rem by 3px violet section mark (#8b4bb4) above every section heading, movement-purple ink for labels, upcoming dates and actions, a 2px violet line drawn beside a row on hover or focus, and the one solid primary button. Source Serif 4 reads, Source Sans 3 operates; no red, no monospace, no eyebrows, no bold highlight words.

STORY: The visitor sees her photo, name and one-line positioning, a short Currently list, "Contact for talks & media" and "About me", then below it what is coming up and what just happened (Upcoming, then Recent, newest first). The long About text has its own page (/about/), first in the menu; the owner found the home page too busy with it.

FIRST VIEWPORT: Purple band at the top edge, then the bar on the paper: name left, menu and DE/EN/FR right. Below, two columns: the portrait (17rem, unframed, no shadow) with the profile links under it, and the name at display size with the positioning line, Currently with purple dashes, the primary "Contact for talks & media" and the "About me" text action. The Upcoming and Recent groups follow below the introduction, headings in the portrait column, rows to the right edge. Signature interaction across the site: pointing at a list row draws a violet line down its left edge in the gutter and turns its title lavender; a targeted research topic's section mark stretches and brightens. Motion: short drawn lines and colour shifts with the house ease; reduced motion removes it.

FORM: The Open Ledger, a revision of the original Card Catalogue build at the owner's request ("remove the box-like look, make it cleaner and continuous, find a different way to bring in the purple"; dark background kept for now). seed:35480346714be51e

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
