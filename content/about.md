---
layout: markdown-page
sticker: Made in the open, with care
tint: sea
title: "About Us"
description: "Who builds Aloha Social, how the project works, how to take part, and the legal notice."
---

Aloha Social is an open-source social network you run on your own server. The server app is published under AGPL-3.0-or-later; native clients have their own licences. The project is developed in the open at [github.com/AlohaSocial](https://github.com/AlohaSocial).

## The team

Aloha Social is built by a small core team together with contributors from across the fediverse community.

### Core team

- Andy Scherzinger
- Benedikt Schächner
- Frank Karlitschek
- Jan C. Borchardt
- Jos Poortvliet

Everyone who has contributed is listed on [GitHub](https://github.com/AlohaSocial/social/graphs/contributors).

There is no closed core and no proprietary cloud service. Everything the app does is in the repository: server code, web client, translations, tests and documentation.

## How the project works

- **Developed in the open.** Issues, pull requests and design decisions are discussed on GitHub. Large changes are specified in the repository's `docs/` directory before they are built.
- **Tested in layers.** CI runs unit suites and build checks; integration and protocol interoperability jobs cover configured Nextcloud and remote-service paths.
- **Documented from the code.** The reference documentation is written as Markdown in the repository's [docs/ directory](https://github.com/AlohaSocial/social/tree/main/docs), next to the code it describes.
- **Federated, with clear protocol boundaries.** ActivityPub connects to the Fediverse. Optional native AT Protocol hosting can connect to Bluesky and Eurosky when the administrator enables and configures it; the two protocols keep separate identities and data flows.

## What it costs

The server app is free software under AGPL-3.0-or-later; the Android and Apple clients and the command-line client are MIT-licensed, and the desktop client is under GPL-3.0-or-later. Anyone may run, inspect, adapt and contribute to the software under the terms of its licence. A hosting provider may charge for running it.

## Take part

The [contribute page](/contribute) explains every way to help, step by step.

- **Report a bug or ask for a feature** — [open an issue](https://github.com/AlohaSocial/social/issues).
- **Contribute code or translations** — see the [contributor guide](https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md).
- **Run it for your organisation** — the [administrator guide](/docs/admin) covers installation on Nextcloud 34 to 36 with PHP 8.3 to 8.5.
- **Use the brand** — logos and colours are in [AlohaSocial/Logos](https://github.com/AlohaSocial/Logos).

## Legal notice (Impressum)

{{% impressum level=3 %}}

More legal information, on liability, copyright and trademarks, is on the [legal notice](/imprint) page.
