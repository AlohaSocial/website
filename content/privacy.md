---
layout: markdown-page
title: "Privacy Policy"
description: "What this website and the Aloha Social apps process, what they never collect, how long anything is kept, and the rights you have under the GDPR — plus what changes when you run the software yourself."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "What this website and the Aloha Social apps process, what they never collect, how long anything is kept, and your GDPR rights."
---

**No ads. No analytics. No profiling.** This page is the full policy for aloha.social and the Aloha Social mobile apps: what is processed, on what legal basis, for how long, and how to reach us. The server software's data handling is described in the [security section of the architecture document](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security).

*Effective 30 December 2026.*

---

## Who is responsible

The **controller** for this website and the mobile apps is:

**Frank Karlitschek**\
Bertolt-Brecht-Platz 2\
10117 Berlin\
Germany\
Email: [contact@aloha.social](mailto:contact@aloha.social)

- **Contact:** by email to the address above. The [legal notice](/imprint/) has the same details.
- **Scope:** this policy covers **aloha.social**, the project's own website, and the [mobile apps](#the-mobile-apps). It does not cover servers that run the Aloha Social software — on those, the operator of that server is the controller, and this site is not involved.

---

## What this website processes

aloha.social is a **statically generated website**. There are no accounts, no forms, no comment fields and no databases of visitors.

**This website does not publish posts and holds no user data.** Your account, your posts and the connection to the Fediverse, Bluesky and Eurosky are on the Aloha Social server you choose. That server's operator is responsible for the data there, not this website.

| What | Examples | Why | Legal basis |
|---|---|---|---|
| Server logs | IP address, time, requested URL, referrer, user agent | Delivering the page, preventing abuse, fixing errors | Art. 6 (1) (f) GDPR — legitimate interest in a working, secure website |
| Your theme choice | `theme` in your browser's local storage (`light` or `dark`) | Remembering your display preference | None needed: the setting never leaves your device, so no personal data is processed. Storing it is strictly necessary for the display you chose, so no consent is required (§ 25 (2) no. 2 TDDDG, the German Telecommunications Digital Services Data Protection Act) |
| Nothing else | — | — | — |

**What is never collected:** no analytics, no advertising identifiers, no profiling, no fingerprints, no social media embeds, no third-party fonts, no external content delivery networks. Fonts and images are served from this domain.

---

## Cookies and local storage

This website sets **no cookies**. The single item stored on your device is the theme preference in local storage, which is technically necessary and not a cookie. The full breakdown, including how to delete it, is on the [cookie policy](/cookies/) page.

---

## How long data is kept

- **Server logs** are written by the web server and deleted automatically after 14 days. Only the controller named above can read them, and only to keep the site running and secure.
- **The theme preference** stays in your browser until you clear site data for this domain; it is never transmitted anywhere.

---

## Who receives data

- **The hosting provider:** this website runs on a server operated by Frank Karlitschek in a data centre in Germany. The hosting provider supplies the server and its network as a processor under Art. 28 GDPR, on the basis of a data processing agreement.
- **No other recipients.** No advertising networks, no analytics providers, no social networks, no trackers.
- **Transfers outside the EU/EEA:** none. The server and its logs stay in Germany.

---

## Your rights

You have the following rights against the controller, free of charge:

| Right | Article | What it means |
|---|---|---|
| Access | Art. 15 | A copy of the data processed about you |
| Rectification | Art. 16 | Correction of wrong data |
| Erasure | Art. 17 | Deletion, where no legal retention applies |
| Restriction | Art. 18 | Processing limited while a dispute is resolved |
| Portability | Art. 20 | Data you provided, in a machine-readable format |
| Objection | Art. 21 | Objection to processing based on legitimate interests |
| Withdraw consent | Art. 7 (3) | Withdraw a consent at any time, with effect for the future |
| Complaint | Art. 77 | Appeal to a supervisory authority |

Because this website processes so little, most of these requests concern your browser rather than our records: clearing site data for aloha.social removes everything stored for it.

**Automated decision-making and profiling:** none. Nothing on this website evaluates you, scores you or decides anything about you.

