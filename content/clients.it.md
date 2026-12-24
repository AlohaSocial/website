---
title: App e download
description: "Inizia con Aloha Social: gestisci il tuo server o entra in uno con account gratuiti, poi scarica le app per dispositivi Apple, Android, Windows, Linux e il terminale."
layout: clients
# The old Get started page now leads here.
aliases: [get-started]
hero:
  title: Aloha Social in due passi.
  lede: Prima ti serve un account su un server, il tuo oppure uno gestito da qualcun altro. Poi scegli le app per i tuoi dispositivi.
account:
  eyebrow: Passo 1
  title: Crea il tuo account.
  lede: Aloha Social vive sui server. Gestiscine uno per te, la tua famiglia o la tua organizzazione, oppure entra in uno gestito da qualcun altro.
  paths:
    - label: Il tuo server
      icon: server
      title: Gestisci il tuo server Aloha Social
      summary: Aloha Social è un'app per Nextcloud. Se hai un server Nextcloud, sei a due clic dal tuo social network. Serve Nextcloud da 34 a 36 con PHP da 8.3 a 8.5.
      steps:
        - "Procurati Nextcloud: [installalo tu](https://nextcloud.com/install/) sul tuo computer o server, oppure fallo gestire da un [fornitore Nextcloud](https://nextcloud.com/providers/)."
        - "In Nextcloud apri **Applicazioni**, cerca **Aloha Social** e fai clic su **Scarica e abilita**. La trovi anche nel [Nextcloud App Store](https://apps.nextcloud.com/apps/social)."
        - Esegui i controlli della guida per amministratori, poi invita le tue persone. Ognuno accede con l'account che ha già e riceve un indirizzo come @tu@tua.cloud.
      links:
        - { label: Leggi la guida per amministratori, href: /it/docs/admin/ }
        - { label: Scarica Nextcloud, href: "https://nextcloud.com/install/" }
    - label: Il server di qualcun altro
      icon: users
      title: Entra in un server che offre account gratuiti
      summary: Molti server Aloha Social accolgono volentieri nuove persone e offrono account gratuiti. Non devi gestire niente tu.
      steps:
        - "Trova un server accogliente nell'[Aloha Directory](https://directory.aloha.social/), oppure chiedi ad amici, famiglia o alla tua organizzazione se ne gestiscono uno."
        - Leggi le regole del server, poi crea il tuo account.
        - Scarica le app qui sotto e accedi. Il tuo account funziona su ogni dispositivo.
      links:
        - { label: Trova un server, href: "https://directory.aloha.social/" }
        - { label: Leggi la guida per chi lo usa, href: /it/docs/user/ }
# "Find your way" quiz above the two paths. The order of the questions and answers
# and the decision rules live in layouts/clients.html; this block is only the copy.
quiz:
  title: Trova la tua strada
  intro: Non sai quale strada fa per te? Tre domande veloci.
  questions:
    who:
      text: Per chi è?
      answers: { me: Solo per me, people: Per famiglia e amici, org: Per la mia organizzazione o comunità }
    nextcloud:
      text: Usi già Nextcloud?
      answers: { have: "Sì", none: "No", unsure: Non so cosa sia }
    self:
      text: Ti piacerebbe gestire tu un server?
      answers: { diy: "Sì, mi diverte", simple: "No, preferisco la via semplice" }
  result_eyebrow: La tua strada
  restart: Ricomincia
  results:
    switch:
      title: Attiva Aloha Social
      text: Ci sei quasi. Aggiungi Aloha Social al tuo Nextcloud dall'App Store, e in pochi minuti il tuo social network è pronto.
      links:
        - { label: Nextcloud App Store, href: "https://apps.nextcloud.com/apps/social" }
        - { label: Leggi la guida per amministratori, href: /it/docs/admin/ }
    install:
      title: Installa Nextcloud in autonomia
      text: Ti piace smanettare? Benissimo. Installa Nextcloud sul tuo computer o server, poi aggiungi Aloha Social dall'App Store.
      links:
        - { label: Scarica Nextcloud, href: "https://nextcloud.com/install/" }
        - { label: Poi aggiungi Aloha Social, href: "https://apps.nextcloud.com/apps/social" }
    provider:
      title: Affidalo a un fornitore
      text: Un fornitore Nextcloud si occupa del server e degli aggiornamenti, così non devi farlo tu. Poi aggiungi Aloha Social dall'App Store.
      links:
        - { label: Trova un fornitore, href: "https://nextcloud.com/providers/" }
        - { label: Poi aggiungi Aloha Social, href: "https://apps.nextcloud.com/apps/social" }
    join:
      title: Entra in un server accogliente
      text: Non devi gestire né installare niente. Scegli un server accogliente dall'Aloha Directory, crea il tuo account e scarica le app qui sotto.
      links:
        - { label: Trova un server, href: "https://directory.aloha.social/" }
        - { label: Vedi le app, href: "#downloads" }
