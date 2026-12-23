---
title: Apps und Downloads
description: "So bekommst du Aloha Social: Betreib deinen eigenen Server oder tritt einem mit kostenlosen Konten bei. Dann lade die Apps für deine Geräte."
layout: clients
# Die alte Seite „Loslegen“ führt jetzt hierher.
aliases: [get-started]
hero:
  title: Aloha Social in zwei Schritten.
  lede: Zuerst brauchst du ein Konto auf einem Server, entweder auf deinem eigenen oder auf einem, den jemand anderes betreibt. Dann suchst du dir die Apps für deine Geräte aus.
account:
  eyebrow: Schritt 1
  title: Hol dir dein Konto.
  lede: Aloha Social lebt auf Servern. Betreib einen für dich, deine Familie oder deine Organisation, oder tritt einem bei, den jemand anderes betreibt.
  paths:
    - label: Dein eigener Server
      icon: server
      title: Betreib deinen eigenen Aloha-Social-Server
      summary: Aloha Social ist eine App für Nextcloud. Wenn du einen Nextcloud-Server hast, bist du zwei Klicks von deinem eigenen sozialen Netzwerk entfernt. Du brauchst Nextcloud 34 bis 36 mit PHP 8.3 bis 8.5.
      steps:
        - "Hol dir Nextcloud: [installiere es selbst](https://nextcloud.com/install/) auf deinem eigenen Computer oder Server, oder lass es von einem [Nextcloud-Anbieter](https://nextcloud.com/providers/) betreiben."
        - "Öffne in Nextcloud die **Apps**, such nach **Aloha Social** und klick auf **Herunterladen und aktivieren**. Du findest es auch im [Nextcloud App Store](https://apps.nextcloud.com/apps/social)."
        - Mach die Prüfungen aus dem Admin-Handbuch, dann lade deine Leute ein. Alle melden sich mit dem Konto an, das sie schon haben, und bekommen eine Adresse wie @du@deine.cloud.
      links:
        - { label: Admin-Handbuch lesen, href: /de/docs/admin/ }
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
        - { label: Benutzerhandbuch lesen, href: /de/docs/user/ }
# Quiz „Finde deinen Weg" über den beiden Wegen. Reihenfolge der Fragen und Antworten
# und die Entscheidungsregeln stehen in layouts/clients.html; hier steht nur der Text.
quiz:
  title: Finde deinen Weg
  intro: Nicht sicher, welcher Weg deiner ist? Drei kurze Fragen.
  questions:
    who:
      text: Für wen ist es?
      answers: { me: Nur für mich, people: Für Familie und Freunde, org: Für meine Organisation oder Community }
    nextcloud:
      text: Betreibst du schon Nextcloud?
      answers: { have: "Ja", none: "Nein", unsure: "Weiß nicht, was das ist" }
    self:
      text: Möchtest du selbst einen Server betreiben?
      answers: { diy: "Ja, das macht mir Spaß", simple: "Nein, lieber einfach" }
  result_eyebrow: Dein Weg
  restart: Noch mal von vorn
  results:
    switch:
      title: Schalte Aloha Social ein
      text: Du bist fast da. Hol dir Aloha Social aus dem App Store in deine Nextcloud, und in ein paar Minuten steht dein eigenes soziales Netzwerk.
      links:
        - { label: Zum Nextcloud App Store, href: "https://apps.nextcloud.com/apps/social" }
        - { label: Admin-Handbuch lesen, href: /de/docs/admin/ }
    install:
      title: Installier Nextcloud selbst
      text: Du bastelst gern? Schön. Installier Nextcloud auf deinem eigenen Computer oder Server und hol dir dann Aloha Social aus dem App Store.
      links:
        - { label: Nextcloud holen, href: "https://nextcloud.com/install/" }
        - { label: Dann Aloha Social dazu, href: "https://apps.nextcloud.com/apps/social" }
    provider:
      title: Lass es einen Anbieter betreiben
      text: Ein Nextcloud-Anbieter kümmert sich um den Server und die Updates, damit du es nicht musst. Dann holst du dir Aloha Social aus dem App Store.
      links:
        - { label: Anbieter finden, href: "https://nextcloud.com/providers/" }
        - { label: Dann Aloha Social dazu, href: "https://apps.nextcloud.com/apps/social" }
    join:
      title: Tritt einem freundlichen Server bei
      text: Du musst nichts betreiben und nichts installieren. Such dir im Aloha Directory einen freundlichen Server aus, leg dein Konto an und lade unten die Apps.
      links:
        - { label: Server finden, href: "https://directory.aloha.social/" }
        - { label: Zu den Apps, href: "#downloads" }
