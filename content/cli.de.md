---
title: Aloha Social für das Terminal
description: "aloha ist der Kommandozeilen-Client von Aloha Social: Lesen, posten, antworten und moderieren im Terminal, als Skript mit JSON oder im Vollbild-Client. Für macOS, Linux und Windows, auch über SSH."
layout: cli
eyebrow: Kommandozeile
hero_title: Aloha Social in deinem Terminal.
lede: "aloha liest, postet, antwortet und moderiert auf der Kommandozeile. Nutze es in Skripten wie jedes andere Werkzeug, oder öffne den Vollbild-Client und behalte die Hände auf der Tastatur."
sticker: Läuft auch über SSH
install_label: aloha holen
source_label: Quellcode auf GitHub
hero_alt: "Der Vollbild-Client von aloha: eine Seitenleiste mit My Feed, For you, Local, Global, Photos, Videos, Activities und Direct messages (die Oberfläche ist hier auf Englisch), daneben Beiträge mit ihren Bildbeschreibungen"
hero_caption: "aloha tui, der Vollbild-Client. Die Maus brauchst du nie."

benefits_eyebrow: Warum du es mögen wirst
benefits_title: Für alle, die im Terminal zu Hause sind.
benefits:
  - icon: terminal
    tint: coral
    title: Schnell
    body: Ein Befehl zeigt deinen Feed, ein zweiter beantwortet einen Beitrag. Es gibt keine Tabs und keine Seiten, auf die du warten musst.
  - icon: braces
    tint: sea
    title: Für Skripte gemacht
    body: "Jeder Befehl antwortet auf Wunsch in JSON, und sein Exit-Code sagt einem Skript, was passiert ist. Poste Release Notes aus der CI oder gib deine gespeicherten Beiträge an `jq` weiter."
  - icon: layout-list
    tint: sun
    title: Auch als Vollbild-Client
    body: "`aloha tui` hat die Tastenkürzel der Web-App, Threads neben deinem Feed, einen Editor für Beiträge und Live-Updates."
  - icon: key-round
    tint: sea
    title: Anmelden von überall
    body: Du bestätigst einen kurzen Code auf deinem Handy oder Laptop. Auf dem Rechner, an dem du sitzt, brauchst du keinen Browser. Deine Anmeldung liegt im Schlüsselbund deines Systems.
  - icon: scan-eye
    tint: sun
    title: Gut lesbar
    body: "Bildbeschreibungen werden immer gezeigt, Bilder erscheinen direkt in Terminals, die sie darstellen können, und `--plain` gibt Screenreadern klaren Text ohne Farben und Symbole."
  - icon: gavel
    tint: coral
    title: Für Moderatorinnen und Moderatoren
    body: Meldungen, Maßnahmen gegen Konten und gesperrte Domains – alles direkt im Terminal.

