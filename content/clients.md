---
title: Apps and downloads
description: "How to get Aloha Social: run your own server with Nextcloud, or join a server that offers free accounts. Then download the apps for iPhone, iPad, Mac, Apple Watch, Apple TV, Vision Pro, Android, Windows and Linux."
layout: clients
hero:
  title: Get Aloha Social in two steps.
  lede: First you need an account on a server — your own, or one that someone else runs. Then you pick the apps for all your devices.
account:
  eyebrow: Step 1
  title: Get your account.
  lede: Aloha Social lives on servers. Run one for yourself, your family or your organisation, or join one that someone else runs.
  paths:
    - label: Your own server
      icon: server
      title: Run your own Aloha Social server
      summary: Aloha Social is an app for Nextcloud. If you have a Nextcloud server, you are two clicks away from your own social network.
      steps:
        - "Get Nextcloud: [install it yourself](https://nextcloud.com/install/) on your own computer or server, or let a [Nextcloud provider](https://nextcloud.com/providers/) run it for you."
        - "Open **Apps** in Nextcloud, search for **Aloha Social**, and click **Download and enable**. It also lives in the [Nextcloud App Store](https://apps.nextcloud.com/apps/social)."
        - Invite your people. Everyone signs in with the account they already have and gets an address like @you@your.cloud.
      links:
        - { label: Read the administrator guide, href: /docs/admin }
        - { label: Get Nextcloud, href: "https://nextcloud.com/install/" }
    - label: Someone else's server
      icon: users
      title: Join a server that offers free accounts
      summary: Many Aloha Social servers welcome new people and offer free accounts. You don't need to run anything yourself.
      steps:
        - "Find a friendly server in the [Aloha Directory](https://directory.aloha.social/), or ask friends, family or your organisation whether they run one."
        - Read the server's rules, then create your account.
        - Download the apps below and sign in. Your account works on every device.
      links:
        - { label: Find a server, href: "https://directory.aloha.social/" }
        - { label: Read the user guide, href: /docs/user }
apps:
  eyebrow: Step 2
  title: Download the apps.
  lede: One account, on every device. Pick the apps you need; they all show the same timeline.
  soon: Coming soon
  footnote: "No app needed to get started: the web app comes with every server and works in any modern browser, on phones too. Mastodon and Pixelfed apps can sign in as well."
  platforms:
    - name: Web
      system: Any modern browser
      icon: globe2
      note: Comes with every Aloha Social server. Just open your server's address and sign in.
      badge: No download needed
    - name: Android
      system: Phones, tablets and foldables
      icon: smartphone
      note: A native app built with Material Design, with widgets and offline reading.
      stores: [{ label: Google Play, key: android_play }, { label: F-Droid, key: android_fdroid }]
    - name: Linux
      system: Linux desktops
      icon: terminal
      note: The same desktop app, following your system's look.
      stores: [{ label: Download, key: desktop_linux }]
    - name: iPhone
      system: iOS
      icon: smartphone
      note: The full app, with widgets, sharing and notifications.
      stores: [{ label: App Store, key: apple }]
    - name: iPad
      system: iPadOS
      icon: tablet
      note: The same app, made for the bigger screen.
      stores: [{ label: App Store, key: apple }]
    - name: Mac
      system: macOS
      icon: laptop
      note: A native Mac app with real windows, menus and keyboard shortcuts.
      stores: [{ label: Mac App Store, key: apple_mac }]
    - name: Apple Watch
      system: watchOS
      icon: watch
      note: Timeline, notifications and quick replies on your wrist. Comes with the iPhone app.
      stores: [{ label: App Store, key: apple }]
    - name: Apple TV
      system: tvOS
      icon: tv
      note: Videos and Shorts on the big screen.
      stores: [{ label: App Store, key: apple }]
    - name: Windows
      system: Windows 11
      icon: monitor
      note: The desktop app, living in the system tray.
      stores: [{ label: Download, key: desktop_windows }]
    - name: Apple Vision Pro
      system: visionOS
      icon: glasses
      note: Your timeline and media, in your space.
      stores: [{ label: App Store, key: apple }]
compare_columns: [Web app, Android, Apple, Desktop]
compare:
  - row: Runs on
    values:
      - Every modern browser — phone, desktop, tablet
      - Android phones, tablets and foldables
      - iPhone, iPad, Mac, Vision Pro, Apple Watch and Apple TV
      - Mac, Windows and Linux
  - row: Connects to
    values:
      - Your own server
      - Aloha Social first; Mastodon-compatible servers too
      - Aloha Social first; Mastodon-compatible servers too
      - Aloha Social first; Mastodon-compatible servers too
  - row: Licence
    values: ["AGPL-3.0-or-later, with the server", MIT, MIT, GPL-3.0-or-later]
---