apps_note: Noch keine App? Dein Browser geht auch ♡
apps:
  eyebrow: Schritt 2
  title: Lade die Apps.
  lede: Nimm die, die du brauchst. Du meldest dich überall mit demselben Konto an.
  soon: Bald verfügbar
  footnote: "Für den Anfang brauchst du keine App. Die Web-App gehört zu jedem Server und läuft in jedem modernen Browser, auch auf dem Handy. Apps für Mastodon und Pixelfed können sich ebenfalls anmelden."
  platforms:
    - name: Web
      group: web
      system: Jeder moderne Browser
      icon: globe2
      note: Gehört zu jedem Aloha-Social-Server. Öffne einfach die Adresse deines Servers und melde dich an.
      badge: Kein Download nötig
    - name: Android
      group: android
      system: Smartphones, Tablets und Foldables
      icon: smartphone
      note: Eine native App im Material Design, mit Widgets und Lesen ohne Verbindung.
      stores: [{ label: Google Play, key: android_play }, { label: F-Droid, key: android_fdroid }]
    - name: Linux
      group: desktop
      system: Linux-Desktops
      icon: terminal
      note: Dieselbe Desktop-App, im Look deines Systems.
      stores: [{ label: Herunterladen, key: desktop_linux }]
    - name: iPhone
      group: apple
      system: iOS
      icon: smartphone
      note: Die ganze App, mit Widgets, Teilen und Benachrichtigungen.
      stores: [{ label: App Store, key: apple }]
    - name: iPad
      group: apple
      system: iPadOS
      icon: tablet
      note: Dieselbe App, gemacht für den größeren Bildschirm.
      stores: [{ label: App Store, key: apple }]
    - name: Mac
      group: apple
      system: macOS
      icon: laptop
      note: Eine native Mac-App mit echten Fenstern, Menüs und Tastenkürzeln.
      stores: [{ label: Mac App Store, key: apple_mac }]
    - name: Apple Watch
      group: apple
      system: watchOS
      icon: watch
      note: Timeline, Benachrichtigungen und schnelle Antworten am Handgelenk. Kommt mit der iPhone-App.
      stores: [{ label: App Store, key: apple }]
    - name: Apple TV
      group: apple
      system: tvOS
      icon: tv
      note: Videos und Shorts auf dem großen Bildschirm.
      stores: [{ label: App Store, key: apple }]
    - name: Windows
      group: desktop
      system: Windows 11
      icon: monitor
      note: Die Desktop-App, mit einem Symbol im Infobereich.
      stores: [{ label: Herunterladen, key: desktop_windows }]
    - name: Apple Vision Pro
      group: apple
      system: visionOS
      icon: glasses
      note: Deine Timeline, Fotos und Videos, frei schwebend in deinem Zimmer.
      stores: [{ label: App Store, key: apple }]
    - name: Terminal
      group: terminal
      system: macOS, Linux und Windows
      icon: terminal
      note: "aloha liest, postet und moderiert auf der Kommandozeile oder im Vollbild in deinem Terminal. Auch über SSH."
      stores: [{ label: Herunterladen, key: cli }]
      more: { label: aloha kennenlernen, href: /de/cli/ }
compare_columns: [Web-App, Android, Apple, Desktop, Terminal]
compare:
  - row: Läuft auf
    values:
      - Jedem modernen Browser auf Handy, Tablet oder Computer
      - Android-Smartphones, -Tablets und Foldables
      - iPhone, iPad, Mac, Vision Pro, Apple Watch und Apple TV
      - Mac, Windows und Linux
      - Jedem Terminal auf Mac, Windows und Linux, auch über SSH
  - row: Verbindet sich mit
    values:
      - Deinem eigenen Server
      - Zuerst Aloha Social; auch Mastodon-kompatiblen Servern
      - Zuerst Aloha Social; auch Mastodon-kompatiblen Servern
      - Zuerst Aloha Social; auch Mastodon-kompatiblen Servern
      - Zuerst Aloha Social; auch Mastodon-kompatiblen Servern
  - row: Lizenz
    values: ["AGPL-3.0-or-later, mit dem Server", MIT, MIT, GPL-3.0-or-later, MIT]
---
