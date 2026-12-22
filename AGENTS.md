# Repository conventions

Website for **Aloha Social** (aloha.social), built with Hugo and nothing else. `hugo` writes the site to `public/`. That includes `sitemap.xml` and `robots.txt`, each rendered from a template in `layouts/`. The project has no Node, npm or package files; do not add any.

## Commands

| Command | What it does |
|---|---|
| `hugo server` | Dev server at http://localhost:1313 |
| `hugo --gc --minify --panicOnWarning` | The full build, as CI runs it |
| `tools/build-server.sh` | The build for aloha.social's Apache server: every page as `<name>/index.html` in `public/` |

**Verification loop for every change:**
1. Edit.
2. `hugo --gc --minify --panicOnWarning`.
3. Look at the changed pages in light and dark mode, at desktop and phone width.
4. Commit, then push.

Do not push without a clean build.

## Languages

The site is in **English** (default, at the root: `/why`) and **German** (under `/de/`: `/de/why`). Both are set up in `[languages]` in `hugo.toml`, each with its own title, tagline, description and menus.

- **Every new visible string needs both languages.** Template text goes into `i18n/en.yaml` and `i18n/de.yaml` and is rendered with `T "key"` (placeholders: `T "key" (dict "Count" 3)`). That includes `aria-label`, `alt`, `title` and JSON-LD text.
- **German pages are twins by filename:** `content/why.md` and `content/why.de.md`, `content/features/_index.de.md`, `content/docs/_index.de.md`. Front-matter keys stay the same; only the values are translated. A page set with `url:` needs the prefix in German (`url: /de/features.html`).
- **Data files:** `data/reasons_de.json` and `data/features_de.json` have the same structure as `reasons.json` and `features.json` (same ids, slugs and numbers). Templates read them with `partial "lang-data.html" "reasons"`, which takes `<name>_<lang>` when it exists and the English file otherwise. Keep both in step when a reason or feature changes.
- **Links:** in templates, use `relLangURL "/why"` (gives `/why` or `/de/why`); in German content and data, write `/de/…`. The user and admin guides exist in both languages (`/docs/user`, `/de/docs/user`); German text links to the German guides. Links to other upstream documents on GitHub stay English, and German text marks those "(Englisch)" or "(EN)".
- **The feature pages** are built for both languages by `content/features/_content.gotmpl` (`.EnableAllLanguages`), from the data file of each language. The guides have one adapter per language: `content/docs/_content.gotmpl` (English) and `content/docs/_content.de.gotmpl` (German).
- **Language switch:** a small pill next to the theme button (from `sm`) and a row at the end of the mobile menu. It goes to the same page in the other language (`.Translations`), or to the other language's home when there is none (`_partials/lang-target.html`). `head.html` adds `hreflang` links (with `x-default` for English), `baseof.html` sets `<html lang>`, and `/sitemap.xml` lists the pages of both languages.
- **German style:** informal "du", short sentences, "Beiträge" for posts, Timeline, Feed and Shorts as they are, "dein Server" / "dein Workspace". Legal references in German notation (§ 18 Abs. 2 MStV, Art. 6 Abs. 1 lit. f DSGVO).
- **Width:** German labels are longer. The German header uses "Doku" for Documentation so that it fits at 1280px; check new labels at 1280px and on a 320px phone.

## Hugo versions

