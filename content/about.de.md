---
layout: markdown-page
sticker: Offen gebaut, mit Sorgfalt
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

Es gibt keinen geschlossenen Kern und keinen proprietären Cloud-Dienst. Alles, was die App tut, steht im Repository: Server-Code, Web-Client, Übersetzungen, Tests und Dokumentation.

## Wie das Projekt arbeitet

- **Offen entwickelt.** Issues, Pull Requests und Designentscheidungen werden auf GitHub besprochen. Große Änderungen werden im Verzeichnis `docs/` des Repositorys beschrieben, bevor sie gebaut werden.
- **In Schichten getestet.** Die CI führt Unit-Test-Suites und Build-Prüfungen aus; Integrations- und Interoperabilitätsjobs für die Protokolle decken eingerichtete Wege über Nextcloud und externe Dienste ab.
- **Aus dem Code dokumentiert.** Die Referenzdokumentation ist als Markdown im [Verzeichnis docs/](https://github.com/AlohaSocial/social/tree/main/docs) des Repositorys geschrieben, direkt neben dem Code, den sie beschreibt.
- **Föderiert, mit klaren Grenzen zwischen den Protokollen.** ActivityPub verbindet mit dem Fediverse. Optionales natives Hosting über das AT Protocol kann mit Bluesky und Eurosky verbinden, wenn die Admins es aktivieren und einrichten; die beiden Protokolle haben getrennte Identitäten und Datenflüsse.

## Was es kostet

Die Server-App ist freie Software unter AGPL-3.0-or-later; die Apps für Android und Apple und der Kommandozeilen-Client stehen unter MIT-Lizenz, die Desktop-App unter GPL-3.0-or-later. Alle dürfen die Software unter den Bedingungen ihrer Lizenz betreiben, untersuchen, anpassen und daran mitwirken. Ein Hosting-Anbieter kann für den Betrieb Geld verlangen.

## Mach mit

Die [Seite „Mitmachen“](/de/contribute) erklärt Schritt für Schritt, wie du helfen kannst.

- **Einen Fehler melden oder eine Funktion wünschen** — [eröffne ein Issue](https://github.com/AlohaSocial/social/issues).
- **Code oder Übersetzungen beitragen** — siehe den [Leitfaden für Mitwirkende](https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md).
- **Es für deine Organisation betreiben** — das [Admin-Handbuch](/docs/admin) (auf Englisch) beschreibt die Installation auf Nextcloud 34 bis 36 mit PHP 8.3 bis 8.5.
- **Die Marke nutzen** — Logos und Farben findest du in [AlohaSocial/Logos](https://github.com/AlohaSocial/Logos).

## Impressum

{{% impressum level=3 %}}

Weitere rechtliche Angaben zu Haftung, Urheberrecht und Marken findest du im vollständigen [Impressum](/de/imprint).
