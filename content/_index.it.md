---
title: Aloha Social
layout: home
# "How it works": what the organisation running a server decides.
inside:
  - term: Chi può iscriversi
    note: La registrazione può essere aperta, richiedere un'approvazione o funzionare solo su invito. Membri, clienti o il pubblico possono ricevere un account solo social.
  - term: Moderazione
    note: Avvisare, segnare come sensibile, limitare, rimuovere o sospendere. Ogni azione riporta il nome di chi modera e viene registrata in un log di audit.
  - term: Dove stanno i dati
    note: Post, media e statistiche restano sul server dell'organizzazione, con le sue regole di backup e di conservazione.
  - term: Liberi di andarsene
    note: Chiunque può esportare tutti i propri post e media, oppure spostare l'account su un altro server e portare con sé i propri follower.
# Compatible services and networks that work with Aloha Social
compatibleServices:
  - name: ActivityPub
    description: Identità del Fediverso e contenuti federati
  - name: Mastodon
    description: Segui, rispondi e usa le app di Mastodon
  - name: Pixelfed
    description: Foto e storie
  - name: PeerTube
    description: Canali video in entrambe le direzioni
  - name: GoToSocial
    description: Interoperabilità tramite ActivityPub
  - name: Akkoma
    description: Interoperabilità tramite ActivityPub
  - name: Bluesky
    description: Facoltativo, se l'admin lo configura
  - name: Eurosky
    description: Facoltativo, se l'admin lo configura
# Why-Aloha-Social highlights, linked to their reasons on /why.
highlights:
  - href: /it/why/#big-picture
    preview: /img/readme/profile.jpg
    icon: key-round
    title: Un solo accesso, niente di nuovo da imparare
    body: Tutti sul tuo server ricevono un indirizzo social come @tu@tua.cloud e accedono con le credenziali che hanno già, compresi single sign-on e autenticazione a due fattori.
  - href: /it/why/#calm-social-media
    preview: /img/readme/notifications.jpg
    icon: bell
    title: Niente che implora attenzione
    body: I conteggi dei “Mi piace” e dei follower sono nascosti, gli sconosciuti non possono far vibrare il tuo telefono e il feed “Per te” ti dice perché ogni post è lì.
  - href: /it/why/#hosting
    preview: /img/readme/composer.jpg
    icon: lock
    title: Privato fin dall'inizio
    body: Non ci sono pubblicità né codice di tracciamento, e nessun servizio di mappe o di GIF può osservare quello che fai. I dati sulla posizione delle tue foto vengono rimossi prima che qualcun altro le veda.
  - href: /it/why/#big-picture
    preview: /img/readme/admin.jpg
    icon: users
    title: Adatto anche alle organizzazioni
    body: Più persone possono pubblicare da un unico account di team, chi è esterno può ricevere un account solo social e ogni passo di moderazione finisce in un log di audit.
# Where each kind of visitor should go.
pathways:
  - icon: users
    title: Voglio usarlo
    body: Trova un server accogliente nell'Aloha Directory, oppure entra tramite la tua organizzazione o comunità.
    href: /it/clients/
    label: Inizia
  - icon: server
    title: Gestisco un server
    body: Installa l'app, collegala al Fediverso e moderala giorno per giorno.
    href: /it/docs/admin/
    label: Per chi amministra
  - icon: code2
    title: Ci costruisco sopra
    body: L'API per i client, il protocollo di federazione, la gestione operativa e l'architettura sono tutti documentati su GitHub.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Per sviluppatori
  - icon: shield-check
    title: Voglio i dettagli
    body: Come viaggia un post, cosa firma il server e cosa conserva.
    href: https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md
    label: Come funziona
hello: Aloha!
postcard:
  title: Un account, tante isole.
  lede: Il tuo server è casa tua. I post salpano verso gli amici su altre reti, e le loro risposte fanno rotta verso casa.
  note: ogni barca porta un post ♡
  center: Il tuo server Aloha Social
  label: "Una cartolina: il tuo server Aloha Social al centro, collegato a Mastodon, Akkoma, Bluesky, Eurosky, PeerTube, Pixelfed e GoToSocial, con barche che portano i post avanti e indietro."
counts_demo:
  eyebrow: Provalo
  title: Premi l'interruttore.
  lede: Sulla maggior parte delle reti ogni post arriva con un tabellone dei punti. Prova lo stesso post con e senza.
  note: dai, prova!
  switch: Mostra i “Mi piace”
  post_label: Un post di esempio
  # Jonas Weber from the demo cast (free Unsplash photo by Danielle MacInnes).
  avatar: /img/demo/jonas.jpg
  name: Jonas Weber
  handle: "@jonas@tua.cloud"
  text: Nuotata al tramonto con i bambini oggi. L'acqua era perfetta.
  thought_on: "Mmm. Sono abbastanza “Mi piace”? Devo pubblicare di nuovo?"
  thought_off: "Meno male. Solo un tramonto, e le persone a cui è piaciuto."
---
