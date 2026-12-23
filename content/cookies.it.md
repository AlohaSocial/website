---
layout: markdown-page
title: "Cookie policy"
description: "Che cosa salva esattamente aloha.social nel tuo browser (spoiler: una sola preferenza per il tema), quali categorie sono del tutto disattivate e come revocare in qualsiasi momento."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "Che cosa salva aloha.social nel tuo browser (solo una preferenza per il tema), che cosa è disattivato e come revocare in qualsiasi momento."
---

**Questo sito non imposta cookie.** Su aloha.social non c'è nessun banner per il consenso, perché non c'è nulla a cui acconsentire. Questa pagina è il resoconto completo di ciò che viene salvato sul tuo dispositivo, e di ciò che non viene salvato, e di come rimuoverlo.

*In vigore dal 13 dicembre 2026.*

---

## Che cosa viene salvato sul tuo dispositivo

| Categoria | Tecnologia | Che cosa fa | Consenso |
|---|---|---|---|
| **Strettamente necessari** | `localStorage`, chiave `theme` | Ricorda se hai scelto la modalità chiara o scura. Resta sul tuo dispositivo e non viene mai inviata da nessuna parte. | Esente (Art. 5 (3) della direttiva ePrivacy: la memorizzazione di informazioni è strettamente necessaria per un servizio richiesto esplicitamente dall'utente) |
| **Preferenze** | — | Nulla oltre al tema. | — |
| **Statistiche / analisi** | — | Nessuna analisi di alcun tipo: niente conteggi, niente mappe di calore, niente test A/B. | — |
| **Pubblicità** | — | Niente pubblicità, niente cookie pubblicitari, niente identificatori tra siti diversi. | — |
| **Terze parti** | — | Niente contenuti incorporati da social media, niente video incorporati, niente font esterni o reti di distribuzione dei contenuti (CDN). Tutto viene fornito da questo dominio. | — |

Su questo sito non ci sono librerie per i cookie, script di analisi o pixel di tracciamento.

---

## Perché non c'è un banner per il consenso

Secondo l'Art. 5 (3) della direttiva ePrivacy, salvare o leggere informazioni sul dispositivo di un utente richiede il consenso, **a meno che** la memorizzazione non sia strettamente necessaria per un servizio richiesto esplicitamente dall'utente. La preferenza per il tema rientra in questo caso: esiste solo perché hai fatto clic sull'interruttore, e non fa nient'altro.

Un banner per il consenso dedicato a un'unica impostazione del tema creerebbe un'interfaccia che tratta più dati (la tua scelta sul consenso) della cosa che dovrebbe proteggere. La versione onesta è questa pagina: ecco tutto, ed ecco come rimuoverlo.

---

## Come revocare

Per una memorizzazione strettamente necessaria, revocare significa rimuoverla: puoi farlo in qualsiasi momento, in uno di questi tre modi.

1. **Nelle impostazioni del sito del browser:** apri l'icona del lucchetto accanto alla barra degli indirizzi → “Impostazioni sito” → cancella i dati / i cookie per `aloha.social`. Il tema torna a quello predefinito.
2. **Nella console per sviluppatori:**

   ```js
   localStorage.removeItem("theme");
   ```

   poi ricarica la pagina.
3. **Tutto in una volta:** cancella la cronologia del browser per `aloha.social`: cookie, archiviazione locale e cache vengono rimossi insieme.

Non c'è nessun account, nessuna registrazione sul server e nessun identificatore nei cookie, quindi la rimozione è completa: dalla nostra parte non resta nulla, perché dalla nostra parte non è mai stato salvato nulla su di te.

---

## Cookie su altri server Aloha Social

Questa pagina descrive solo **aloha.social**. I server su cui gira il software Aloha Social sono gestiti dai rispettivi gestori, che possono fare le proprie scelte; il software del progetto non contiene codice di tracciamento o pubblicitario. Quando usi uno di questi server, valgono l'informativa sulla privacy e le regole del suo gestore.

Il trattamento dei dati da parte del sito del progetto è descritto nell'[informativa sulla privacy](/it/privacy/); i tuoi diritti secondo il GDPR sono raccolti nella [pagina sul GDPR](/it/gdpr/).

---

## Modifiche

Se un giorno questo sito dovesse adottare una tecnologia che richiede il consenso, questa pagina la elencherà **prima** che entri in funzione, e verrà aggiunto un meccanismo di consenso con la possibilità di revocarlo. La data di entrata in vigore indicata sopra cambia a ogni aggiornamento.
