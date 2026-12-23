---
layout: markdown-page
sticker: Hi, that's us
tint: sea
title: "About Us"
description: "Who builds Aloha Social, how the project works, how to take part, and the legal notice."
---

Aloha Social is an open-source social network you run on your own server. The server app is published under AGPL-3.0-or-later; native clients have their own licences. The project is developed in the open at [github.com/AlohaSocial](https://github.com/AlohaSocial).

## The team

Aloha Social is built by a small core team together with contributors from across the Fediverse community.

### Core team

- Andy Scherzinger
- Benedikt Schächner
- Frank Karlitschek
- Jan C. Borchardt
- Jos Poortvliet

Everyone who has contributed is listed on [GitHub](https://github.com/AlohaSocial/social/graphs/contributors).

There's no closed core and no proprietary cloud service behind it. The server code, web client, translations, tests and docs are all in the repository.

## How the project works

- **Developed in the open.** Issues, pull requests and design decisions are discussed on GitHub. Large changes are specified in the repository's `docs/` directory before they are built.
- **Tested.** CI runs the unit tests and build checks. Separate jobs check that the app works with Nextcloud and talks properly to other services.
- **Documented next to the code.** The reference docs are Markdown files in the repository's [docs/ directory](https://github.com/AlohaSocial/social/tree/main/docs), so they change together with the code.
- **Two protocols, kept apart.** ActivityPub connects to the Fediverse. If the administrator turns it on, the server can also host AT Protocol accounts that reach Bluesky and Eurosky. The two protocols keep their identities and data separate.

## What it costs

The server app is free software under AGPL-3.0-or-later; the Android and Apple clients and the command-line client are MIT-licensed, and the desktop client is under GPL-3.0-or-later. Anyone may run, inspect, adapt and contribute to the software under the terms of its licence. A hosting provider may charge for running it.

## Take part

The [contribute page](/contribute/) explains every way to help, step by step.

- Found a bug or missing a feature? [Open an issue](https://github.com/AlohaSocial/social/issues).
- Want to send code or translations? Start with the [contributor guide](https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md).
- Want to run it for your organisation? The [administrator guide](/docs/admin/) covers installation on Nextcloud 34 to 36 with PHP 8.3 to 8.5.
- Need the logo? Logos and colours are in [AlohaSocial/Logos](https://github.com/AlohaSocial/Logos).

## Legal notice (Impressum)

{{% impressum level=3 %}}

More legal information, on liability, copyright and trademarks, is on the [legal notice](/imprint/) page.