apps_note: Ancora nessuna app? Va bene anche il browser ♡
apps:
  eyebrow: Passo 2
  title: Scarica le app.
  lede: Scegli quelle che ti servono. Accedi a tutte con lo stesso account.
  soon: In arrivo
  footnote: "Per iniziare non ti serve un'app. L'app web arriva con ogni server e funziona in qualsiasi browser moderno, anche sul telefono. Anche le app di Mastodon e Pixelfed possono accedere."
  platforms:
    - name: Web
      group: web
      system: Qualsiasi browser moderno
      icon: globe2
      note: Arriva con ogni server Aloha Social. Basta aprire l'indirizzo del tuo server e accedere.
      badge: Nessun download
    - name: Android
      group: android
      system: Telefoni, tablet e pieghevoli
      icon: smartphone
      note: Un'app nativa in Material Design, con widget e lettura offline.
      stores: [{ label: Google Play, key: android_play }, { label: F-Droid, key: android_fdroid }]
    - name: Linux
      group: desktop
      system: Desktop Linux
      icon: terminal
      note: La stessa app desktop, con l'aspetto del tuo sistema.
      stores: [{ label: Scarica, key: desktop_linux }]
    - name: iPhone
      group: apple
      system: iOS
      icon: smartphone
      note: L'app completa, con widget, condivisione e notifiche.
      stores: [{ label: App Store, key: apple }]
    - name: iPad
      group: apple
      system: iPadOS
      icon: tablet
      note: La stessa app, pensata per lo schermo più grande.
      stores: [{ label: App Store, key: apple }]
    - name: Mac
      group: apple
      system: macOS
      icon: laptop
      note: Un'app Mac nativa con vere finestre, menu e scorciatoie da tastiera.
      stores: [{ label: Mac App Store, key: apple_mac }]
    - name: Apple Watch
      group: apple
      system: watchOS
      icon: watch
      note: Timeline, notifiche e risposte rapide al polso. Arriva con l'app per iPhone.
      stores: [{ label: App Store, key: apple }]
    - name: Apple TV
      group: apple
      system: tvOS
      icon: tv
      note: Video e Shorts sul grande schermo.
      stores: [{ label: App Store, key: apple }]
    - name: Windows
      group: desktop
      system: Windows 11
      icon: monitor
      note: L'app desktop, con un'icona nell'area di notifica.
      stores: [{ label: Scarica, key: desktop_windows }]
    - name: Apple Vision Pro
      group: apple
      system: visionOS
      icon: glasses
      note: La tua timeline, le foto e i video, sospesi nella tua stanza.
      stores: [{ label: App Store, key: apple }]
    - name: Terminale
      group: terminal
      system: macOS, Linux e Windows
      icon: terminal
      note: "aloha legge, pubblica e modera dalla riga di comando, oppure a schermo intero nel tuo terminale. Funziona anche via SSH."
      stores: [{ label: Scarica, key: cli }]
      more: { label: Scopri aloha, href: /it/cli/ }
compare_columns: [App web, Android, Apple, Desktop, Terminale]
compare:
  - row: Funziona su
    values:
      - Qualsiasi browser moderno su telefono, tablet o computer
      - Telefoni, tablet e pieghevoli Android
      - iPhone, iPad, Mac, Vision Pro, Apple Watch e Apple TV
      - Mac, Windows e Linux
      - Qualsiasi terminale su Mac, Windows e Linux, anche via SSH
  - row: Si collega a
    values:
      - Il tuo server
      - Prima di tutto Aloha Social; anche server compatibili con Mastodon
      - Prima di tutto Aloha Social; anche server compatibili con Mastodon
      - Prima di tutto Aloha Social; anche server compatibili con Mastodon
      - Prima di tutto Aloha Social; anche server compatibili con Mastodon
  - row: Licenza
    values: ["AGPL-3.0-or-later, insieme al server", MIT, MIT, GPL-3.0-or-later, MIT]
---
