---
title: Apps und Downloads
description: "So bekommst du Aloha Social: Betreib deinen eigenen Server mit Nextcloud oder tritt einem Server bei, der kostenlose Konten anbietet. Dann lade die Apps für iPhone, iPad, Mac, Apple Watch, Apple TV, Vision Pro, Android, Windows und Linux."
layout: clients
hero:
  title: Aloha Social in zwei Schritten.
  lede: Zuerst brauchst du ein Konto auf einem Server — auf deinem eigenen oder auf einem, den jemand anderes betreibt. Dann wählst du die Apps für alle deine Geräte.
account:
  eyebrow: Schritt 1
  title: Hol dir dein Konto.
  lede: Aloha Social lebt auf Servern. Betreib einen für dich, deine Familie oder deine Organisation, oder tritt einem bei, den jemand anderes betreibt.
  paths:
    - label: Dein eigener Server
      icon: server
      title: Betreib deinen eigenen Aloha-Social-Server
      summary: Aloha Social ist eine App für Nextcloud. Wenn du einen Nextcloud-Server hast, bist du zwei Klicks von deinem eigenen sozialen Netzwerk entfernt.
      steps:
        - "Hol dir Nextcloud: [installiere es selbst](https://nextcloud.com/install/) auf deinem eigenen Computer oder Server, oder lass es von einem [Nextcloud-Anbieter](https://nextcloud.com/providers/) betreiben."
        - "Öffne in Nextcloud die **Apps**, such nach **Aloha Social** und klick auf **Herunterladen und aktivieren**. Du findest es auch im [Nextcloud App Store](https://apps.nextcloud.com/apps/social)."
        - Lade deine Leute ein. Alle melden sich mit dem Konto an, das sie schon haben, und bekommen eine Adresse wie @du@deine.cloud.
      links:
        - { label: Admin-Handbuch lesen (EN), href: /docs/admin }
        - { label: Nextcloud holen, href: "https://nextcloud.com/install/" }
    - label: Der Server von jemand anderem
      icon: users
      title: Tritt einem Server mit kostenlosen Konten bei
      summary: Viele Aloha-Social-Server heißen neue Leute willkommen und bieten kostenlose Konten an. Du musst selbst nichts betreiben.
      steps:
        - "Finde einen freundlichen Server im [Aloha Directory](https://directory.aloha.social/), oder frag Freunde, Familie oder deine Organisation, ob sie einen betreiben."
        - Lies die Regeln des Servers und leg dann dein Konto an.
        - Lade unten die Apps und melde dich an. Dein Konto funktioniert auf jedem Gerät.
      links:
        - { label: Server finden, href: "https://directory.aloha.social/" }
        - { label: Benutzerhandbuch lesen (EN), href: /docs/user }
apps:
  eyebrow: Schritt 2
  title: Lade die Apps.
  lede: Ein Konto auf jedem Gerät. Wähl die Apps, die du brauchst; alle zeigen dieselbe Timeline.
  soon: Bald verfügbar
  footnote: "Für den Anfang brauchst du keine App: Die Web-App gehört zu jedem Server und läuft in jedem modernen Browser, auch auf dem Smartphone. Auch Apps für Mastodon und Pixelfed können sich anmelden."
  platforms:
    - name: Web
      system: Jeder moderne Browser
      icon: globe2
      note: Gehört zu jedem Aloha-Social-Server. Öffne einfach die Adresse deines Servers und melde dich an.
      badge: Kein Download nötig
    - name: Android
      system: Smartphones, Tablets und Foldables
      icon: smartphone
      note: Eine native App im Material Design, mit Widgets und Lesen ohne Verbindung.
      stores: [{ label: Google Play, key: android_play }, { label: F-Droid, key: android_fdroid }]
    - name: Linux
      system: Linux-Desktops
      icon: terminal
      note: Dieselbe Desktop-App, im Look deines Systems.
      stores: [{ label: Herunterladen, key: desktop_linux }]
    - name: iPhone
      system: iOS
      icon: smartphone
      note: Die ganze App, mit Widgets, Teilen und Benachrichtigungen.
      stores: [{ label: App Store, key: apple }]
    - name: iPad
      system: iPadOS
      icon: tablet
      note: Dieselbe App, gemacht für den größeren Bildschirm.
      stores: [{ label: App Store, key: apple }]
    - name: Mac
      system: macOS
      icon: laptop
      note: Eine native Mac-App mit echten Fenstern, Menüs und Tastenkürzeln.
      stores: [{ label: Mac App Store, key: apple_mac }]
    - name: Apple Watch
      system: watchOS
      icon: watch
      note: Timeline, Benachrichtigungen und schnelle Antworten am Handgelenk. Kommt mit der iPhone-App.
      stores: [{ label: App Store, key: apple }]
    - name: Apple TV
      system: tvOS
      icon: tv
      note: Videos und Shorts auf dem großen Bildschirm.
      stores: [{ label: App Store, key: apple }]
    - name: Windows
      system: Windows 11
      icon: monitor
      note: Die Desktop-App, die im Infobereich wohnt.
      stores: [{ label: Herunterladen, key: desktop_windows }]
    - name: Apple Vision Pro
      system: visionOS
      icon: glasses
      note: Deine Timeline und deine Medien, in deinem Raum.
      stores: [{ label: App Store, key: apple }]
compare_columns: [Web-App, Android, Apple, Desktop]
compare:
  - row: Läuft auf
    values:
      - Jedem modernen Browser — Smartphone, Desktop, Tablet
      - Android-Smartphones, -Tablets und Foldables
      - iPhone, iPad, Mac, Vision Pro, Apple Watch und Apple TV
      - Mac, Windows und Linux
  - row: Verbindet sich mit
    values:
      - Deinem eigenen Server
      - Zuerst Aloha Social; auch Mastodon-kompatiblen Servern
      - Zuerst Aloha Social; auch Mastodon-kompatiblen Servern
      - Zuerst Aloha Social; auch Mastodon-kompatiblen Servern
  - row: Lizenz
    values: ["AGPL-3.0-or-later, mit dem Server", MIT, MIT, GPL-3.0-or-later]
---
