---
layout: markdown-page
title: "Conformità al GDPR / DSGVO"
description: "I diritti, le basi giuridiche e gli obblighi del titolare previsti dal GDPR in un unico posto: come il sito e il software di questo progetto trattano i dati personali secondo il Regolamento (UE) 2016/679."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "Diritti, basi giuridiche e obblighi previsti dal GDPR in un unico posto: come questo sito e il software del progetto trattano i dati personali."
---

Il Regolamento generale sulla protezione dei dati (Regolamento (UE) 2016/679, “GDPR” in inglese e di uso comune anche in italiano, “DSGVO” in tedesco) stabilisce come possono essere trattati i dati personali nell'UE. Questa pagina mostra dove ricadono gli obblighi: che cosa fa **questo sito**, che cosa fa **il software** e che cosa devi fare **tu** quando gestisci un server.

**Questo sito non pubblica post e non conserva dati degli utenti.** Il tuo account, i tuoi post e il collegamento al Fediverso, a Bluesky e a Eurosky si trovano sul server Aloha Social che scegli tu, e di quei dati è responsabile il suo gestore. Per il poco che questo sito tratta direttamente, leggi l'[informativa sulla privacy](/it/privacy/).

---

## Chi risponde di che cosa

| Visiti aloha.social | Gestisci il tuo server | Usi il server di qualcun altro |
|---|---|---|
| Il titolare del trattamento è Frank Karlitschek; il trattamento è minimo ed è descritto nell'[informativa sulla privacy](/it/privacy/). | **Il titolare del trattamento sei tu.** Il progetto fornisce il software; non vede mai i tuoi dati. | Il titolare del trattamento è il gestore di quel server; valgono i suoi termini e le sue regole. |
| Scrivi tramite le [note legali](/it/imprint/). | Adempi ai tuoi obblighi con la [guida per amministratori](/it/docs/admin/). | Chiedi direttamente a chi lo gestisce. |

---

## Basi giuridiche (Art. 6 GDPR)

Valgono sul server Aloha Social che scegli tu, non su questo sito. Il software ha bisogno di una base giuridica per ogni operazione di trattamento. I casi più comuni:

| Trattamento | Base giuridica | Dove avviene |
|---|---|---|
| Salvare e fornire i post | Art. 6 (1) (a): consenso della persona che pubblica, oppure Art. 6 (1) (f) per i contenuti pubblici | Il tuo server |
| Recapitare i post agli altri server della rete | Art. 6 (1) (f): la federazione funziona solo se un post raggiunge i server delle persone a cui è rivolto; i post pubblici vanno alla rete, quelli solo per i follower e i messaggi diretti solo ai loro destinatari | Il server che scegli → altri server |
| Accesso e sicurezza dell'account | Art. 6 (1) (b): esecuzione di un contratto con chi è titolare dell'account | Il tuo server |
| Log, backup, prevenzione degli abusi | Art. 6 (1) (c) / (f): obbligo legale e legittimo interesse a un servizio sicuro | Il tuo server, il suo hosting |
| Notifiche che hai attivato | Art. 6 (1) (a) / (b): a seconda del tipo di notifica | Il tuo server |
| Moderazione e ricorsi | Art. 6 (1) (c) / (f): dove la legge o legittimi interessi richiedono di intervenire contro gli abusi | Il tuo server, registro di audit |
| Log del server di questo sito | Art. 6 (1) (f): gestione di un sito sicuro | Hosting del sito ([informativa sulla privacy](/it/privacy/)) |

**Le categorie particolari di dati (Art. 9)** non vengono trattate, per scelta progettuale: non pubblicare dati sanitari, biometrici o simili su altre persone.

---

## I tuoi diritti in pratica (Artt. 15–22)

Il titolare del trattamento del server che conserva i tuoi dati deve rispondere a queste richieste. Con Aloha Social è il prodotto stesso ad aiutare:

| Diritto | Articolo | Come viene garantito |
|---|---|---|
| Accesso | Art. 15 | Esporta i tuoi dati: l'esportazione completa dalle impostazioni |
| Rettifica | Art. 16 | Modifica direttamente il tuo profilo e i tuoi post |
| Cancellazione | Art. 17 | Eliminazione dell'account che propaga l'eliminazione anche nella federazione, dove tecnicamente possibile |
| Limitazione | Art. 18 | Gli account sospesi vengono congelati invece di essere trattati |
| Portabilità | Art. 20 | Esportazione in un formato leggibile da una macchina; trasferimento su un altro server |
| Opposizione | Art. 21 | Per i trattamenti basati sul legittimo interesse, come la federazione |
| Revoca del consenso | Art. 7 (3) | Revoca in qualsiasi momento di notifiche e simili |
| Reclamo | Art. 77 | Alla tua autorità di controllo, senza dover prima chiedere al titolare |

