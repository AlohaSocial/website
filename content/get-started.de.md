---
title: Loslegen
description: Nutze Aloha Social auf einem Server, den deine Organisation betreibt, oder richte es auf deinem eigenen Server ein.
layout: get-started
paths:
  - number: "01"
    icon: book-open
    title: Ich will Aloha Social nutzen
    summary: Du brauchst ein Konto auf einem Server, auf dem Aloha Social läuft. Frag deine Organisation oder Community, ob sie einen hat — und wenn nicht, schick ihnen diese Seite.
    steps:
      - Frag deine Organisation oder Community, ob sie einen Server mit Aloha Social betreibt und Konten vergibt.
      - Lies vor der Registrierung die Regeln für die Anmeldung und die Community-Richtlinien des Servers.
      - Öffne die Web-App in einem beliebigen Browser, oder installiere die native App für Android oder ein Apple-Gerät — es ist dasselbe Konto und dieselbe Timeline.
    links:
      - { label: Benutzerhandbuch (EN), href: /docs/user, primary: true }
      - { label: Apps und Downloads ansehen, href: /de/clients, primary: false }
  - number: "02"
    icon: wrench
    title: Ich will Aloha Social einrichten
    summary: Installiere die App, führe die Prüfungen aus, und dein Server ist ein soziales Netzwerk. Du brauchst Nextcloud 34 bis 36 mit PHP 8.3 bis 8.5.
    steps:
      - Installiere Aloha Social aus dem Nextcloud App Store, oder baue es aus dem Quellcode.
      - Setze die öffentliche URL, aktiviere WebFinger und plane die Hintergrundjobs ein.
      - Führe `occ social:check:install` aus und teste die Föderation, bevor du Leute einlädst.
    links:
      - { label: Admin-Handbuch (EN), href: /docs/admin, primary: true }
---