The site builds with Hugo 0.154 (Ubuntu's package on devel) up to the current release (CI: 0.170.1 with `--panicOnWarning`). Keep it that way:

- Read data files only through `(partial "data.html" .)`, and the language sites only through `(partial "sites.html" .)`; never `hugo.Data`, `site.Data`, `hugo.Sites` or `site.Sites` directly (the old ones are deprecated, the new ones missing before 0.156). Not `partialCached` for these: Hugo 0.154 deadlocks. Content adapters inline the same `ge hugo.Version "0.156.0"` check.
- One `return` per partial (Hugo before 0.155 allows no more).
- No `Language.Label` or `Language.Locale` (0.158+): use `.Language.Params.label` and `.Language.Params.ogLocale` from `hugo.toml`.
- Test a change with both: `hugo` on devel (0.154) and `hugo --gc --minify --panicOnWarning` with a current Hugo.

## Content architecture

- **Navigation** lives in `hugo.toml`, once per language (`[[languages.en.menus.main]]`, `[[languages.de.menus.main]]` …):
  - `menus.main` is the header: Why Aloha Social?, Features, Well-being, Documentation (a dropdown with User guide and Admin guide), Contribute, About Us and Apps & downloads (the entry with `params.button`, shown as the button on the right). Since 2026-12-19 there is no separate Get started page: every "Get started" button leads to `/clients`, and `/get-started` (`/de/get-started`) redirects there through `aliases: [get-started]` in `content/clients(.de).md`. Write aliases without a leading slash: Hugo 0.154 and current Hugo resolve a slash differently for German. `layouts/alias.html` makes the redirect page point at the clean URL (`/clients`, not `clients.html`).
  - `menus.footer` is the footer: About Us, Contribute, News (`/news`, in both languages), Legal Notice (`/imprint`), Privacy Policy, GDPR, Cookie Policy, Delete your account.
  - `/delete-account` and `/delete-data` (Andy, PR #10, 2026-12-19) are the pages Google Play requires for deleting an account or part of its data; the Play listing links to them, so never move or rename them. They use the Android app's real labels (the German pages quote them in English while the app has no German translation). The privacy policy's "The mobile apps" section belongs with them: update all three when the apps change what they send or store.
  - The desktop navigation starts at `xl` (1280px); below that the header shows the mobile menu. Eight items do not fit at `lg`.
- **Markdown pages** (`about`, `imprint`, `privacy`, `gdpr`, `cookies`, `wellbeing`, `delete-account`, `delete-data`) are `content/<name>.md` with `layout: markdown-page`, `title` and `description`. The description is also the visible lede; when it is longer than 160 characters, add a shorter `metaDescription` for search results (any page can; `head.html` prefers it). The page header shows the title, so the body starts without a `# heading`. Quote front-matter values that contain `: `. `layouts/markdown-page.html` adds an "On this page" box from the `##`/`###` headings (only `##` on long pages).
- **Designed pages** (home, why, features, clients, contribute, cli) are `.md` files in `content/` with a `layout:`. Their markup is in `layouts/<layout>.html`; their copy and repeated items live in the front matter.
  - `/features/<slug>` pages come from `data/features.json` through the content adapter `content/features/_content.gotmpl`.
- **Documentation:** `/docs` (`content/docs/_index.md`, `layouts/docs-index.html`) links the two guides.
  - `/docs/user` and `/docs/admin` are built by `content/docs/_content.gotmpl` from `source/upstream/User-Guide.md` and `source/upstream/Admin.md`, one page each.
  - Those files are synced from `AlohaSocial/social`; **never hand-edit them**. To sync, copy the new files over the old ones.
  - In those pages, `layouts/_markup/render-link.html` sends links to the other guide to its page here (in the page's language), and links to other upstream `.md` files and `../` paths to GitHub.
  - **German guides:** `/de/docs/user` and `/de/docs/admin` are built by `content/docs/_content.de.gotmpl` from `source/de/User-Guide.md` and `source/de/Admin.md`. These are translations made for this site (first done 2026-12-21), so they *are* edited here. They are already cleaned up: no `# title`, no "Contents" and no skipped sections. Every heading ends in the id of the English heading (`### Sammlungen {#collections}`), so an anchor such as `#reading` works in both languages; keep those ids when you edit. The comment at the top names the sha256 of the upstream file the translation follows.
  - **After syncing `source/upstream/`,** the German guides fall behind. Compare `shasum -a 256 source/upstream/*.md` with the comments in `source/de/`; if they differ, find the old upstream version in this repo's history (`git log -- source/upstream/`), `git diff` it against the new one, translate the changed paragraphs into `source/de/` and update the sha256 in the comment. A new or renamed English heading needs its new id in the German heading too (build the site and read the ids from `/docs/user`). Until then the German page shows the older text; nothing breaks.
  - German guide style: informal "du", the house terms (Beitrag, Boost, Like, Timeline, Feed, Shorts, Konto, Admin), and button and menu names exactly as the German app shows them (`l10n/de.json` in AlohaSocial/social; a label the app has not translated stays English).
- **News (since 2026-12-22):** `/news` lists release notes, press releases and other news, and `/news/index.xml` is its RSS feed. Both are **English only**, on purpose: the German footer links to `/news` too, and every page in every language names the feed in its `<head>` (`_partials/head.html` → `_partials/news/feed-url.html`). It replaced `/whats-new`, which redirects there (`aliases` in `content/news/_index.md`, also for `/de/whats-new`).
  - One file per item in `content/news/` (the fields are listed in `content/news/_index.md`): `newsType: release` (version, date, title, tint, `notes` = link to the full notes, intro, highlights or sections; `upcoming: true` without a date for one not out yet: first on the page, left out of the feed), `newsType: press` (date, title, `description` = the lead, Markdown body, optional `pdf` = a file in the item's own folder, e.g. `content/news/aloha-social-beta-1/`, linked from the page, the list and the feed) or `newsType: news`. `url`, `kind` and `type` cannot be field names: Hugo reserves them.
  - Layouts: `layouts/news.html` (the list), `news-item.html` (one item at `/news/<name>`), `news.rss.xml` (the feed: every item in full, links made absolute), partials in `_partials/news/`.
  - **Embargo:** an item with a future `publishDate` is left out of every build (page, list, feed, sitemap) until a build after that moment; rebuild then. Preview it with `hugo --buildFuture`.
  - Only the news section has a feed: `[outputs]` in `hugo.toml` gives sections and pages HTML only, and `content/news/_index.md` asks for `rss`.
- `sitemap.xml` and `robots.txt` are rendered from `layouts/`.

## Adding a page

1. Add `content/<name>.md` with `layout: markdown-page`, `title` and `description`, and its German twin `content/<name>.de.md`.
2. To link it, add an entry to `menus.main` (header) or `menus.footer` (footer) of both languages in `hugo.toml`, with `url = "/<name>"` and `url = "/de/<name>"`.

## Styling

- `assets/css/main.css` is compiled Tailwind CSS 4 and is committed. Hugo serves it without Tailwind.
- **Prefer the utility classes and components already in it.**
  - Tokens: `canvas`, `surface`, `surface-2`, `ink`, `ink-strong`, `muted`, `line`, `coral`, `coral-soft`, `sea`, `sand`, `deepsea`.
  - Components: `btn btn-primary/outline/quiet/sea`, `card`, `eyebrow`, `pill`, `segmented`, `md-prose`.
- **A utility class not yet in `main.css` has no effect.** Either add its rule by hand to the `@layer utilities` block of `assets/css/main.css` (and any new component style to `tools/tailwind/input.css` as well), or regenerate `main.css` with the standalone Tailwind binary. That is a single executable, not Node: `brew install tailwindcss`, or download it from the Tailwind releases.
  ```
  hugo --quiet && tailwindcss -i tools/tailwind/input.css -o assets/css/main.css
  ```
  Then put back the comment header at the top of `main.css`.
- **Playful components** (end of `assets/css/main.css` and `tools/tailwind/input.css`, "playful touches"): `flower flower-1/2/3` (floating brand flowers; `ui/page-header.html` adds them to every big header), `sticker` (tilted label; `page-header` takes `sticker` and `tint`, Markdown pages set them in front matter), `tint-card` + `blob` with `tint-coral/sea/sun`, `fun-figure`, `reason-num`, `flower-dot`, `hero-chip`, `wave-top` (wave above deep-sea bands and the footer), `logo-mark`. Keep them calm: soft tints, slow motion, all motion off under reduced motion. Inline `style` values with `clamp()` or `rgb()` are stripped by Go templates; use a class.
- **Feature files (since 2026-12-16):** small, hand-written CSS lives in `assets/css/features/<feature>.css` (appended to the stylesheet automatically by `_partials/head.html`; no Tailwind needed), small scripts in `assets/js/features/<feature>.js` (imported at the end of `assets/js/site.js`; they run before site.js's own code, so wait a tick if you need its effects). Current features: `home-fun` (greeting bubble and logo bloom, night sky, petals and glow on the theme switch, the federation postcard `_partials/home/postcard.html`, the counts demo, peel-up stickers, napping flowers on "Coming soon" tiles), `notes` (`_partials/ui/note.html`, hand-written notes), `mascot` (`_partials/mascot.html`, moods wave/nap/surf/search/party), `garden` (the Well-being garden), `quiz` (the "Find your way" quiz on /clients), `loop-video` (looping screen recordings, `_partials/ui/loop-video.html`: poster first, nothing downloaded until it is on screen, a small pause button; still under reduced motion, on phones and with data saver until play is pressed), `news` (the side column on /news and its item pages). Every animation stops under prefers-reduced-motion.
- **Shared partials** in `layouts/_partials/ui/`: `container-open`, `page-header`, `section-heading`, `cta-band`, `checklist`, `screenshot`, `fact`. Helpers in `layouts/_partials/`: `lang-data` (data file per language), `lang-target` (language switch), `canonical` (canonical URL), `clean-url` (a link without `.html`).
- **Hand-added CSS:** `lg:flex`, `lg:hidden`, `lg:ml-0`, `xl:flex`, `xl:hidden`, `xl:ml-0` and `max-h-[36rem]` in the utilities layer, and the `.nav-menu` dropdown next to `.card`. The dropdown is in `tools/tailwind/input.css` too, and so is the rule just before it that hyphenates German headings on phones (`:lang(de)`).
- **Icons:** `partial "icon.html" (dict "name" "arrow-right" "class" "size-4")`. Add a Lucide icon by pasting its SVG children (from lucide.dev) into `data/icons.json` under its kebab-case name.

## House style

- **Native apps (Android/Apple) are written in the present tense, as available and working.** This is an explicit editorial decision.
- **Branding:** the product is always **Aloha Social** (not "Aloha" on its own); the native apps are **Aloha for Android** and **Aloha for Apple platforms**. The workspace it runs in is "your server" or "your workspace" in the copy. Name **Nextcloud** only in requirements and install steps ("Nextcloud 34 to 36 with PHP 8.3 to 8.5"). The synced guides keep their own wording.
- **Apps & downloads (`/clients`):** step 1 "get an account" (own Nextcloud server + the app from the Nextcloud App Store, or a server from the Aloha Directory), step 2 download tiles, step 3 the comparison table. Copy is in `content/clients(.de).md`. **Download links live only in `data/site.json` → `SITE.downloads`** (`apple`, `apple_mac`, `android_play`, `android_fdroid`, `desktop_windows`, `desktop_linux`, `cli_homebrew`); an empty link shows the store name as a dashed badge with "Coming soon", a filled one becomes a download button. Never invent a store URL.
- **The command-line client (`/cli`)** is `aloha` (github.com/AlohaSocial/cli, MIT): copy in `content/cli(.de).md`, layout `layouts/cli.html`, styles `assets/css/features/cli.css`, pictures in `static/img/cli/` (copied from the CLI repo's `docs/media`; refresh them from there). The two recordings are MP4, not GIF: `ffmpeg -i tui.gif -movflags +faststart -pix_fmt yuv420p -c:v libx264 -crf 28 -preset veryslow -tune animation -an tui.mp4`, plus a poster frame (`tui-poster.jpg`, `post-poster.jpg`); the page shows them with `_partials/ui/loop-video.html`. The command name `aloha` is lower case even at the start of a sentence. It has a tile with a "Meet aloha" link and a column on `/clients`, and is named in the licence lines of About and the legal notice. Until the first release, the page says to build it with `go install`; when a release exists, fill `cli_homebrew` and update the install section.
- **Exception: the Why and Well-being pages** carry Frank's own key points (2026-12-16) and keep their wording: they name **Nextcloud** where the point is about Nextcloud, and use **Aloha** as the short name. The Why content is in `data/reasons.json` (`STORY`, `BOILERPLATE` = "In short", `REASON_GROUPS`; `REASON_COUNT` is used for every "N reasons" text, except the front-matter titles and descriptions of `content/why(.de).md` and the button label in `content/features/_index(.de).md`, which have the number typed in: update them when the count changes; 19 since 2026-12-19: Frank first merged 8–12 into 2, 28 into 13 and 32 into 5 (32 → 25, the group "One app for every kind of post" went), then 11–12 into 10, 22 into 3 and 23 into 6 and removed 14 and 16 (25 → 19); later that day 16 into 1 and 15 into 14, and 17 removed (19 → 16; the groups Nextcloud, Moving and Organisations went)) and `data/reasons_de.json`; Well-being is `content/wellbeing(.de).md` (`layout: wellbeing`, points ordered by impact).
- **Screenshots** (`static/img/readme/*.jpg`, 1360×900, the hero 1360×565; `static/img/cli/`) come from a local demo server with a made-up cast (Maya Lindqvist and twelve others) whose avatars and photos are free Unsplash photos; the share image `static/brand/og-aloha-social.png` shows the hero. Capture at double resolution and scale down; prefer views full of pictures (photo tiles, profiles, threads with faces) over settings pages. Never show test text, initials-only avatars or local addresses (`localhost`, `127.0.0.1`): the demo server is reached as `aloha.example`. Refreshed 2026-12-18; recaptured 2026-12-20 with Nextcloud theming background colour #EDEDED (light grey header instead of Nextcloud blue) and primary colour #F08A5D. Nextcloud darkens any accent to 3.2:1 contrast (about #DE5A0F), which Frank found too dark, so the demo server also has the Custom CSS app (theming_customcss) setting `--color-primary-element: #F08A5D` (hover #EC7A49, text #1f1f1f): the buttons in the screenshots are the light Aloha orange. **The screenshots are stored at double resolution** (static/img/readme/*.jpg 2720 px wide, JPEG q92 without chroma subsampling; the cards are 2x crops too), and `_partials/img-set.html` makes JPEG and WebP copies at q86 up to 2720 px, so Retina screens get sharp images. Never store downscaled 1x screenshots again; `ui/screenshot.html` takes a `sizes` option (the home hero passes its full width). The share image's HTML source is ~/aloha-work/site-shots/og-source.html (outside this repo; render it at 1200×630 from a built site). `static/img/readme/phone.jpg` (780×1688, the photo tiles at 390px, 2026-12-19) replaces the home hero below 640px through the `phone` option of `ui/screenshot.html`. The feature cards on home and /features use crops of the screenshots in `static/img/readme/cards/` (field `card` in `data/features(_de).json`), so the part that shows the feature is readable; recrop them when the screenshots change. `_partials/img-set.html` makes JPEG and WebP copies; templates put the WebP set in a `<picture class="contents">` source.
- **Plain benefits on marketing pages.** Say what a feature does for people; leave protocol caveats and limits to the guides. No internal numbers (test counts, benchmark details) as selling points.
- **Spelling:** British English (organisation, licence, behavioural), and **well-being** with a hyphen.
- **The Apple app** runs on iPhone, iPad, Mac, Vision Pro, Apple Watch and Apple TV (Frank, 2026-12-16). The Android app has no Android TV version.
- **No new dependencies.**

## Git

- Plain imperative commit subjects with no conventional-commit prefix, for example `Add a native command-palette search across the whole site`.
