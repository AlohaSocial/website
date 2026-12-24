---
title: Apps and downloads
description: "Get Aloha Social: run your own server or join one with free accounts, then download the apps for Apple devices, Android, Windows, Linux and the terminal."
layout: clients
# The old Get started page now leads here.
aliases: [get-started]
hero:
  title: Get Aloha Social in two steps.
  lede: First you need an account on a server, either your own or one that someone else runs. Then you pick the apps for your devices.
account:
  eyebrow: Step 1
  title: Get your account.
  lede: Aloha Social lives on servers. Run one for yourself, your family or your organisation, or join one that someone else runs.
  paths:
    - label: Your own server
      icon: server
      title: Run your own Aloha Social server
      summary: Aloha Social is an app for Nextcloud. If you have a Nextcloud server, you are two clicks away from your own social network. It needs Nextcloud 34 to 36 with PHP 8.3 to 8.5.
      steps:
        - "Get Nextcloud: [install it yourself](https://nextcloud.com/install/) on your own computer or server, or let a [Nextcloud provider](https://nextcloud.com/providers/) run it for you."
        - "Open **Apps** in Nextcloud, search for **Aloha Social**, and click **Download and enable**. It also lives in the [Nextcloud App Store](https://apps.nextcloud.com/apps/social)."
        - Run the checks from the administrator guide, then invite your people. Everyone signs in with the account they already have and gets an address like @you@your.cloud.
      links:
        - { label: Read the administrator guide, href: /docs/admin/ }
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
        - { label: Read the user guide, href: /docs/user/ }
# "Find your way" quiz above the two paths. The order of the questions and answers
# and the decision rules live in layouts/clients.html; this block is only the copy.
quiz:
  title: Find your way
  intro: Not sure which way is yours? Three quick questions.
  questions:
    who:
      text: Who is it for?
      answers: { me: Just me, people: My family and friends, org: My organisation or community }
    nextcloud:
      text: Do you already run Nextcloud?
      answers: { have: "Yes", none: "No", unsure: Not sure what that is }
    self:
      text: Would you like to run a server yourself?
      answers: { diy: "Yes, I enjoy that", simple: "No, keep it simple" }
  result_eyebrow: Your way
  restart: Start again
  results:
    switch:
      title: Switch on Aloha Social
      text: You are nearly there. Add Aloha Social to your Nextcloud from the App Store, and your own social network is ready in a few minutes.
      links:
        - { label: Nextcloud App Store, href: "https://apps.nextcloud.com/apps/social" }
        - { label: Read the administrator guide, href: /docs/admin/ }
    install:
      title: Install Nextcloud yourself
      text: You like to tinker? Great. Install Nextcloud on your own computer or server, then add Aloha Social from the App Store.
      links:
        - { label: Get Nextcloud, href: "https://nextcloud.com/install/" }
        - { label: Then add Aloha Social, href: "https://apps.nextcloud.com/apps/social" }
    provider:
      title: Let a provider run it
      text: A Nextcloud provider looks after the server and the updates, so you don't have to. Then add Aloha Social from the App Store.
      links:
        - { label: Find a provider, href: "https://nextcloud.com/providers/" }
        - { label: Then add Aloha Social, href: "https://apps.nextcloud.com/apps/social" }
    join:
      title: Join a friendly server
      text: You don't have to run or install anything. Pick a friendly server from the Aloha Directory, create your account, and download the apps below.
      links:
        - { label: Find a server, href: "https://directory.aloha.social/" }
        - { label: See the apps, href: "#downloads" }
apps_note: No app yet? Your browser works too ♡
apps:
  eyebrow: Step 2
  title: Download the apps.
  lede: Pick the ones you need. You sign in to all of them with the same account.
  soon: Coming soon
  footnote: "You don't need an app to get started. The web app comes with every server and works in any modern browser, phones included. Mastodon and Pixelfed apps can sign in too."
  platforms:
    - name: Web
      group: web
      system: Any modern browser
      icon: globe2
      note: Comes with every Aloha Social server. Just open your server's address and sign in.
      badge: No download needed
    - name: Android
      group: android
      system: Phones, tablets and foldables
      icon: smartphone
      note: A native app built with Material Design, with widgets and offline reading.
      stores: [{ label: Google Play, key: android_play }, { label: F-Droid, key: android_fdroid }]
    - name: Linux
      group: desktop
      system: Linux desktops
      icon: terminal
      note: The same desktop app, following your system's look.
      stores: [{ label: Download, key: desktop_linux }]
    - name: iPhone
      group: apple
      system: iOS
      icon: smartphone
      note: The full app, with widgets, sharing and notifications.
      stores: [{ label: App Store, key: apple }]
    - name: iPad
      group: apple
      system: iPadOS
      icon: tablet
      note: The same app, made for the bigger screen.
      stores: [{ label: App Store, key: apple }]
    - name: Mac
      group: apple
      system: macOS
      icon: laptop
      note: A native Mac app with real windows, menus and keyboard shortcuts.
      stores: [{ label: Mac App Store, key: apple_mac }]
    - name: Apple Watch
      group: apple
      system: watchOS
      icon: watch
      note: Timeline, notifications and quick replies on your wrist. Comes with the iPhone app.
      stores: [{ label: App Store, key: apple }]
    - name: Apple TV
      group: apple
      system: tvOS
      icon: tv
      note: Videos and Shorts on the big screen.
      stores: [{ label: App Store, key: apple }]
    - name: Windows
      group: desktop
      system: Windows 11
      icon: monitor
      note: The desktop app, with an icon in the system tray.
      stores: [{ label: Download, key: desktop_windows }]
    - name: Apple Vision Pro
      group: apple
      system: visionOS
      icon: glasses
      note: Your timeline, photos and videos, floating in your room.
      stores: [{ label: App Store, key: apple }]
    - name: Terminal
      group: terminal
      system: macOS, Linux and Windows
      icon: terminal
      note: "aloha reads, posts and moderates from the command line, or full-screen in your terminal. Works over SSH, too."
      stores: [{ label: Download, key: cli }]
      more: { label: Meet aloha, href: /cli/ }
compare_columns: [Web app, Android, Apple, Desktop, Terminal]
compare:
  - row: Runs on
    values:
      - Any modern browser on a phone, tablet or computer
      - Android phones, tablets and foldables
      - iPhone, iPad, Mac, Vision Pro, Apple Watch and Apple TV
      - Mac, Windows and Linux
      - Any terminal on Mac, Windows and Linux, also over SSH
  - row: Connects to
    values:
      - Your own server
      - Aloha Social first; Mastodon-compatible servers too
      - Aloha Social first; Mastodon-compatible servers too
      - Aloha Social first; Mastodon-compatible servers too
      - Aloha Social first; Mastodon-compatible servers too
  - row: Licence
    values: ["AGPL-3.0-or-later, with the server", MIT, MIT, GPL-3.0-or-later, MIT]
---
