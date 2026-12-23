---
layout: markdown-page
sticker: Ciao, siamo noi
tint: sea
title: "Chi siamo"
description: "Chi costruisce Aloha Social, come funziona il progetto, come partecipare e le note legali."
---

Aloha Social è un social network open source che gestisci sul tuo server. L'app server è pubblicata sotto licenza AGPL-3.0-or-later; i client nativi hanno le loro licenze. Il progetto è sviluppato apertamente su [github.com/AlohaSocial](https://github.com/AlohaSocial).

## Il team

Aloha Social è costruito da un piccolo team principale insieme a contributori e contributrici da tutta la comunità del Fediverso.

### Team principale

- Andy Scherzinger
- Benedikt Schächner
- Frank Karlitschek
- Jan C. Borchardt
- Jos Poortvliet

Tutte le persone che hanno contribuito sono elencate su [GitHub](https://github.com/AlohaSocial/social/graphs/contributors).

Non c'è un nucleo chiuso né un servizio cloud proprietario dietro. Il codice del server, il client web, le traduzioni, i test e la documentazione sono tutti nel repository.

## Come funziona il progetto

- **Sviluppato apertamente.** Issue, pull request e decisioni di design si discutono su GitHub. Le modifiche grandi vengono descritte nella cartella `docs/` del repository prima di essere realizzate.
- **Testato.** La CI esegue gli unit test e i controlli di build. Job separati verificano che l'app funzioni con Nextcloud e comunichi correttamente con altri servizi.
- **Documentato accanto al codice.** La documentazione di riferimento è fatta di file Markdown nella [cartella docs/](https://github.com/AlohaSocial/social/tree/main/docs) del repository, quindi cambia insieme al codice.
- **Due protocolli, tenuti separati.** ActivityPub collega al Fediverso. Se l'admin lo attiva, il server può anche ospitare account AT Protocol che raggiungono Bluesky ed Eurosky. I due protocolli tengono separati identità e dati.

## Quanto costa

L'app server è software libero sotto licenza AGPL-3.0-or-later; i client per Android e Apple e il client da riga di comando hanno licenza MIT, e il client desktop è sotto GPL-3.0-or-later. Chiunque può usare, esaminare, adattare il software e contribuirvi, secondo i termini della sua licenza. Un fornitore di hosting può chiedere un compenso per gestirlo.

## Partecipa

La [pagina Contribuisci](/it/contribute/) spiega passo per passo tutti i modi per aiutare.

- Hai trovato un bug o ti manca una funzione? [Apri una issue](https://github.com/AlohaSocial/social/issues).
- Vuoi inviare codice o traduzioni? Parti dalla [guida per chi contribuisce](https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md).
- Vuoi gestirlo per la tua organizzazione? La [guida per amministratori](/it/docs/admin/) spiega l'installazione su Nextcloud da 34 a 36 con PHP da 8.3 a 8.5.
- Ti serve il logo? Loghi e colori sono in [AlohaSocial/Logos](https://github.com/AlohaSocial/Logos).

## Note legali (Impressum)

{{% impressum level=3 %}}

Altre informazioni legali, su responsabilità, diritto d'autore e marchi, sono nella pagina delle [note legali](/it/imprint/).
