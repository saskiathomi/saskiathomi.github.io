# saskiathomi.ch

The personal website of Dr. Saskia Thomi, built with [Astro](https://astro.build) and
deployed to GitHub Pages automatically on every push to `master`.

## Editing content

Everything you normally change is a Markdown file under `src/content/`. You can edit
them directly on GitHub (pencil icon → "Commit changes"); the site rebuilds in a
minute or two.

| What | Where | One file per |
|---|---|---|
| Publications | `src/content/publications/` | publication, named `YYYY-MM-DD-title.md` |
| Talks | `src/content/talks/` | talk |
| Teaching | `src/content/teaching/` | course or lecture |
| Media | `src/content/media/` | interview, podcast, blog post |
| Other news for the home page | `src/content/news/` | item (see the README there) |
| Front page (`home.md`), About me (`about.md`), research page, CV | `src/content/pages/de|en|fr/` | page and language |

**To add a talk**, copy an existing file in `src/content/talks/`, rename it, and change
the fields. It appears on the Talks page, in the CV, and (if it is among the newest
items) on the front page. The front page shows two short lists, newest first:
everything with a future date under "Upcoming", then the four most recent items under
"Recent". The same goes for publications and media.

Dates are always shown as month and year ("October 2026"); the day is never shown, so
`YYYY-MM-01` is fine when the exact day is unknown. A date on 1 or 2 January shows the
year alone ("2024"): use `YYYY-01-01` when only the year is known.

Publications, talks, teaching and media are written once, in their original language,
and appear in all three language versions. The front page, the About me page, the
research page and the CV exist once per language in `src/content/pages/`. The front
page's short texts (tagline and the "Currently" list) are at the top of `home.md`; the
long introduction is in `about.md`.

If a file has a mistake (a missing title, a malformed date), the build stops and the
GitHub Actions log names the file and the field.

### Other things you may want to change

- **Photo:** replace `src/assets/portrait.jpg` (portrait format works best).
- **Email, ORCID, LinkedIn, university profile, the four research topics (the links at the top of the research page):** `src/site.ts`.
- **Contact form:** messages from the "Contact for talks & media" form (`/contact/`) are forwarded by the free service FormSubmit to the email in `src/site.ts` (`form`). The very first message triggers an activation email from FormSubmit to that address; click its link once, and from then on messages arrive like ordinary email. To change the receiving address, change `form` (and activate again).
- **Menu labels and other short interface words (DE/EN/FR):** `src/i18n.ts`.
- **Colours and typography:** `src/styles/global.css`.

## Working locally

Requires Node 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321, updates as you save
npm run build    # production build into dist/
```

## Deployment

`.github/workflows/pages.yml` builds and deploys on every push to `master`.
In the repository settings, Pages → Source must be **GitHub Actions**.
