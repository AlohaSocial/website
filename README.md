# Aloha Social Website

The website for [Aloha Social](https://github.com/AlohaSocial), a fully open-source social network for Nextcloud. It is a small static site built with [Hugo](https://gohugo.io) alone: no Node, no npm, no other build tools.

The site is in English (at the root), German (`/de/`), French (`/fr/`), Italian (`/it/`) and Spanish (`/es/`); a language menu in the header switches between them. Only the news page and its feed are English only.

The header links to Why Aloha Social?, Features, Well-being, Documentation (User guide, Admin guide), About Us (News, Contribute) and Apps & downloads (`/clients`; the old `/get-started` redirects there). The footer links to About Us, Contribute, News (`/news`: release notes, press releases and other news, English only, with an RSS feed at `/news/index.xml` that every page names in its `<head>`), Legal Notice, Privacy Policy, GDPR, Cookie Policy and Delete your account (`/delete-account`, with `/delete-data` for deleting part of an account; Google Play links to both).

## Stack

- **Generator:** Hugo 0.170 or newer. The standard edition is enough; you don't need extended.
- **Pages:** `content/`. Markdown pages use `layouts/markdown-page.html`; designed pages (home, why, features, clients, contribute, cli) have their own layouts.
- **Documentation:** the user and admin guides are built from `source/upstream/*.md` (synced from AlohaSocial/social) by `content/docs/_content.gotmpl`, and in the other languages from `source/<lang>/*.md` (translated here) by `content/docs/_content.<lang>.gotmpl`.
- **Languages:** English, German, French, Italian and Spanish, set up in `[languages]` in `hugo.toml`. Translated pages are `content/<name>.<lang>.md`, interface strings `i18n/<lang>.yaml`, data `data/reasons_<lang>.json` and `data/features_<lang>.json`. The user and admin guides have translations in `source/<lang>/`.
- **Navigation:** `menus.main` (header) and `menus.footer` (footer) of each language in `hugo.toml`.
- **Styling:** `assets/css/main.css`, compiled from Tailwind CSS 4 and committed. Hugo minifies and fingerprints it.
- **Fonts:** Fredoka, Public Sans and IBM Plex Mono, self-hosted from `static/fonts`.
- **Icons:** Lucide SVG paths in `data/icons.json`, rendered by `layouts/_partials/icon.html`.
- **JavaScript:** `assets/js/site.js`, built with Hugo's own `js.Build`. It drives the header, the mobile menu, the Documentation and About Us dropdowns and the theme switch.

## Development

```bash
hugo server     # http://localhost:1313
hugo --gc --minify   # the site in public/
```

## Project structure

```
content/         # home, why, features, wellbeing, clients, cli, contribute, docs/, news/ (English only), about + legal pages; translated twins as *.de.md, *.fr.md, *.it.md, *.es.md
i18n/            # en.yaml, de.yaml — interface strings for the templates
source/upstream/ # User-Guide.md, Admin.md — synced from AlohaSocial/social, never hand-edit
source/<lang>/   # the translations of those two guides (de, fr, it, es), edited here
data/            # site constants, icons, features, reasons (+ *_de/_fr/_it/_es.json translations)
layouts/
├── _markup/     # render hooks: links, images, tables
├── _partials/   # head, header, footer, logo, icon, toc-flatten, ui/*
└── …            # baseof, page layouts, 404, sitemap, robots
assets/          # css/main.css (compiled), js/site.js
static/          # brand assets, screenshots, fonts, favicons
tools/tailwind/  # Tailwind source of assets/css/main.css (only needed to add new utility classes)
```

## Deployment

aloha.social runs on its own web server (Apache with Ubuntu's defaults). `tools/build-server.sh` builds the site into `public/` (every page as `<name>/index.html`, leftovers of earlier builds removed) and checks that internal links end in a slash. Copy the contents of `public/` into the server's document root and delete what is no longer there (`rsync --delete`).

`.github/workflows/ci.yml` builds the site on every pull request (warnings fail the build).

## License

AGPL-3.0-or-later. See [AlohaSocial/social](https://github.com/AlohaSocial/social) for the main application.
