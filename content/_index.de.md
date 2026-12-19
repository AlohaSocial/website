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
    preview: /img/readme/profile.jpg
    icon: key-round
    title: Eine Anmeldung, nichts Neues zu lernen
    body: Alle auf deinem Server bekommen eine soziale Adresse wie @du@deine.cloud und melden sich mit dem Login an, den sie schon haben, einschließlich Single Sign-on und Zwei-Faktor.
  - href: /de/why#calm-social-media
    preview: /img/readme/notifications.jpg
    icon: bell
    title: Nichts, das um Aufmerksamkeit bettelt
    body: Like- und Follower-Zahlen sind ausgeblendet, Fremde lassen dein Handy nicht klingeln, und der Feed „Für dich“ sagt dir, warum ein Beitrag drin ist.
  - href: /de/why#privacy-by-default
    preview: /img/readme/composer.jpg
    icon: lock
    title: Privat von Anfang an
    body: Es gibt keine Werbung und keinen Tracking-Code, und kein Karten- oder GIF-Dienst schaut dir über die Schulter. Die Standortdaten deiner Fotos werden entfernt, bevor jemand anderes sie sieht.
  - href: /de/why#big-picture
    preview: /img/readme/admin.jpg
    icon: users
    title: Passt auch für Organisationen
    body: Mehrere Leute können über ein Teamkonto posten, Externe bekommen ein reines Social-Konto, und jeder Moderationsschritt landet im Audit-Log.
# Wohin welche Besucher gehen sollten.
pathways:
  - icon: users
    title: Ich will es nutzen
    body: Finde einen freundlichen Server im Aloha Directory, oder tritt über deine Organisation oder Community bei.
    href: /de/clients
    label: Loslegen
  - icon: server
    title: Ich betreibe einen Server
    body: Installiere die App, verbinde sie mit dem Fediverse und moderiere sie im Alltag.
    href: /docs/admin
    label: Für Admins (Englisch)
  - icon: code2
    title: Ich baue darauf auf
    body: Client-API, Föderationsprotokoll, Betrieb und Architektur sind alle auf GitHub dokumentiert.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Für Entwickler
  - icon: shield-check
    title: Ich will die Details
    body: Wie ein Beitrag reist, was der Server signiert und was er speichert.
    href: https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md
    label: So funktioniert’s
hello: Hallo!
postcard:
  title: Ein Konto, viele Inseln.
  lede: Dein Server ist dein Zuhause. Beiträge segeln zu Freunden in anderen Netzwerken, und ihre Antworten segeln zurück.
  note: jedes Boot bringt einen Beitrag ♡
  center: Dein Aloha-Social-Server
  label: "Eine Postkarte: dein Aloha-Social-Server in der Mitte, verbunden mit Mastodon, Akkoma, Bluesky, Eurosky, PeerTube, Pixelfed und GoToSocial, mit Booten, die Beiträge hin und her bringen."
counts_demo:
  eyebrow: Probier es aus
  title: Leg den Schalter um.
  lede: In den meisten Netzwerken hängt an jedem Beitrag eine Punktetafel. Probier denselben Beitrag mit und ohne.
  note: na los, probier's!
  switch: Like-Zahlen zeigen
  post_label: Ein Beispielbeitrag
  # Jonas Weber aus der Demo-Besetzung (freies Unsplash-Foto von Danielle MacInnes).
  avatar: /img/demo/jonas.jpg
  name: Jonas Weber
  handle: "@jonas@deine.cloud"
  text: Heute Abend mit den Kindern im Meer bei Sonnenuntergang. Das Wasser war perfekt.
  thought_on: "Hm. Sind das genug Likes? Soll ich nochmal posten?"
  thought_off: "Puh. Einfach ein Sonnenuntergang, und die Leute, die sich mitgefreut haben."
---
