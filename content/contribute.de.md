---
title: Mitmachen
description: "Hilf mit bei Aloha Social: Fehler melden, Ideen vorschlagen, übersetzen, gestalten, Code schreiben oder die Dokumentation verbessern. Alles passiert offen auf GitHub."
layout: contribute
ways:
  - icon: bug
    tint: coral
    title: Einen Fehler melden
    body: Dir ist etwas Seltsames aufgefallen? Erzähl uns, was du gemacht hast, was du erwartet hast und was stattdessen passiert ist. Die Vorlage für Issues führt dich durch.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Issue eröffnen
  - icon: lightbulb
    tint: sun
    title: Eine Idee vorschlagen
    body: Dir fehlt etwas? Sag uns, was du dir wünschst und warum. Bei einer größeren Änderung eröffne erst ein Issue, damit wir darüber reden können, bevor jemand Code schreibt.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Idee teilen
  - icon: languages
    tint: sea
    title: Übersetzen
    body: Übersetzt wird auf Transifex, wo schon viele Freiwillige mitmachen. Such dir deine Sprache aus und fang mit ein paar Texten an.
    href: https://app.transifex.com/nextcloud/
    label: Auf Transifex mitmachen
  - icon: code2
    tint: coral
    title: Code schreiben
    body: Server und Web-App, die Android-App und die Apple-App nehmen alle Pull Requests an. Issues mit dem Label „good first issue“ sind ein guter Einstieg.
    href: https://github.com/AlohaSocial/social/labels/good%20first%20issue
    label: Erstes Issue finden
  - icon: palette
    tint: sun
    title: Gestalten
    body: Skizziere einen ruhigeren Bildschirm, poliere ein Symbol oder teste einen Ablauf und sag uns, wo er sich holprig angefühlt hat. Designfragen tragen das Label „design“.
    href: https://github.com/AlohaSocial/social/labels/design
    label: Design-Issues ansehen
  - icon: book-open
    tint: sea
    title: Die Dokumentation verbessern
    body: Die Anleitungen liegen im Repository direkt neben dem Code. Ein klarerer Satz oder ein behobener Tippfehler ist ein Pull Request wie jeder andere.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Dokumentation ansehen
steps:
  - title: Such dir etwas aus
    body: Nimm ein Issue mit dem Label „good first issue“ oder „help wanted“, oder eröffne eins für deine eigene Idee. Sag im Issue Hallo, damit niemand dieselbe Arbeit doppelt macht.
  - title: Forken und Branch anlegen
    body: Forke das Repository auf GitHub, klone deinen Fork und lege einen Branch für deine Änderung an.
  - title: Bau es, mit einem Test
    body: Ein Fix kommt mit einem Test, der ohne ihn fehlschlägt. Wenn du einen Befehl, eine Einstellung oder eine Route hinzufügst, aktualisiere die Dokumentation im selben Pull Request.
  - title: Abzeichnen und committen
    body: "Zeichne jeden Commit mit `git commit -s` ab. Diese Zeile bestätigt, dass du die Änderung beitragen darfst. Commit-Nachrichten nennen einen Bereich: `fix(timeline): …`."
  - title: Einen Pull Request eröffnen
    body: Ein Anliegen pro Pull Request. Die automatischen Prüfungen laufen, jemand aus dem Team macht ein Review, und gemeinsam macht ihr ihn bereit zum Mergen.
repos:
  - name: Server und Web-App
    repo: AlohaSocial/social
    body: Die App selbst, mit dem Web-Client, der dazugehört. Föderation, die Client-API, Moderation und alles, was du im Browser siehst.
    chips: [PHP, Vue, JavaScript, AGPL-3.0]
    check: composer run test:unit
    guide: https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md
  - name: Aloha für Android
    repo: AlohaSocial/Android
    body: Eine native App für Smartphones, Tablets und Foldables, die auch ohne Verbindung funktioniert. Sie nutzt Material Design.
    chips: [Kotlin, Jetpack Compose, MIT]
    check: ./gradlew alohaUnitTests
    guide: https://github.com/AlohaSocial/Android/blob/main/CONTRIBUTING.md
  - name: Aloha für Apple-Plattformen
    repo: AlohaSocial/Apple
    body: Eine App für iPhone, iPad, Mac, Vision Pro, Apple Watch und Apple TV, ohne Code von Drittanbietern.
    chips: [Swift 6, SwiftUI, MIT]
    check: swift test
    guide: https://github.com/AlohaSocial/Apple/blob/main/CONTRIBUTING.md
rules:
  - title: Zeichne jeden Commit ab
    body: "`git commit -s` fügt die Zeile für das Developer Certificate of Origin hinzu. Nur du kannst sie hinzufügen."
  - title: Ein Anliegen pro Pull Request
    body: Kleine, fokussierte Änderungen werden schneller geprüft und eher gemergt.
  - title: Tests gehören zur Änderung
    body: Die Prüfungen, die du lokal laufen lässt, sind dieselben wie in der CI, also überrascht dich später nichts.
  - title: KI-Werkzeug genutzt? Sag es.
    body: "Füge einen `Assisted-by:`-Trailer hinzu und erwähne es im Pull Request. Für jede Zeile bleibt ein Mensch verantwortlich."
  - title: Sei freundlich und geduldig
    body: Hinter jedem Review sitzt ein Mensch. Die App-Repositorys haben einen Verhaltenskodex, und der gilt überall im Projekt.
---
