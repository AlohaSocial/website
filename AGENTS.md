# Repository conventions

Marketing and documentation site for **Aloha Social** (aloha.social). Fully
static: **Hugo** renders `public/`, a Node pipeline turns the upstream docs into
Hugo pages and Tailwind compiles one stylesheet. Source:
https://github.com/AlohaSocial/website (branch `main`).

## Commands

| Command | What it does |
|---|---|
| `npm run docs` | Regenerates doc pages and `data/docs.json` from `content-src/` |
| `npm run css` | Compiles `assets/css/input.css` → `assets/css/site.css` (Tailwind 4 CLI) |
| `npm run dev` | `hugo server` on port 3000 (runs `docs` + `css` first) |
| `npm run build` | Hugo build into `public/` (runs `docs` + `css` first) |
| `npm run check` | Internal link/asset check over `public/` |
| `npm test` | `npm run build && npm run check` |

**Verification loop for every change:** edit → `npm run build` → `npm run check`
→ commit → push. Do not push without a green build.

## Content architecture

- `content-src/pages/*.md` — hand-written site pages. Frontmatter: `path`,
  `title`, `description`, optional `group`. The `path` becomes the route.
- `content-src/upstream/*.md` — synced docs from `AlohaSocial/social`.
  **Never hand-edit**; changes are overwritten on the next sync.
- `scripts/build-docs.mjs` splits the upstream docs into one page per topic,
  rewrites cross-document anchors and writes `content/docs/*.html` plus
  `data/docs.json` (groups, categories, prev/next, table of contents). It also
  writes the hand-written `content-src/pages` pages to `content/*.html`.
- Generated files are listed in `data/generated-content.json`; the pipeline
  deletes exactly what it wrote last time and nothing else.
- `content/*.html` without a manifest entry are hand-authored Hugo pages that
  pick a template through `layout:` (e.g. `install`, `clients`, `why`).
- `data/features.json`, `data/reasons.json`, `data/servers.json`,
  `data/site-pages.json` — the content the marketing pages and the search index
  are built from. Edit the JSON, not a component.
- `layouts/index.json` composes `/search-index.json` from those data files.

## Adding a page

1. A prose page: `content-src/pages/<name>.md` with `path: /<name>`, then add
   `content/<name>.html` carrying only frontmatter and `layout: <name>` when the
   page needs a bespoke template (`layouts/<name>.html`).
2. Link it in `layouts/partials/footer.html` and in
   `content-src/pages/sitemap-page.md`.
3. `npm run build` — Hugo's sitemap picks every page up; no route lists exist.

## House style

- **Native apps (Android/Apple) are written in the present tense as available
  and working** — this is an explicit editorial decision, do not "correct" it to
  future tense based on upstream READMEs that say "not released".
- Branding is **Aloha Social** / **your Aloha**; upstream docs still contain
  "Nextcloud Social" wording — replace on the site, keep upstream files untouched.
- No new dependencies unless unavoidable (search is hand-rolled on purpose).
- External sources: raw READMEs from `AlohaSocial/{social,Android,Apple}` on GitHub.

## Design system

- Tailwind 4 tokens via `@theme inline` in `assets/css/input.css`: `canvas`,
  `surface`, `surface-2`, `ink`, `ink-strong`, `muted`, `line`, `coral`,
  `coral-soft`, `sea`, `sand`, `deepsea`.
- Utility classes: `btn btn-primary/outline/quiet/sea`, `card`, `eyebrow`,
  `pill`, `segmented`, `md-prose`.
- Typography is self-hosted from `static/fonts`; never load a font from a
  third-party origin.
- Shared partials in `layouts/partials/`: `page-header.html`,
  `screenshot.html`, `checklist.html`, `cta-band.html`, `related-pages.html`,
  `icon.html`. Icons are inline SVG paths in `icon.html` — no icon dependency.
- Interaction (`assets/js/site.js`, `assets/js/search.js`) is vanilla
  JavaScript, progressive enhancement only.

## Git

- Plain imperative commit subjects, no conventional-commit prefix (e.g.
  `Add a native command-palette search across the whole site`).
- Commit and push to `main` after a green verification loop when a task is
  finished; include regenerated `content/docs/` and `data/docs.json` in the
  same commit.
