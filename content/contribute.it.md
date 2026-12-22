---
title: Contribuisci
description: "Aiuta a costruire Aloha Social: segnala bug, proponi idee, traduci, progetta, scrivi codice o migliora la documentazione. Tutto avviene apertamente su GitHub."
layout: contribute
ways:
  - icon: bug
    tint: coral
    title: Segnala un bug
    body: Hai notato qualcosa di strano? Raccontaci cosa hai fatto, cosa ti aspettavi e cosa è successo invece. Il modello della issue ti guida passo per passo.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Apri una issue
  - icon: lightbulb
    tint: sun
    title: Proponi un'idea
    body: Ti manca qualcosa? Dicci cosa vorresti e perché. Se è una modifica più grande, apri prima una issue, così possiamo parlarne prima che qualcuno scriva codice.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Condividi un'idea
  - icon: languages
    tint: sea
    title: Traduci
    body: Le traduzioni si fanno su Transifex, dove lavorano già tanti volontari e volontarie. Scegli la tua lingua e comincia con qualche stringa.
    href: https://app.transifex.com/nextcloud/
    label: Partecipa su Transifex
  - icon: code2
    tint: coral
    title: Scrivi codice
    body: Il server e l'app web, l'app Android e l'app Apple accettano tutti pull request. Le issue con l'etichetta “good first issue” sono un buon punto di partenza.
    href: https://github.com/AlohaSocial/social/labels/good%20first%20issue
    label: Trova una prima issue
  - icon: palette
    tint: sun
    title: Design
    body: Disegna una schermata più tranquilla, rifinisci un'icona, oppure prova un flusso e dicci dove ti è sembrato goffo. Le questioni di design hanno l'etichetta “design”.
    href: https://github.com/AlohaSocial/social/labels/design
    label: Vedi le issue di design
  - icon: book-open
    tint: sea
    title: Migliora la documentazione
    body: Le guide stanno nel repository accanto al codice. Una frase più chiara o un errore di battitura corretto è una pull request come le altre.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Sfoglia la documentazione
steps:
  - title: Trova qualcosa da fare
    body: Scegli una issue con l'etichetta “good first issue” o “help wanted”, oppure aprine una per una tua idea. Saluta nella issue, così nessuno fa lo stesso lavoro due volte.
  - title: Fork e branch
    body: Fai il fork del repository su GitHub, clona il tuo fork e crea un branch per la tua modifica.
  - title: Realizzala, con un test
    body: Una correzione arriva con un test che fallisce senza di essa. Se aggiungi un comando, un'impostazione o una route, aggiorna la documentazione nella stessa pull request.
  - title: Firma e fai il commit
    body: "Firma ogni commit con `git commit -s`. Quella riga certifica che hai il diritto di proporre la modifica. I messaggi di commit indicano un ambito: `fix(timeline): …`."
  - title: Apri una pull request
    body: Un solo tema per pull request. I controlli automatici partono, una persona del team fa la revisione e insieme la preparate per il merge.
repos:
  - name: Server e app web
    repo: AlohaSocial/social
    body: L'app vera e propria, con il client web che la accompagna. Federazione, API per i client, moderazione e tutto quello che vedi nel browser.
    chips: [PHP, Vue, JavaScript, AGPL-3.0]
    check: composer run test:unit
    guide: https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md
  - name: Aloha for Android
    repo: AlohaSocial/Android
    body: Un'app nativa per telefoni, tablet e pieghevoli che funziona anche offline. Usa Material Design.
    chips: [Kotlin, Jetpack Compose, MIT]
    check: ./gradlew alohaUnitTests
    guide: https://github.com/AlohaSocial/Android/blob/main/CONTRIBUTING.md
  - name: Aloha for Apple platforms
    repo: AlohaSocial/Apple
    body: Un'unica app per iPhone, iPad, Mac, Vision Pro, Apple Watch e Apple TV, senza codice di terze parti.
    chips: [Swift 6, SwiftUI, MIT]
    check: swift test
    guide: https://github.com/AlohaSocial/Apple/blob/main/CONTRIBUTING.md
rules:
  - title: Firma ogni commit
    body: "`git commit -s` aggiunge la riga del Developer Certificate of Origin. Solo tu puoi aggiungerla."
  - title: Un solo tema per pull request
    body: Le modifiche piccole e mirate vengono revisionate più in fretta e integrate prima.
  - title: I test arrivano con la modifica
    body: I controlli che esegui in locale sono gli stessi della CI, così dopo non ci sono sorprese.
  - title: Hai usato uno strumento di IA? Dillo.
    body: "Aggiungi un trailer `Assisted-by:` e segnalalo nella pull request. Una persona resta responsabile di ogni riga."
  - title: Sii gentile e paziente
    body: Dall'altra parte di ogni revisione c'è una persona. I repository delle app hanno un codice di condotta, e vale ovunque nel progetto.
---
