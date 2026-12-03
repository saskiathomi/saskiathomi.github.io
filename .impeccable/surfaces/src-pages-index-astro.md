---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home page (saskiathomi.ch, DE/EN/FR)

Scope: the front page and the shared shell (header, topic tabs, footer) every page inherits. Mode: Persuade.
Audience: academics and hiring committees, journalists, students, policymakers. Job: understand who she is and what she works on within seconds, see what is new, reach her. Proof: real publications, talks, roles; nothing invented.
Constraints: Astro rebuild, Markdown content collections, DE default at `/`, EN `/en/`, FR `/fr/`; news = newest talks + publications automatically, plus optional `news/` entries. Code-led (no image generation).
Unresolved: final mobile treatment of the tab row; whether the topic tabs link to topic pages or filtered lists.

## Direction contract

THESIS: The site is a card-catalogue drawer of her work: purple guide cards are the navigation and every publication, talk and news item is a dated, citable record. It refuses the academicpages sidebar-bio template and the headline-over-a-row-of-cards hero.

OWN-WORLD: Aubergine pressboard ground (#3d1a5b) with guide cards in four purple steps (#5b2484–#8b4bb4) owning whole regions; cool white drawer and record cards (#f6f5f8 / #fff), each record with one red ruled top line (#c8323c); dates, kinds and labels in violet stamp ink set in a typewriter mono; names and titles in a firm grotesk. Every record sits on one ruled grid; only one record is lifted at a time. Raises kept: purple owns areas (shader portal), one strict grid (signal bench), topic words very large (alphabet storm), one lifted thing (mezzotint).

STORY: The visitor sees her photo, name and one-line positioning, the four research topics, a short Currently list and the latest dated items, then either follows a topic tab, opens the full lists, or uses "Contact for talks & media".

FIRST VIEWPORT: Top bar on aubergine: name left, menu and DE·EN·FR right. Four topic guide tabs full width beneath it. The drawer below in three columns: framed portrait left (~300px), centre name at ~54px, positioning line, four Currently roles with dash markers, primary button "Contact for talks & media" plus CV; right column "Recent & Upcoming" with four dated record cards. Signature interaction: a record lifts when pointed at or focused and opens to its full citation with Copy citation. Motion: short eased lift of cards and tabs, nothing else; reduced motion removes it.

FORM: Card Catalogue, candidate 7 of 7 on the grounded list, refined in a follow-up round to layout A (photo + Recent & Upcoming) at the user's steer. seed:35480346714be51e

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
