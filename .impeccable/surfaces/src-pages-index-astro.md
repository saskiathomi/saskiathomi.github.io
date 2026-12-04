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
Unresolved: whether the dark ground stays long term (the owner kept it "for now").

## Direction contract

THESIS: The site is an open ledger of her work: one continuous dark page where typography, spacing and hairlines carry the structure and every publication, talk and news item is a dated row. It refuses containers (the earlier pressboard frame, guide tabs, record cards and tiles), the academicpages sidebar-bio template and the headline-over-a-row-of-cards hero.

OWN-WORLD: A single violet-tinged near-black ground (#1b1920) from top to bottom, bracketed in the purple of the feminist movement: a 5px movement-purple band (#6a2c91) across the top edge and a full-width aubergine footer (#3d1a5b). Between them purple appears only as marks: a 2rem by 3px violet section mark (#8b4bb4) above every section heading, lavender (#c6a2e6) dates and labels, a 2px violet line drawn beside a row on hover or focus, and the one solid primary button. Source Serif 4 reads, Source Sans 3 operates; no red, no monospace, no eyebrows, no bold highlight words.

STORY: The visitor sees her photo, name and one-line positioning, a short Currently list and the latest dated items, then either opens the full lists through the menu, or uses "Contact for talks & media"; the About text follows below.

FIRST VIEWPORT: Purple band at the top edge, then the bar on the dark ground: name left, menu and DE/EN/FR right. Below, from 76em, three columns: the portrait (17rem, unframed, no shadow), the name at display size with the positioning line, Currently with lavender dashes and the two actions (primary "Contact for talks & media", quiet CV, ORCID link); right, "Recent & Upcoming" as four plain rows on hairlines. Signature interaction across the site: pointing at a list row draws a violet line down its left edge in the gutter and turns its title lavender; a targeted research topic's section mark stretches and brightens. Motion: short drawn lines and colour shifts with the house ease; reduced motion removes it.

FORM: The Open Ledger, a revision of the original Card Catalogue build at the owner's request ("remove the box-like look, make it cleaner and continuous, find a different way to bring in the purple"; dark background kept for now). seed:35480346714be51e

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
