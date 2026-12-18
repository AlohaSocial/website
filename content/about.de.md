---
layout: markdown-page
sticker: Hallo, das sind wir
tint: sea
title: "Über uns"
description: "Wer Aloha Social baut, wie das Projekt arbeitet, wie du mitmachst, und das Impressum."
---

Aloha Social ist ein soziales Netzwerk mit offenem Quellcode, das du auf deinem eigenen Server betreibst. Die Server-App steht unter AGPL-3.0-or-later; die nativen Apps haben ihre eigenen Lizenzen. Das Projekt wird offen entwickelt, auf [github.com/AlohaSocial](https://github.com/AlohaSocial).

## Das Team

Aloha Social wird von einem kleinen Kernteam gebaut, zusammen mit Mitwirkenden aus der ganzen Fediverse-Community.

### Kernteam

- Andy Scherzinger
- Benedikt Schächner
- Frank Karlitschek
- Jan C. Borchardt
- Jos Poortvliet

Alle, die etwas beigetragen haben, stehen auf [GitHub](https://github.com/AlohaSocial/social/graphs/contributors).

Dahinter steckt kein geschlossener Kern und kein proprietärer Cloud-Dienst. Server-Code, Web-Client, Übersetzungen, Tests und Doku liegen alle im Repository.

## Wie das Projekt arbeitet

- **Offen entwickelt.** Issues, Pull Requests und Designentscheidungen werden auf GitHub besprochen. Große Änderungen werden im Verzeichnis `docs/` des Repositorys beschrieben, bevor sie gebaut werden.
- **Getestet.** Die CI führt die Unit-Tests und Build-Prüfungen aus. Eigene Jobs prüfen, ob die App mit Nextcloud zusammenspielt und sich mit anderen Diensten richtig versteht.
- **Doku direkt beim Code.** Die Referenzdoku liegt als Markdown im [Verzeichnis docs/](https://github.com/AlohaSocial/social/tree/main/docs) des Repositorys und ändert sich zusammen mit dem Code.
- **Zwei Protokolle, sauber getrennt.** ActivityPub verbindet mit dem Fediverse. Wenn die Admins es einschalten, kann der Server auch Konten im AT Protocol bereitstellen, die Bluesky und Eurosky erreichen. Identitäten und Daten der beiden Protokolle bleiben getrennt.

## Was es kostet

Die Server-App ist freie Software unter AGPL-3.0-or-later; die Apps für Android und Apple und der Kommandozeilen-Client stehen unter MIT-Lizenz, die Desktop-App unter GPL-3.0-or-later. Alle dürfen die Software unter den Bedingungen ihrer Lizenz betreiben, untersuchen, anpassen und daran mitwirken. Ein Hosting-Anbieter kann für den Betrieb Geld verlangen.

## Mach mit

Die [Seite „Mitmachen“](/de/contribute) erklärt Schritt für Schritt, wie du helfen kannst.

- Fehler gefunden oder fehlt dir eine Funktion? [Eröffne ein Issue](https://github.com/AlohaSocial/social/issues).
- Du willst Code oder Übersetzungen beitragen? Fang mit dem [Leitfaden für Mitwirkende](https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md) an.
- Du willst es für deine Organisation betreiben? Das [Admin-Handbuch](/docs/admin) (auf Englisch) beschreibt die Installation auf Nextcloud 34 bis 36 mit PHP 8.3 bis 8.5.
- Du brauchst das Logo? Logos und Farben findest du in [AlohaSocial/Logos](https://github.com/AlohaSocial/Logos).

## Impressum

{{% impressum level=3 %}}

Weitere rechtliche Angaben zu Haftung, Urheberrecht und Marken findest du im vollständigen [Impressum](/de/imprint).
