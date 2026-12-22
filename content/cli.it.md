---
title: Aloha Social per il terminale
description: "aloha è il client da riga di comando di Aloha Social: leggi, pubblica, rispondi e modera dal terminale, usalo negli script con JSON oppure nel client a schermo intero."
layout: cli
eyebrow: Riga di comando
hero_title: Aloha Social nel tuo terminale.
lede: "aloha legge, pubblica, risponde e modera dalla riga di comando. Usalo negli script come qualsiasi altro strumento, oppure apri il client a schermo intero e tieni le mani sulla tastiera."
sticker: Funziona via SSH
install_label: Scarica aloha
source_label: Codice su GitHub
hero_alt: "Il client a schermo intero di aloha: una barra laterale con My Feed, For you, Local, Global, Photos, Videos, Activities e Direct messages (qui l'interfaccia è in inglese), e un feed di post con le descrizioni delle foto"
hero_caption: "aloha tui, il client a schermo intero. Il mouse non ti serve mai."

benefits_eyebrow: Perché ti piacerà
benefits_title: Per chi vive nel terminale.
benefits:
  - icon: terminal
    tint: coral
    title: Veloce
    body: Un comando mostra il tuo feed, un altro risponde a un post. Niente schede e niente pagine da aspettare.
  - icon: braces
    tint: sea
    title: Fatto per gli script
    body: "Ogni comando può rispondere in JSON, e il suo codice di uscita dice allo script cosa è successo. Pubblica le note di rilascio dalla CI, oppure passa i tuoi post salvati a `jq`."
  - icon: layout-list
    tint: sun
    title: Anche a schermo intero
    body: "`aloha tui` ha le scorciatoie da tastiera dell'app web, i thread accanto al feed, un editor per i post e aggiornamenti in tempo reale."
  - icon: key-round
    tint: sea
    title: Accedi ovunque
    body: Approvi un codice breve sul telefono o sul portatile, quindi sulla macchina che stai usando non serve un browser. L'accesso resta nel portachiavi del tuo sistema.
  - icon: scan-eye
    tint: sun
    title: Facile da leggere
    body: "Le descrizioni delle foto si vedono sempre, le immagini compaiono direttamente nei terminali che sanno disegnarle, e `--plain` dà agli screen reader un testo pulito, senza colori né simboli."
  - icon: gavel
    tint: coral
    title: Per chi modera
    body: Segnalazioni, azioni sugli account e domini bloccati si possono gestire tutti dal terminale.

tour_eyebrow: Un giro veloce
tour_title: Tutto quello che fai nelle app, una riga alla volta.
tour_lede: "Ogni elenco numera quello che mostra, quindi @1, @2 e @3 indicano quello che hai appena visto: `aloha like @2` mette “Mi piace” al secondo post."
tour:
  - title: Leggi il tuo feed
    body: "“Il mio feed”, “Per te”, “Locale” e “Globale”, un hashtag, una lista o i tuoi post salvati. Le foto arrivano con le loro descrizioni."
    commands: ["aloha feed -n 3", "aloha feed local", "aloha feed tag photography"]
    src: /img/cli/feed.png
    width: 1200
    height: 560
    alt: "aloha feed stampa tre post con autori, orari, testi, descrizioni delle foto e conteggi"
  - title: Segui una conversazione
    body: Un post e tutte le sue risposte, ad albero. Rispondi a ognuna tramite il suo numero.
    commands: ["aloha show @4", "aloha reply @4 \"Count me in!\""]
    src: /img/cli/thread.png
    width: 1200
    height: 680
    alt: "aloha show stampa un post e le sue risposte come un albero rientrato"
  - title: Pubblica, metti “Mi piace” e salva
    body: Scrivi il post direttamente sulla riga, passalo con una pipe o scrivilo nel tuo editor. Le foto ricevono la loro descrizione, e bozze e post programmati funzionano come nelle app.
    commands: ["aloha post --media sea.jpg --alt \"A calm violet sea\" \"Last light 🌅\"", "aloha like @1 && aloha save @1"]
    src: /img/cli/post.mp4
    poster: /img/cli/post-poster.jpg
    width: 1200
    height: 640
    alt: "Pubblicare una foto con la sua descrizione, vederla in cima al feed, poi mettere “Mi piace” e salvarla"
  - title: Tieni d'occhio le tue attività
    body: "Menzioni, boost e nuovi follower in un unico elenco. Rispondi alle richieste di follow e ai messaggi diretti, oppure lascia che `aloha watch` ti mostri le novità mentre succedono."
    commands: ["aloha activities --unread", "aloha messages send @ben \"Lunch tomorrow?\"", "aloha watch activities"]
    src: /img/cli/activities.png
    width: 1200
    height: 540
    alt: "aloha activities elenca le menzioni con il loro testo e i boost dei tuoi post"
  - title: Usalo negli script
    body: "`--json` ti dà la risposta del server così com'è, pronta per `jq`. A un bot basta un token in una variabile d'ambiente."
    commands: ["aloha feed global --json | jq -r '.[].url'", "ALOHA_TOKEN=… aloha post \"v2.1 is out\""]
    src: /img/cli/json.png
    width: 1200
    height: 470
    alt: "aloha feed con --json passato a jq, che stampa account e link"
  - title: Il client a schermo intero
    body: "Ti muovi con j e k, apri un thread con Invio, metti “Mi piace” con l, rispondi con r. In un terminale largo il thread si apre accanto al feed."
    commands: ["aloha tui"]
    src: /img/cli/tui-thread.png
    width: 1640
    height: 900
    alt: "Il client a schermo intero con la barra laterale, My Feed al centro e un thread aperto a destra"
  - title: Accedi da ovunque
    body: aloha mostra un codice breve e un codice QR. Approvalo su un qualsiasi dispositivo dove hai già fatto l'accesso, e hai finito. Funziona anche su un server a cui sei collegato via SSH.
    commands: ["aloha login your.server"]
    src: /img/cli/login.png
    width: 1200
    height: 760
    alt: "aloha login mostra un codice breve, un link e un codice QR per approvare l'accesso"

install:
  eyebrow: Installa
  title: Scarica aloha.
  lede: Un piccolo programma per macOS, Linux e Windows, su Intel e ARM. La prima release è in arrivo; nel frattempo compilalo con Go e accedi.
  now:
    - go install github.com/alohasocial/cli/cmd/aloha@latest
    - aloha login your.server
  requirements: "Per compilarlo serve Go 1.26 o successivo. aloha funziona con ogni server Aloha Social, e anche con altri server compatibili con Mastodon, senza le funzioni extra di Aloha Social. Il [README](https://github.com/AlohaSocial/cli#readme) (in inglese) elenca tutti i comandi."
  soon_title: Con la prima release
  soon:
    - { label: "macOS e Linux (Homebrew)", command: "brew install alohasocial/tap/aloha" }
    - { label: Windows, command: "winget install AlohaSocial.CLI" }
    - { label: "Windows (Scoop)", command: "scoop install aloha" }
    - { label: "Debian, Ubuntu, Fedora", command: "pacchetti .deb e .rpm" }
  soon_note: In arrivo

cta:
  title: Un account, in ogni app.
  body: aloha accede con lo stesso account dell'app web e delle app per telefono, tablet e computer.
  primary: Vedi tutte le app
---