Le richieste che riguardano **questo sito** vanno all'indirizzo email indicato nelle [note legali](/it/imprint/).

---

## Protezione dei dati fin dalla progettazione (Art. 25)

Il software applica la minimizzazione dei dati invece di affidarsi alle promesse di un'informativa:

- **Nessun codice pubblicitario o di analisi di terze parti nell'app.** La federazione e le integrazioni configurate scambiano dati con server remoti; chi gestisce un server dovrebbe documentare questi flussi.
- **Metadati rimossi.** I file caricati perdono i dati EXIF, GPS e della fotocamera prima di essere salvati; gli orari visibili sono arrotondati e le mappe delle foto vanno attivate esplicitamente.
- **Account minimi.** Nessun numero di telefono, nessun caricamento della rubrica, nessun campo per data di nascita o genere.
- **Cifratura a riposo.** Le chiavi private e pubbliche degli account sono cifrate con il segreto dell'istanza; i token di consegna sono salvati sotto forma di hash.
- **Interazioni nascoste.** I conteggi di “Mi piace” e boost sono nascosti per impostazione predefinita.
- **Registro dei trattamenti.** Le azioni della moderazione vengono scritte nel registro di audit, a supporto del registro previsto dall'Art. 30.

Il riferimento per la sicurezza: [documento di architettura](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security) (in inglese).

---

## Accordo sul trattamento dei dati (Art. 28)

Il progetto **non tratta dati personali per conto della tua installazione**: installi il software e lo gestisci sulla tua infrastruttura. Tra il progetto e te non c'è alcun rapporto di responsabile del trattamento, quindi per il software in sé non serve un accordo sul trattamento dei dati (DPA) con il progetto.

I trattamenti da parte di terzi dalla tua parte (hosting, invio delle email, notifiche push) sono affar tuo: ciascuno di questi è un responsabile del trattamento o un titolare autonomo e richiede un proprio contratto o una propria base giuridica. Nella [guida per amministratori](/it/docs/admin/) trovi quali servizi contatta la configurazione standard.

---

## Responsabile della protezione dei dati (Art. 37)

Per questo sito non è stato nominato un Responsabile della protezione dei dati; le richieste vanno all'indirizzo email indicato nelle [note legali](/it/imprint/). Se *la tua* installazione ne abbia bisogno lo devi valutare tu: dipende dalle dimensioni e dal tipo di trattamento che fai. Quando sono soddisfatte le condizioni dell'Art. 37, la nomina è obbligatoria.

---

## Trasferimenti internazionali (Capo V)

- **Questo sito:** gira su un server in un data center in Germania (vedi l'[informativa sulla privacy](/it/privacy/)); nulla viene trasferito fuori dall'UE/SEE.
- **Il tuo server:** la federazione è internazionale per natura: i post che pubblichi vengono recapitati a server in altri paesi, ciascuno dei quali è un titolare del trattamento autonomo. La base giuridica per il recapito è la tua decisione di pubblicare per il pubblico che hai scelto (Art. 6 (1) (a) / (f)); il server che riceve diventa responsabile della propria copia.

---

## Conservazione

- **Questo sito:** i log del server vengono eliminati automaticamente dopo 14 giorni ([informativa sulla privacy](/it/privacy/)).
- **Il tuo server:** conserva solo ciò che ti serve. Il [registro di audit](/it/docs/admin/) e i periodi dei backup sono configurabili; per tutto il resto il piano di conservazione è tuo, da annotare nel tuo registro previsto dall'Art. 30.

---

## Autorità di controllo e contatti

- **Questo sito:** diritto di reclamo ai sensi dell'Art. 77 presso qualsiasi autorità di controllo; quella competente per il titolare del trattamento a Berlino è la [Berliner Beauftragte für Datenschutz und Informationsfreiheit](https://www.datenschutz-berlin.de/) (la Garante per la protezione dei dati e la libertà d'informazione di Berlino).
- **Il tuo server:** l'autorità dello Stato membro in cui si trova il tuo stabilimento principale; in Germania è l'autorità del Land in cui hai sede.

---

## Fonti ufficiali

- [Testo integrale del Regolamento (UE) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Linee guida e documenti dell'EDPB (Comitato europeo per la protezione dei dati)](https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en)

*Questa pagina spiega il regolamento e il modo in cui il software lo supporta. Non è una consulenza legale per la tua installazione specifica.*