**Supervisory authority:** you may complain to any data protection authority. The one responsible for the controller in Berlin is the [Berliner Beauftragte für Datenschutz und Informationsfreiheit](https://www.datenschutz-berlin.de/).

---

## The mobile apps

This section covers **Aloha for Android** (listed as Aloha Social on Google Play and F-Droid) and **Aloha for Apple platforms**. Both are developed by the Aloha Social project; the controller and privacy contact named above answer for them.

### What we receive from the apps

**Nothing.** The apps send no data to the Aloha Social project. There is no account with us, no analytics, no crash reporting of our own, no advertising, no advertising identifier and no tracking. We do not sell data, and there is none to sell.

### What goes to your server

The apps are clients for the server you sign in to: your own, or one someone runs for you. Everything you do in them is sent to that server, over an encrypted connection, so that it can work:

| Data | Where it goes | Why |
|---|---|---|
| Your handle and the profile you edit (display name, bio, pictures) | Your server, and the servers that show your profile | Signing in, your profile |
| Posts, replies, direct messages, photos, videos and polls | Your server, then the servers of the people they reach | Publishing and delivering them |
| Follows, favourites, boosts, bookmarks, lists and followed tags | Your server | The features themselves |
| Search queries | Your server | Searching |
| Translation requests | Your server, which passes the text to the translation service it is set up with | Translating a post |
| Drafts and files, if you connect your workspace's files | Your workspace's files (the Aloha Social folder) | Syncing drafts, saving and attaching files |

**Your server's operator is the controller for this data**, not the Aloha Social project, and that server's privacy policy applies. The apps never see your password: you sign in on your server's own page, and the app receives only a token from it.

### Other services the apps contact

- **Other servers in the Fediverse.** Profile pictures and header images can load from the server that hosts them. That server sees your IP address and the request, as any website does. Links you open go to your browser.
- **Push notifications (Android).** If you choose a UnifiedPush distributor in Settings, your server sends notifications to it encrypted (Web Push, RFC 8291): the distributor you picked sees when a notification arrives, not what it says. Without one, the app checks your server on its own schedule.
- **Push notifications (Apple).** If you connect your workspace and allow notifications, they travel through Nextcloud GmbH's push proxy (push-notifications.nextcloud.com) and the Apple Push Notification service. Your server encrypts the content for your device, and only your device has the key: neither Nextcloud GmbH nor Apple can read it. Apart from what an encrypted notification says, your posts, messages and account data do not go through the proxy; the app and your server exchange them directly. To deliver a notification, the proxy and Apple see the device token and the time. The proxy also sees a pseudonymous device identifier and, when the app registers, your IP address. Without push notifications, the app checks your server on its own schedule.
- **On-device AI (Google Play build only).** Picture descriptions, text recognition and the other smart features run on your device, through Google's ML Kit and Android's AICore (Gemini Nano). The usage reports Google's ML Kit libraries would send are disabled in the app. AICore is part of Android and follows Android's own settings. The F-Droid build contains no Google library at all.
- **Wear OS (Google Play build).** When you ask for your phone's account on your watch, it is handed over through Google Play services between your own two devices, and not stored.
- **App stores.** Google Play, the App Store and F-Droid process your download under their own privacy policies. Google and Apple show us only aggregated statistics, and crash reports from people who allowed their device to share diagnostics with app developers; these do not identify you.

### Permissions (Android)

Internet and network state (to reach your server), notifications, foreground services (uploads and media playback), storage on old Android versions (to attach the files you pick) and biometrics (for the app lock). The app asks for no location, contacts, camera, microphone or calendar access. On Apple platforms, camera, microphone and photo library access are asked for only when you take, record or attach something.

### On your device

The apps keep a cache of what you read, your drafts, posts waiting to be sent, and your settings. Sign-in tokens are encrypted with the Android Keystore or kept in the Apple Keychain. On Android, the cache, drafts, unsent posts and tokens are left out of backups and device transfers. **Share diagnostics** in Settings builds a report on your device and shows it to you; it leaves only if you share it yourself.

### Security

Every connection to a server on the internet is encrypted (TLS). The Android release build refuses unencrypted connections; the Apple app allows them only on your local network. Tokens are stored encrypted, and the optional app lock keeps the app, and screenshots of it, closed.

### Retention and deletion

- **The Aloha Social project** keeps nothing from the apps, because it receives nothing.
- **Your device:** an account's data until you sign it out; everything, including the app's settings, until you uninstall the app.
- **Your server:** as long as its operator's policy says. To delete your account or part of your data, see [Delete your account](/delete-account/) and [Delete some of your data](/delete-data/).

### Age

The apps for Apple platforms are meant for people aged 16 and over, the Android app for people aged 18 and over. None of them is directed at children. The server you use can set a higher age.

---

## If you run Aloha Social yourself

On a server running Aloha Social, **you are the controller** and this website has no access to that data at all. The software is built so that your deployment can meet the same requirements:

- **Data minimisation by design** — the app includes no advertising or third-party analytics code; federation and configured integrations send protocol data to remote services. Photos lose their EXIF, GPS and camera metadata before they are stored.
- **Security** — account keys are encrypted at rest with the instance secret, delivery is signed, tokens are stored hashed (see the [architecture document](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security)).
- **Erasure and portability** — full export, account moves, deletion that federates.
- **Records of moderation** — every moderator action is written to the audit log.

The operational duties are described in the [administrator guide](/docs/admin/), and how the software protects people in the [security section of the architecture document](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security). The [GDPR page](/gdpr/) collects the legal bases and rights in one place.

---

## Updates

This policy is updated when the website, the apps or the law changes. The current version is always this page; the effective date is at the top.