tour_eyebrow: Eine kurze Tour
tour_title: Alles aus den Apps, Zeile für Zeile.
tour_lede: "Jede Liste nummeriert, was sie zeigt. @1, @2 und @3 meinen also, was du gerade gesehen hast: `aloha like @2` liked den zweiten Beitrag."
tour:
  - title: Lies deinen Feed
    body: "„Mein Feed“, „Für dich“, „Lokal“ und „Global“, ein Hashtag, eine Liste oder deine gespeicherten Beiträge. Fotos kommen mit ihren Beschreibungen."
    commands: ["aloha feed -n 3", "aloha feed local", "aloha feed tag photography"]
    src: /img/cli/feed.png
    width: 1200
    height: 560
    alt: "aloha feed zeigt drei Beiträge mit Autorin, Zeit, Text, Bildbeschreibungen und Zahlen"
  - title: Folge einem Gespräch
    body: Ein Beitrag mit allen Antworten, als Baum. Antworte auf jede davon über ihre Nummer.
    commands: ["aloha show @4", "aloha reply @4 \"Ich bin dabei!\""]
    src: /img/cli/thread.png
    width: 1200
    height: 680
    alt: "aloha show zeigt einen Beitrag und seine Antworten als eingerückten Baum"
  - title: Posten, liken, speichern
    body: Schreib deinen Beitrag direkt in die Zeile, leite ihn per Pipe weiter oder schreib ihn in deinem Editor. Fotos bekommen ihre Beschreibung, Entwürfe und geplante Beiträge funktionieren wie in den Apps.
    commands: ["aloha post --media sea.jpg --alt \"Ein ruhiges violettes Meer\" \"Letztes Licht 🌅\"", "aloha like @1 && aloha save @1"]
    src: /img/cli/post.gif
    width: 1200
    height: 640
    alt: "Ein Foto mit Beschreibung posten, es oben im Feed sehen, dann liken und speichern"
  - title: Behalte deine Aktivitäten im Blick
    body: "Erwähnungen, Boosts und neue Follower in einer Liste. Beantworte Follow-Anfragen und Direktnachrichten, oder lass dir mit `aloha watch` Neues zeigen, sobald es passiert."
    commands: ["aloha activities --unread", "aloha messages send @ben \"Mittagessen morgen?\"", "aloha watch activities"]
    src: /img/cli/activities.png
    width: 1200
    height: 540
    alt: "aloha activities zeigt Erwähnungen mit ihrem Text und Boosts deiner Beiträge"
  - title: Skripte
    body: "`--json` gibt dir die Antwort des Servers unverändert, bereit für `jq`. Ein Token in einer Umgebungsvariable ist alles, was ein Bot braucht."
    commands: ["aloha feed global --json | jq -r '.[].url'", "ALOHA_TOKEN=… aloha post \"v2.1 ist da\""]
    src: /img/cli/json.png
    width: 1200
    height: 470
    alt: "aloha feed mit --json, weitergeleitet an jq, gibt Konten und Links aus"
  - title: Der Vollbild-Client
    body: "Mit j und k bewegst du dich, Enter öffnet einen Thread, l liked, r antwortet. In einem breiten Terminal öffnet sich der Thread neben deinem Feed."
    commands: ["aloha tui"]
    src: /img/cli/tui-thread.png
    width: 1640
    height: 900
    alt: "Der Vollbild-Client mit Seitenleiste, My Feed in der Mitte und einem offenen Thread rechts"
  - title: Anmelden von überall
    body: aloha zeigt einen kurzen Code und einen QR-Code. Bestätige ihn auf einem Gerät, auf dem du angemeldet bist, und das war's. Das klappt sogar auf einem Server, mit dem du per SSH verbunden bist.
    commands: ["aloha login dein.server"]
    src: /img/cli/login.png
    width: 1200
    height: 760
    alt: "aloha login zeigt einen kurzen Code, einen Link und einen QR-Code zum Bestätigen der Anmeldung"

install:
  eyebrow: Installieren
  title: Hol dir aloha.
  lede: Ein kleines Programm für macOS, Linux und Windows, auf Intel und ARM. Das erste Release ist unterwegs; bis dahin baust du es mit Go und meldest dich an.
  now:
    - go install github.com/alohasocial/cli/cmd/aloha@latest
    - aloha login dein.server
  requirements: "Zum Bauen brauchst du Go 1.26 oder neuer. aloha funktioniert mit jedem Aloha-Social-Server und auch mit anderen Mastodon-kompatiblen Servern, dort ohne die Extras von Aloha Social. Alle Befehle stehen in der [README](https://github.com/AlohaSocial/cli#readme) (Englisch)."
  soon_title: Mit dem ersten Release
  soon:
    - { label: "macOS und Linux (Homebrew)", command: "brew install alohasocial/tap/aloha" }
    - { label: Windows, command: "winget install AlohaSocial.CLI" }
    - { label: "Windows (Scoop)", command: "scoop install aloha" }
    - { label: "Debian, Ubuntu, Fedora", command: ".deb- und .rpm-Pakete" }
  soon_note: Bald verfügbar

cta:
  title: Ein Konto, in jeder App.
  body: aloha meldet sich mit demselben Konto an wie die Web-App und die Apps für Handy, Tablet und Computer.
  primary: Alle Apps ansehen
---
