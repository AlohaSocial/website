---
title: Aloha Social
layout: home
# "So funktioniert's": was die Organisation festlegt, die einen Server betreibt.
inside:
  - term: Wer beitreten kann
    note: Die Registrierung kann offen sein, eine Freigabe brauchen oder nur mit Einladung funktionieren. Mitglieder, Kunden oder die Öffentlichkeit können ein reines Social-Konto bekommen.
  - term: Moderation
    note: Verwarnen, als heikel markieren, einschränken, entfernen oder sperren. Jede Aktion nennt die moderierende Person und wird in einem Audit-Log festgehalten.
  - term: Wo die Daten liegen
    note: Beiträge, Medien und Statistiken bleiben auf dem eigenen Server der Organisation, unter ihren eigenen Regeln für Backups und Aufbewahrung.
  - term: Frei zu gehen
    note: Alle können ihre Beiträge und Medien vollständig exportieren oder mit ihrem Konto auf einen anderen Server umziehen und ihre Follower mitnehmen.
# Kompatible Dienste und Netzwerke, die mit Aloha Social funktionieren
compatibleServices:
  - name: ActivityPub
    description: Fediverse-Identitäten und föderierte Inhalte
  - name: Mastodon
    description: Folgen, antworten und Mastodon-Apps nutzen
  - name: Pixelfed
    description: Fotos und Storys
  - name: PeerTube
    description: Videokanäle in beide Richtungen
  - name: GoToSocial
    description: Zusammenarbeit über ActivityPub
  - name: Akkoma
    description: Zusammenarbeit über ActivityPub
  - name: Bluesky
    description: Optional, wenn die Admins es einrichten
  - name: Eurosky
    description: Optional, wenn die Admins es einrichten
# Die Highlights von "Warum Aloha Social", verlinkt mit ihren Gründen auf /de/why.
highlights:
  - href: /de/why#big-picture
    icon: key-round
    title: Eine Anmeldung, nichts Neues zu lernen
    body: Alle auf deinem Server bekommen eine soziale Adresse wie @du@deine.cloud und melden sich mit dem Login an, den sie schon haben, einschließlich Single Sign-on und Zwei-Faktor.
  - href: /de/why#calm-social-media
    icon: bell
    title: Ruhig von Grund auf
    body: Keine Like- oder Follower-Zahlen, kein Gebimmel von Fremden und ein Feed „Für dich“, der dir sagt, warum jeder Beitrag da ist.
  - href: /de/why#privacy-by-default
    icon: lock
    title: Privat von Anfang an
    body: Keine Werbung, kein Tracking-Code, keine Karten- oder GIF-Dienste. Fotos verlieren ihre Standortdaten, bevor jemand anderes sie sieht.
  - href: /de/why#organisations
    icon: users
    title: Gemacht für Organisationen
    body: Teamkonten, reine Social-Registrierungen für Externe und Moderation mit vollständigem Audit-Log.
# Wohin welche Besucher gehen sollten.
pathways:
  - icon: users
    title: Ich will es nutzen
    body: Tritt über deine Organisation oder Community bei, oder bitte sie, es einzurichten.
    href: /de/get-started
    label: Loslegen
  - icon: server
    title: Ich betreibe einen Server
    body: Installiere die App, verbinde sie mit dem Fediverse und moderiere sie im Alltag.
    href: /docs/admin
    label: Für Admins (Englisch)
  - icon: code2
    title: Ich baue darauf auf
    body: Die Client-API, das Föderationsprotokoll, Betrieb und Architektur, alles offen.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Für Entwickler
  - icon: shield-check
    title: Ich will die Details
    body: Wie ein Beitrag reist, was der Server signiert und was er speichert.
    href: https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md
    label: So funktioniert’s
---
