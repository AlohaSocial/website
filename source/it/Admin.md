<!-- Italian translation of source/upstream/Admin.md, made for this site.
     Follows upstream sha256 2b058ebfe3476d37cf3fcc2a8f7e04d3848ebe9c753be261f2f53beb517795c6 (2026-12-23).
     Keep every heading's {#id}: it is the English page's anchor. See AGENTS.md, "Translated guides". -->

Cosa deve configurare un amministratore, cosa può cambiare e cosa gli segnala che qualcosa non va. Per le route dietro la pagina delle impostazioni vedi [API.md](API.md), per i comandi [OCC-Commands.md](OCC-Commands.md), e per come si incastrano i vari pezzi [Architecture.md](Architecture.md). L'aggiornamento di un'installazione esistente, da Social 0.24 o da un Nextcloud Social più vecchio, è descritto in [Upgrading.md](Upgrading.md).

---

## Prima che federi {#before-it-federates}

Aloha Social è un server del Fediverso che si trova a vivere dentro Nextcloud, quindi ha bisogno delle stesse cose di cui ha bisogno qualsiasi server del Fediverso: un indirizzo pubblico stabile, una risposta `.well-known` e un cron che gira.

**Un indirizzo stabile.** La prima volta che un amministratore apre Aloha Social, l'app mostra l'indirizzo da cui costruirebbe ogni id e non salva nulla finché non viene confermato: `overwrite.cli.url`, seguito da `/index.php` se gli URL puliti non sono attivi, oppure l'indirizzo della pagina stessa quando `overwrite.cli.url` non è impostato. L'indirizzo confermato diventa `cloud_url`, da esso viene derivato `social_url` (quell'indirizzo seguito da `/apps/social/`), e ogni id di account, id di post e risposta WebFinger viene costruito da queste copie. Imposta `overwrite.cli.url` — e impostalo correttamente — prima che qualcuno apra Aloha Social; cambiare l'indirizzo del server in seguito è l'errore più costoso che si possa fare qui, perché il vecchio indirizzo è già dentro ogni id federato. Vedi [*l'indirizzo per cui è configurato Aloha Social*](#the-address-aloha-social-is-set-up-for).

La schermata di configurazione rifiuta un indirizzo che gli altri server non possono raggiungere o di cui non si fideranno: `http://`, `localhost` e altri nomi di loopback, un semplice indirizzo IP, e qualsiasi indirizzo che contenga `/index.php`. Un'istanza di test che ha bisogno di uno di questi spunta **Use this address anyway**; `occ social:reset --uri=… --allow-unsafe-uri` è lo stesso override da riga di comando. Qualcosa che non sia un indirizzo `http(s)` assoluto con un host viene rifiutato in ogni caso. Una volta salvato un indirizzo, l'endpoint della schermata di configurazione si rifiuta di cambiarlo (409): può farlo solo `occ social:reset --uri=…`, perché elimina tutto ciò che è stato costruito con quello vecchio. Un'installazione di test automatizzata può impostare `occ config:app:set social cloud_url --value=…` prima che qualcuno apra l'app, saltando così questi controlli.

Chi non è amministratore e apre l'app prima che sia configurata riceve l'indicazione di rivolgersi a un amministratore. Ogni amministratore riceve allora una notifica di Nextcloud che dice che l'app è in attesa di essere configurata (una sola volta, non una per ogni visitatore; `setup_admins_notified` lo registra), e la notifica viene rimossa quando l'indirizzo viene confermato.

**Reindirizzamenti `.well-known`.** Un altro server che cerca `@alice@example.com` interroga `https://example.com/.well-known/webfinger`. Nextcloud lo serve da `/index.php/.well-known/webfinger`, e il reindirizzamento dalla radice del dominio deve farlo il server web; i [reindirizzamenti documentati](https://docs.nextcloud.com/server/latest/go.php?to=admin-setup-well-known-URL) di Nextcloud sono esattamente quelli necessari. Senza di essi nessuno dall'esterno può trovare un account qui, per quanto bene funzioni tutto all'interno.

**URL puliti.** Un'istanza raggiungibile solo a `https://example.com/index.php/apps/social/...` federa con id che contengono `index.php`, che alcuni peer gestiscono male, quindi la schermata di configurazione chiede un indirizzo senza. Attiva la riscrittura degli URL basata su `.htaccess` prima di aprire Aloha Social per la prima volta. Un'istanza configurata con `/index.php` prima di farlo può attivare gli URL puliti in seguito: i suoi id continuano a essere risolti, e il controllo dell'indirizzo tratta le due forme come lo stesso indirizzo.

**Dietro un reverse proxy**, imposta `trusted_proxies` e `overwritehost`, `overwriteprotocol` e `overwrite.cli.url` come descritto nella documentazione di Nextcloud. Aloha Social firma le richieste in uscita sulle intestazioni `Host` e `Date` e verifica le firme di ciò che arriva, quindi un proxy che riscrive l'host senza che Nextcloud lo sappia produce, da entrambe le parti, errori di firma che non somigliano a nient'altro.

**Cron.** I processi in background devono essere impostati su *Cron* (cron di sistema), non su *AJAX* e non su *Webcron*. Tutto ciò che questa istanza invia esce tramite `Cron\Queue`, che gira ogni 12 minuti; con i processi AJAX, la consegna avviene solo quando qualcuno carica per caso una pagina, e su un'istanza tranquilla possono passare ore. Vedi [*il processo di consegna non è stato eseguito*](#the-delivery-job-has-not-run).

**HTTP in uscita.** Il server deve poter raggiungere il resto del Fediverso tramite HTTPS. Le richieste verso indirizzi locali e privati vengono rifiutate a meno che `allow_local_remote_servers` di Nextcloud non sia attivo, che è un'impostazione per lo sviluppo e non da portare in produzione. Un host viene risolto una sola volta, ogni indirizzo che restituisce viene controllato, e la richiesta — e ogni reindirizzamento che segue — viene inviata esattamente a quegli indirizzi.

**Provenire da Nextcloud Social prima della 0.6** non è supportato. Quelle versioni tenevano i loro dati nelle tabelle `social_a2_*` (0.2) e `social_3_*` (dalla 0.3 alla 0.5), che da allora niente legge più; l'aggiornamento le elimina, e ciò che contenevano non viene trasferito.

---

## I controlli della configurazione {#the-setup-checks}

Aloha Social registra i propri controlli in **Amministrazione → Panoramica**, accanto a quelli di Nextcloud. Riguardano le cose che rompono la federazione, o impediscono ai client di connettersi, senza che nient'altro lo segnali, e ognuno rimanda a questa pagina.

`occ social:check:install` esegue le stesse classi (`lib/SetupChecks/`), stampa ciascun controllo con la sua gravità ed esce con `1` se uno di essi segnala un errore, così uno script di deployment può eseguirlo. Non cambia nulla se non gli si passa `--repair`. `--offline` tralascia le verifiche di WebFinger e dell'API client, le due che passano dalla rete.

**Aloha Social: dimensione dei caricamenti.** Se PHP accetterà i caricamenti che questa app promette. `upload_max_filesize` e `post_max_size` di PHP vengono applicati prima che un solo byte arrivi al codice di questa app, quindi `/api/v1/instance` e `/api/v2/instance` dichiarano `image_size_limit` e `video_size_limit` come il più piccolo tra il limite dell'app (`max_size`, `max_video_size`) e quello di PHP. Quando è più piccolo quello di PHP, ogni client vi è vincolato: un caricamento che lo supera viene rifiutato con un 422 che indica il limite (`the file is larger than this server accepts (2 MB)`), e un avviso nel log di Nextcloud indica l'impostazione superata. Per far valere il tetto dell'app, alza entrambi i valori di PHP; vedi [Alzare il limite di caricamento](#raising-the-upload-limit).

**Aloha Social: conversione video.** Se i video pubblicati qui verranno riprodotti anche altrove. Un avviso quando **manca ffmpeg**: i video `.mov` dell'iPhone e i video HEVC vengono allora salvati e inviati così come sono stati caricati, e non verranno riprodotti su altri server — Pixelfed rifiuta tutto ciò che non è MP4 — né in Chrome e Firefox. Un'informazione, non un avviso, quando ffmpeg c'è e `video_transcode` è stato disattivato, perché si tratta di una scelta. Vedi [I video non vengono riprodotti altrove](#videos-do-not-play-elsewhere).

**Aloha Social: raggiungibile da altri server.** Se i peer più rigorosi parleranno con questa istanza. La federazione non fallisce tutta in una volta: un'istanza in semplice HTTP, o su un indirizzo privato, federa senza problemi con un server permissivo e viene respinta al primo cancello da uno rigoroso. Il più rigoroso tra quelli di uso comune è **Pixelfed**, che è anche la rete che un server di foto vuole raggiungere di più — rifiuta qualsiasi peer che non sia in HTTPS su un nome risolvibile pubblicamente, prima ancora di controllare una firma, dalla sua inbox, dalla sua consegna e dal recupero dell'actor, senza nulla da configurare. È normale su un'istanza di sviluppo o intranet ed è un avviso, non un errore.

**Aloha Social: API client.** Se un'app Mastodon può raggiungere questa istanza. Vedi più sotto — è l'unico controllo che riguarda le app e non la federazione, ed è un avviso, non un errore, perché tutto il resto funziona anche senza.

**Aloha Social: riparazioni dell'indice.** Se i due processi di riparazione che passano in rassegna i post salvati da una versione precedente li hanno superati tutti. `Cron\Index` dà a ogni post le sue righe di timeline e di hashtag e `Cron\SearchIndex` ne inserisce le parole nella ricerca dei contenuti; un post che continua a fallire viene saltato invece di bloccare tutti i post successivi, e questo controllo conta quelli saltati. Vedi [Post saltati dalle riparazioni dell'indice](#posts-the-index-repairs-skipped). Finché un recupero messo in coda da un aggiornamento è ancora in corso (`search_index_ready`, `stream_author_hosts_filled` o `thread_roots_filled` non è `1`), il controllo lo dice, solo come informazione: il recupero prosegue a ogni esecuzione del cron.

**Aloha Social: crescita delle tabelle.** Un avviso quando la conservazione è disattivata e le tabelle dei post sono cresciute oltre la dimensione a cui cominciano a costare: più di un milione di post, o circa trenta milioni di parole nell'indice di ricerca. Vedi [Le tabelle dei post continuano a crescere](#the-post-tables-keep-growing).

**Aloha Social: ready to be public.** Se un server aperto al pubblico dice chi lo gestisce e a quali condizioni. Vedi [Pronto per essere pubblico](#ready-to-be-public).

### Pronto per essere pubblico {#ready-to-be-public}

Un server a cui le persone possono iscriversi, o i cui post arrivano ad altri server, dovrebbe dire chi contattare, quali sono le sue regole, e avere un link a un'informativa sulla privacy e a delle note legali: chi sta decidendo se iscriversi le cerca, la pagina **Informazioni su questo server** e ogni client Mastodon le mostrano, e un moderatore rimanda alle regole. Il controllo indica quale dei quattro elementi manca:

- **un contatto** — un indirizzo di contatto o un account di contatto (basta uno dei due), in **Amministrazione → Aloha Social → Informazioni su questo server**, oppure `occ config:app:set social contact_email --value …`;
- **regole del server** — nella stessa sezione **Informazioni su questo server**;
- **un link all'informativa sulla privacy** e **un link alle note legali** — quelli di Nextcloud, in **Amministrazione → Temi**, che la sezione **Informazioni su questo server** mostra e a cui rimanda.

Il controllo lo dice con frasi complete, una per ogni elemento mancante, e indica solo i punti in cui va inserito ciò che manca.

È un **avviso** finché le persone senza un account Nextcloud possono iscriversi (`external_enabled`), un'**informazione** finché il server si limita a federare (su Bluesky, o nel Fediverso a meno che la lista dei consentiti sia vuota), e tace su un server che non fa nessuna delle due cose, oppure una volta impostati tutti e quattro gli elementi. Lo stesso risultato è una riga in **Richiede attenzione** nella pagina di amministrazione di Aloha Social, con lo stesso peso, con un link a **Informazioni su questo server**, che elenca ciò che manca con una frase per elemento.

### Le app Mastodon non riescono a connettersi {#mastodon-apps-cannot-connect}

A un'app Mastodon si dà un dominio, e da quello costruisce `https://<domain>/api/v1/...`. Nessuna accetta un percorso, e le route di Aloha Social stanno sotto `/index.php/apps/social`, quindi senza interventi l'aggiunta di questa istanza a un'app fallisce alla prima richiesta, senza lasciare nulla nel log. L'interfaccia web e la federazione con gli altri server non sono interessate.

Un amministratore che apre Aloha Social lo vede in cima all'app, con le regole Apache da incollare, finché il server web non risponde; è lo stesso controllo di **Amministrazione → Panoramica**, e tace entro cinque minuti da quando le regole sono a posto.

Nextcloud permette solo a un breve elenco di app di rivendicare URL alla radice del dominio, e Aloha Social non è nell'elenco, quindi questo va fatto nel server web. Le regole pronte sono in [`contrib/webserver/`](../contrib/webserver): includi `apache-social-root.conf` dal `<VirtualHost>` che serve Nextcloud, oppure `nginx-social-root.conf` dal suo blocco `server`, e ricarica. Per Apache è:

```apache
ProxyPreserveHost On
RequestHeader set X-Forwarded-Proto "https"

RewriteEngine On
RewriteRule ^/?api/(.*)$   http://127.0.0.1/index.php/apps/social/api/$1   [P,QSA,L]
RewriteRule ^/?oauth/(.*)$ http://127.0.0.1/index.php/apps/social/oauth/$1 [P,QSA,L]
RewriteRule ^/?\.well-known/host-meta$ http://127.0.0.1/index.php/.well-known/host-meta [P,QSA,L]
RewriteRule ^/?\.well-known/oauth-authorization-server$ http://127.0.0.1/index.php/apps/social/.well-known/oauth-authorization-server [P,QSA,L]
RewriteRule ^/?\.well-known/oauth-protected-resource$ http://127.0.0.1/index.php/apps/social/.well-known/oauth-protected-resource [P,QSA,L]
```

`mod_proxy`, `mod_proxy_http`, `mod_rewrite` e `mod_headers` devono essere abilitati. Questo non può andare in un file `.htaccess`, perché lì `ProxyPreserveHost` non è consentito e senza di esso l'app riceve `Host: 127.0.0.1` e rifiuta la richiesta come proveniente da un dominio non attendibile.

**Controlla cosa serve davvero `127.0.0.1:80`.** Queste regole fanno da proxy verso HTTP semplice sull'indirizzo di loopback, il che funziona solo se lì qualcosa serve *questo* Nextcloud. Un server i cui virtual host sono tutti su `:443` — com'è una configurazione gestita da certbot una volta commentati quelli HTTP — non ha alcun virtual host `:80` per il dominio, quindi la richiesta finisce sul server principale e sul suo `DocumentRoot`, e ogni richiesta inoltrata dal proxy risponde 404 da lì.

Quel 404 non si distingue dall'assenza totale di regole, ed è questa la trappola: le regole sono corrette, scattano, e l'avviso resta. Il modo per distinguere i due casi è che una pagina di errore di Apache indica la porta da cui proviene —

```
/api/v1/instance  →  "Server at example.com Port 80"    the rules fired, the target is wrong
/login            →  "Server at example.com Port 443"   served by the HTTPS vhost itself
```

— e `apachectl -S` non mostrerà nessuna sezione `*:80`. Anche l'app dice di quale dei due casi si tratta: l'avviso riporta ciò che la verifica ha ricevuto.

La soluzione è dare al proxy un punto di arrivo. Un listener solo su loopback tiene l'HTTP semplice lontano dall'interfaccia pubblica:

```apache
Listen 127.0.0.1:8081

<VirtualHost 127.0.0.1:8081>
    ServerName example.com
    DocumentRoot /path/to/nextcloud
    <Directory /path/to/nextcloud>
        Options FollowSymLinks
        AllowOverride All
        Require ip 127.0.0.1
    </Directory>
</VirtualHost>
```

poi fai puntare le tre regole a `http://127.0.0.1:8081`. Qui `AllowOverride All` non è facoltativo: è il `.htaccess` di Nextcloud a passare l'intestazione `Authorization` a PHP, quindi senza di esso l'API client risponde *the access_token was revoked* a ogni richiesta con accesso effettuato — vedi più sotto.

Le regole mappano tre cose sull'app:

| Percorso | Perché |
| --- | --- |
| `/api/…` | ogni chiamata dei client, a partire da `/api/v1/instance` |
| `/oauth/…` | la registrazione dell'app, la schermata di consenso, il token |
| `/.well-known/host-meta` | alcuni client lo chiedono prima di ogni altra cosa |
| `/.well-known/oauth-authorization-server` | discovery RFC 8414; un client Mastodon 4.3 lo chiede prima di registrare qualsiasi cosa, e interpreta un 404 come “non è un server a cui posso accedere” |
| `/.well-known/oauth-protected-resource` | i client Bluesky che supportano OAuth chiedono quale server di autorizzazione usano gli account di qui; il documento authorization-server descrive OAuth di AT Protocol accanto all'API OAuth di Mastodon, che è separata |

**Usa una riscrittura interna, non un reindirizzamento.** Nextcloud instrada in base all'indirizzo a cui è arrivata la richiesta, quindi una semplice riscrittura interna verso `/index.php/apps/social` raggiunge PHP ma non la route, e risponde 404. Inviare invece un reindirizzamento raggiunge la route, ma molti client HTTP scartano l'intestazione `Authorization` quando lo seguono, quindi ogni richiesta con accesso effettuato risponde poi 401. Per questo le regole Apache fanno da proxy internamente (`mod_proxy`, `mod_proxy_http` e `ProxyPreserveHost
On`), il che conserva sia l'indirizzo sia l'intestazione.

Apache deve anche passare l'intestazione `Authorization` a PHP. Il `.htaccess` di Nextcloud lo fa, ma solo dove `AllowOverride` ne permette la lettura; con `AllowOverride None` la regola non viene mai eseguita e ogni richiesta da un'app con accesso effettuato risponde `the access_token was revoked`. Le regole fornite la impostano da sole per lo stesso motivo.

**Il documento di discovery descrive gli indirizzi a cui è stato raggiunto.** RFC 8414 richiede che l'`issuer` in `/.well-known/oauth-authorization-server` sia l'URL da cui il documento è stato recuperato, senza il suffisso well-known. Un client che interroga la radice del dominio e si sente dire che l'issuer è `https://cloud.example/index.php/apps/social/` ha ricevuto una discrepanza e la rifiuta — prima di aprire un browser, quindi qui nessuno vede il fallimento. Perciò, finché la riscrittura funziona, il documento dichiara gli indirizzi alla radice usati dal client; dove non funziona, dichiara quelli dell'app stessa, che sono l'unica risposta raggiungibile. Quale dei due casi valga lo stabilisce il controllo descritto più sotto, letto dalla sua cache — un proxy interno passa a PHP il percorso dell'app in entrambi i casi, quindi la richiesta stessa non può dirlo.

**`X-Forwarded-Proto` non è facoltativo.** `mod_proxy` invia da solo `X-Forwarded-For` e `X-Forwarded-Host` e si ferma lì, e le regole sopra fanno da proxy verso HTTP semplice — quindi senza quell'intestazione Nextcloud crede che ogni richiesta inoltrata sia arrivata via `http` e costruisce di conseguenza ogni URL assoluto con cui risponde. Un client riceve allora indirizzi `http://` per avatar, post e miniatura dell'istanza, su un sito che è `https`. Un **client iOS li rifiuta senza appello** (App Transport Security), e il suo accesso si blocca subito dopo la registrazione dell'app, senza lasciare nulla in alcun log. Le regole nginx impostano l'equivalente (`proxy_set_header X-Forwarded-Proto $scheme`) e lo hanno sempre fatto.

Il sintomo è visibile anche senza un client: `/api/v2/instance` recuperato tramite la radice risponde con un `thumbnail.url` che inizia con `http://`, mentre lo stesso documento recuperato a `/index.php/apps/social/api/v2/instance` inizia con `https://`.

**Aggiungi `127.0.0.1` a `trusted_proxies`.** Le richieste dei client arrivano poi a PHP dal proxy, quindi senza questa impostazione tutte le app del mondo condividono un solo indirizzo per il limite di frequenza, la protezione dagli attacchi brute force e il log — un client che fa scattare un limite blocca tutti gli altri. L'indirizzo reale arriva in `X-Forwarded-For`, che `mod_proxy` di Apache invia da solo e le regole nginx impostano esplicitamente.

Il controllo verifica `/api/v1/instance` all'indirizzo per cui è configurato Aloha Social, poi all'host da cui è arrivata la richiesta, poi all'URL di base del server, e legge la risposta invece del solo codice di stato, così una pagina di login o un `index` generico alla radice non vengono scambiati per un'API client. Un successo viene ricordato per un'ora e un fallimento per cinque minuti.

### WebFinger non risponde {#webfinger-does-not-answer}

Nulla risponde a `/.well-known/webfinger` per un account di questa istanza, quindi nessun altro server può trovare nessuno qui — le ricerche di un account locale falliscono ovunque altrove, e i follow dall'esterno non arrivano mai.

Due cause molto diverse, e il controllo non può distinguerle dall'esterno:

1. Mancano i reindirizzamenti. Aggiungi [quelli documentati](https://docs.nextcloud.com/server/latest/go.php?to=admin-setup-well-known-URL) e ricarica il server web.
2. Aloha Social è configurato per un indirizzo diverso da quello a cui arriva la richiesta, quindi risponde per un host che nessuno interroga. Il controllo successivo riguarda proprio questo.

La verifica viene tentata all'indirizzo per cui è configurato Aloha Social, poi all'host da cui è arrivata la richiesta, poi all'URL di base del server, e un successo viene ricordato per un'ora. Se l'istanza usa un certificato di cui il server stesso non si fida — una CA privata durante la configurazione — imposta `social.checkssl` su `false` in `config.php` perché la verifica non lo controlli. Questa opzione vale solo per la verifica, non per la federazione.

### Account su un dominio diverso da quello di Nextcloud {#accounts-on-another-domain-than-nextcloud}

Gli account possono prendere il nome da `example.org` mentre Nextcloud gira su `cloud.example.org`: a questo serve l'impostazione dell'app `social_address`. Guarda che cosa è impostato; se è vuota, gli account usano l'host di Nextcloud:

```bash
occ config:app:get social social_address
```

Gli altri server cercano allora gli account su `example.org`, quindi il suo server web deve inoltrare a Nextcloud due tipi di indirizzi. Per nginx:

```nginx
location = /.well-known/webfinger {
    return 301 https://cloud.example.org$request_uri;
}
# the profile link Nextcloud shows for a fediverse address
location ~ ^/@[^/]+$ {
    return 302 https://cloud.example.org/apps/social$request_uri;
}
```

Il controllo della configurazione avvisa quando `example.org` non risponde. La richiesta parte da questo server: se qui `example.org` si risolve in un indirizzo locale, il controllo non può raggiungerlo anche se gli altri ci riescono.

Decidilo prima che esista il primo account. L'handle di un account cambia con l'impostazione, e gli altri server tengono quello vecchio finché non lo cercano di nuovo. Per dare di nuovo agli account il nome dell'host di Nextcloud, elimina l'impostazione:

```bash
occ config:app:delete social social_address
```

Nel log del server web, una richiesta per `example.org@cloud.example.org` è normale: è un altro server che controlla l'account con cui Aloha Social stesso firma le proprie richieste, e che prende il nome dal dominio.

### L'indirizzo per cui è configurato Aloha Social {#the-address-aloha-social-is-set-up-for}

Aloha Social costruisce ogni id dal `cloud_url` salvato, e ora il server riporta qualcos'altro. Gli account di qui non si trovano all'indirizzo che il server dichiara, e ogni nuovo post porta un id che non si risolve da nessuna parte.

Per vedere i due valori:

```bash
occ config:app:get social cloud_url
occ config:system:get overwrite.cli.url
```

Lo stesso controllo confronta lo schema, l'host e la porta di `social_url` — la base da cui gli id vengono effettivamente generati — con `cloud_url`. Possono differire solo su un'istanza configurata da una versione precedente, che prendeva `social_url` dalla prima richiesta che apriva l'app: un nome host interno, oppure `http` dietro un proxy che non trasmette lo schema. Se non è ancora stato federato nulla, esegui `occ config:app:delete social social_url` e verrà derivato da `cloud_url` la prossima volta che l'app viene aperta; altrimenti `occ social:reset --uri=<address>` sposta entrambi.

Aloha Social segnala la discrepanza ma non la corregge, perché l'indirizzo salvato è dentro ogni id già scritto. O fai puntare di nuovo `overwrite.cli.url` all'indirizzo che Aloha Social conosce, oppure accetti il cambio di nome ed esegui `occ social:reset
--uri=<new address>`, **che elimina tutto ciò che Aloha Social contiene** — ogni post, follow e account in cache, locali e remoti allo stesso modo.

Un indirizzo con e senza `/index.php` è, qui, lo stesso indirizzo. Un'istanza configurata come `https://example.com/index.php` che in seguito attiva gli URL puliti non viene segnalata: Nextcloud risponde ancora a ogni id che contiene `/index.php`, quindi non c'è nulla da reimpostare.

### Il processo di consegna non è stato eseguito {#the-delivery-job-has-not-run}

È `Cron\Queue` che invia. Dovrebbe girare ogni 12 minuti; il controllo dà un avviso dopo un'ora senza esecuzioni, e un errore se il processo non è registrato affatto (disattivare e riattivare l'app lo registra di nuovo).

Finché non gira, nulla di ciò che viene pubblicato qui lascia il server, e nessuno viene avvisato: chi scrive vede il proprio post nella propria timeline e da nessun'altra parte. Controlla che i processi in background siano impostati su Cron, che il cron di sistema esegua davvero `cron.php`, e che nessun altro processo stia monopolizzando le esecuzioni.

### Consegne bloccate {#deliveries-are-stuck}

Due cose nella coda in uscita non si sbloccano da sole: una consegna a cui lo svuotamento della coda ha rinunciato dopo tutti i tentativi (16 tentativi con un intervallo crescente, l'ultimo di quattordici ore), e una a cui avrebbe dovuto tornare un giorno fa e non l'ha fatto. La prima di solito indica un'istanza che non esiste più o che ci rifiuta; la seconda indica che la coda non si sta svuotando.

```bash
occ social:queue:status                  # the same summary the settings page shows
occ social:queue:retry --min-tries 16    # give the abandoned ones the full run again
occ social:queue:retry --flush --min-tries 16   # or drop them, for a peer that is gone
```

La sezione **Consegne** delle impostazioni di Aloha Social indica le istanze su cui si accumulano i fallimenti, con il numero di tentativi più alto finora e quando ciascuna è stata tentata l'ultima volta. Ogni istanza abbandonata ha un pulsante **Retry deliveries** per un amministratore (non per un delegato): una volta risolto il motivo, fa ciò che fa `occ social:queue:retry --instance HOST --force` — ogni consegna a quell'host fallita almeno una volta, comprese quelle abbandonate, torna in attesa con i tentativi azzerati, al massimo 500 per ogni pressione — e dice quante ne ha messe in coda. È limitato a venti pressioni all'ora per ogni amministratore.
### Accessi delle app Mastodon dopo un aggiornamento {#mastodon-app-sign-ins-after-an-upgrade}

Con i refresh token è arrivato un limite più basso per quanto tempo un'app Mastodon inutilizzata resta connessa: 90 giorni (`token_idle_days`) invece di 355. I token emessi prima dell'aggiornamento continuano a funzionare, con due differenze: un'app che nessuno usa da 90 giorni viene disconnessa dalla prima esecuzione in background dopo l'aggiornamento, e un'app che aveva un token di prima non ha un refresh token, quindi quando scade `token_max_days` — un anno dopo l'autorizzazione, come prima — chiede alla persona di accedere ancora una volta e ne riceve uno insieme al nuovo token. Per mantenere ancora per un po' il vecchio limite di inattività, imposta `token_idle_days` su `355` prima di aggiornare.

### Post e biografie salvati dopo un aggiornamento {#stored-posts-and-bios-after-an-upgrade}

I testi dei post e le biografie degli account in cache vengono salvati già ripuliti dal sanitizer HTML e marcati con la sua versione, così leggerli non lo esegue di nuovo. Il testo salvato da una versione precedente, o con l'altro parser HTML (PHP 8.3 rispetto a 8.4 e successivi), viene ripulito a ogni lettura come prima, finché `Cron\Resanitize` non lo ha riscritto: ogni cinque minuti prende fino a 10.000 post e altrettante biografie, percorrendo ogni tabella una sola volta a partire da un cursore nelle impostazioni dell'app, e non fa più nulla una volta che entrambi i percorsi sono arrivati alla fine. Una riga che non riesce a riscrivere viene registrata nel log (`cannot bring a stored text up to the current
sanitizer`) e saltata; viene comunque letta correttamente, solo più lentamente.

### Leggere i post senza il loro oggetto originale {#reading-posts-without-their-wire-object}

Una timeline legge le emoji di un post e i conteggi dichiarati dal suo server da un piccolo riassunto salvato accanto al post, invece che dall'intero documento ActivityPub con cui è arrivato. I post salvati prima che il riassunto esistesse vengono letti dal documento come prima, finché `Cron\SourceDigests` non ha dato loro un riassunto: ogni cinque minuti prende fino a 10.000 post, percorrendo la tabella una sola volta a partire da un cursore nelle impostazioni dell'app (`source_digest_walk`, `done` una volta finito). Parte solo dopo che il passaggio di riparazione `BackfillStreamPostFields` è stato eseguito sull'istanza. Una riga che non riesce a scrivere viene registrata nel log (`cannot digest the source of a stored post`) e saltata; viene comunque letta correttamente, solo più lentamente.

### Tendenze degli hashtag dopo un aggiornamento {#hashtag-trends-after-an-upgrade}

Gli hashtag di tendenza vengono contati da conteggi orari per hashtag, invece che da tutti i post degli ultimi dieci giorni. La prima esecuzione in background dopo l'aggiornamento che li ha introdotti costruisce i conteggi dei dieci giorni correnti in un unico passaggio, che costa quanto costava un singolo aggiornamento delle tendenze; ogni esecuzione successiva ricalcola solo le ore cambiate. Non serve fare nulla, e le tendenze mostrano gli stessi numeri di prima.

### Post saltati dalle riparazioni dell'indice {#posts-the-index-repairs-skipped}

Due processi in background percorrono i post salvati da una versione precedente, dal più vecchio, a partire da un cursore conservato nelle impostazioni dell'app: `Cron\Index` scrive le righe accessorie di timeline e hashtag dei post che non le hanno, e `Cron\SearchIndex` (messo in coda una volta dall'aggiornamento che ha aggiunto l'indice delle parole) aggiunge le parole di ogni post più vecchio alla ricerca dei contenuti. Un post che uno dei due non riesce a leggere — una riga malformata, un tipo che questa versione non conosce — altrimenti fallirebbe a ogni esecuzione e bloccherebbe per sempre il cursore, e con esso tutti i post successivi. Perciò un post che ha fallito cinque passaggi della riparazione della timeline viene saltato, e un blocco su cui il recupero della ricerca fallisce due volte viene indicizzato un post alla volta, finché non si trova e si salta quello che fallisce. Ogni salto è un avviso nel log di Nextcloud — `skipping stream` con la chiave primaria e il tipo del post, `skipping post` con il suo nid — che riporta l'errore che lo ha fermato, e questo controllo li conta (`index_skipped`, `search_index_skipped`).

Un post saltato è ancora nel database e viene ancora servito dove lo si legge tramite il suo id; ciò che ha perso è il suo posto nelle timeline o nella ricerca. Correggi o elimina la riga indicata dal log, poi `occ social:check:install --index --force` ricostruisce le righe accessorie di tutto, e `occ config:app:delete social
search_index_ready` seguito da `occ config:app:delete social
search_index_cursor` fa ripartire il recupero della ricerca dal primo post entro un giorno, alla successiva esecuzione di `Cron\BackfillWatch`. Azzera i contatori con `occ config:app:delete social
index_skipped` e `occ config:app:delete social search_index_skipped` una volta sistemati i post.

### Le tabelle dei post continuano a crescere {#the-post-tables-keep-growing}

La conservazione è disattivata a meno che un amministratore non la attivi (`retention_days`, `0` per impostazione predefinita), e questa impostazione predefinita è voluta: eliminare ciò che hanno inviato altri server è una decisione sull'istanza, non una manopola di regolazione. Senza di essa, `social_stream`, le sue righe dei destinatari (`social_stream_dest`, una per destinatario), le sue righe degli hashtag, le sue parole (`social_search_term`) e gli allegati in cache crescono con tutto ciò che l'istanza ha mai ricevuto. Il controllo conta i post fino a un milione (lì smette di contare) e legge l'id più alto dell'indice delle parole, e dà un avviso se uno dei due supera la soglia.

```bash
occ config:app:set social retention_days --value 180   # remote posts nobody here touched, after 180 days
occ social:stream:prune --dry-run                      # what the next pass would remove
```

La conservazione non tocca mai un post locale, un messaggio diretto, un post a cui qualcuno qui ha messo “Mi piace”, fatto boost, aggiunto ai segnalibri o risposto, un post di cui un post locale fa boost o a cui risponde, né nulla di un account che qualcuno qui segue. Il passaggio del cron rimuove fino a 5.000 post per esecuzione; `occ social:stream:prune` li rimuove tutti in una volta. I loro media in cache se ne vanno con loro, e la pulizia dei media orfani si occupa di ciò che resta.

### La cache dei media riempie il disco {#the-media-cache-fills-the-disk}

Ogni immagine e ogni video di un post di un altro server, l'avatar e l'intestazione di ogni account remoto, e ogni emoji personalizzata di un altro server vengono copiati in appdata (`appdata_<instanceid>/social/<2-hex>/…`) perché si carichino in fretta, e perché i browser e le app di chi legge scarichino le immagini sempre e solo da questo server. La conservazione e la pulizia dei media orfani raggiungono solo le copie il cui post o account se ne va; le copie dei post che restano — tutto ciò che viene da un account seguito da qualcuno qui — sono limitate solo dai due limiti della cache dei media. `Cron\MediaSweep` li applica una volta al giorno: le copie più vecchie di `media_cache_days` (predefinito 30) se ne vanno, e poi se ne vanno le più vecchie finché il resto non sta in `media_cache_mb` (predefinito 5120, cioè 5 GiB). `0` disattiva l'uno o l'altro. Entrambi si trovano nella scheda Archiviazione, che mostra anche cosa ha rimosso l'ultima esecuzione. Un avatar remoto viene conservato due volte: l'originale, e una miniatura di al massimo 128 px di lato che disegna l'app web (WebP dove GD di PHP può scriverlo); l'eliminazione prende entrambi, ed entrambi tornano la prossima volta che qualcuno guarda l'avatar.

Una copia eliminata viene scaricata di nuovo dalla sua origine la prossima volta che qualcuno la guarda, con lo stesso nome, quindi i link già distribuiti continuano a funzionare; una copia che nel frattempo è stata eliminata all'origine resta mancante. I caricamenti fatti da qui non vengono mai toccati.

Le emoji personalizzate di un altro server vengono scaricate in background, al massimo 256 KiB e solo come PNG, GIF, WebP o JPEG, e mostrate come testo finché non sono arrivate. La loro riga in `social_emoji_remote` (una per server e shortcode, qualche centinaio di byte) viene conservata, come fa Mastodon; solo l'immagine è soggetta ai limiti sopra. `occ social:domain:purge` rimuove le emoji di un'istanza insieme al resto di ciò che ha inviato, e `occ social:emoji disable blobcat@spam.example` impedisce che una venga mostrata qui senza bloccare nulla.

```bash
occ social:media:usage                        # what is on disk, uploads and cache apart
occ social:media:purge --dry-run              # what the configured limits would remove now
occ social:media:purge --max-size=2G          # trim to 2 GiB now, oldest first
occ social:media:purge --all                  # empty the cache
```

Non eliminare a mano le cartelle hash: la cache dei file di Nextcloud continua a elencare i file, e nulla segna le righe come da scaricare di nuovo. Se dovesse essere successo, la successiva eliminazione segna le righe i cui file non ci sono più (dice quante sono) e quelle copie tornano su richiesta.

### Nessuna cache di memoria {#no-memory-cache}

Senza `memcache.local` o `memcache.distributed` in `config.php`, ogni cache che Aloha Social chiede a Nextcloud è una cache che dimentica ogni scrittura. Il controllo di Nextcloud dice già che una memcache sarebbe più veloce; questo c'è perché, per questa app, parte di ciò che si perde è protezione:

- **Conservato invece nel database** (`social_durable_cache`, con le righe scadute eliminate da `Cron\Cache`): i limiti di frequenza dell'API client (`rate_limit_user`, `rate_limit_anon`, una riga per chiamante e finestra, letta e aggiornata a ogni richiesta API; una richiesta già rifiutata non viene scritta), il limite della inbox (`inbox_throttle`), i registri delle firme Linked Data e delle richieste firmate già accettate, che sono ciò che rifiuta un'attività riprodotta, il limite a quanto spesso viene scaricata la chiave di un firmatario sconosciuto, il registro `Idempotency-Key` che impedisce che un post riprovato da un client venga pubblicato due volte, la copia di quindici minuti della pagina delle statistiche, e ciò che hanno risposto gli altri server: i dati della rete, le tendenze e le directory di altri server, i suggerimenti di follow, e le tendenze, gli etichettatori e i permessi delle app di Bluesky. Tutto questo funziona; ognuno costa qualche query.
- **Sempre nel database**, con o senza memcache: gli interruttori di sicurezza per server su consegne e recuperi (`social_host_breaker`), che ogni processo e il cron condividono.
- **Non conservati affatto**: i risultati dei controlli della configurazione, gli elenchi di parole con cui Per te confronta gli articoli, e il riutilizzo per un minuto di una ricerca di nomi su Bluesky.

APCu (`memcache.local = \OC\Memcache\APCu`) basta per tutto questo su un singolo server web; con più server serve Redis. Con il solo APCu ogni server web tiene la propria copia: dietro un load balancer un client riceve il budget dell'API e il limite della inbox una volta per server, e un'attività riprodotta o un post riprovato che arriva a un altro server non viene riconosciuto. Il controllo lo segnala allora come informazione e non come avviso.

### I video non vengono riprodotti altrove {#videos-do-not-play-elsewhere}

Un iPhone registra in `.mov`; i telefoni Android, e gli iPhone che esportano tramite alcune app, scrivono **HEVC** dentro un `.mp4`. Il `media_types` predefinito di Pixelfed accetta `video/mp4` e nient'altro e scarta il resto appena arriva, e Chrome e Firefox non riproducono HEVC. Aloha Social converte questi video in H.264 dentro un MP4 (`video_transcode`, attivo per impostazione predefinita) — **ma solo dove ffmpeg è installato**. Installalo dai pacchetti della distribuzione (`apt install ffmpeg`, `dnf install ffmpeg`, …); ffprobe arriva insieme, ed è ciò che distingue un MP4 H.264, che non viene mai ricodificato, da uno HEVC. ffmpeg è anche ciò che toglie i metadati del contenitore — dove e con cosa è stato fatto un video o una registrazione, il titolo, i capitoli — da ogni file video e audio quando viene salvato, copiandone i flussi in un contenitore nuovo (qualunque cosa dica `video_transcode`); senza ffmpeg un file del genere viene salvato così come è stato caricato. I file salvati prima vengono riscritti allo stesso modo da `occ social:media:strip-metadata` (tranne quelli pubblicati su Bluesky, i cui byte sono identificati da un CID). Alle immagini i metadati vengono tolti dal solo PHP. Nextcloud cerca entrambi i programmi nel `PATH` del processo PHP e nelle directory indicate da `binary_search_paths` in `config.php`, solo dove `exec` di PHP non è disabilitato, e ricorda la risposta per cinque minuti.

Non serve riavviare nulla. I video caricati prima che ci fosse ffmpeg vengono ripresi dalla pulizia in background, uno ogni quarto d'ora, oppure tutti in una volta con `occ social:media:transcode`. I post già usciti con il vecchio file non vengono inviati di nuovo. I loro fotogrammi di anteprima — l'immagine fissa che la pagina Video e il lettore mostrano prima della riproduzione — vengono creati da un altro processo in background (`Cron\VideoPosters`), cinque video ogni quarto d'ora, oppure tutti in una volta con `occ social:media:posters`.

### Alzare il limite di caricamento {#raising-the-upload-limit}

A un client viene comunicato, e imposto, il più piccolo tra i tetti di Aloha Social e quello di PHP. Quello di PHP è il più piccolo tra `upload_max_filesize` e `post_max_size`; i suoi valori predefiniti sono 2 MB e 8 MB. Un caricamento rifiutato lascia un avviso nel log di Nextcloud che dice quale dei due è stato superato (`file upload refused:
larger than this server accepts, over upload_max_filesize`, oppure `… the request
body is over post_max_size`).

Alza entrambi, con `post_max_size` un po' sopra `upload_max_filesize` perché il resto del modulo ci stia accanto al file, ovunque questo PHP legga le sue impostazioni: il `php.ini` del pool PHP-FPM o del modulo Apache, un `.user.ini` nella directory di Nextcloud (PHP-FPM, letto entro cinque minuti), oppure righe `php_value` nel `.htaccess` di Nextcloud (Apache con `mod_php`). Per video fino a 2 GB:

```ini
upload_max_filesize = 2G
post_max_size = 2050M
```

Riavvia PHP-FPM o Apache dopo aver modificato `php.ini`. Un reverse proxy o un server web davanti ha un proprio limite per il corpo della richiesta (`client_max_body_size` in nginx, `LimitRequestBody` in Apache) che rifiuta una richiesta più grande prima che PHP la veda. Un rifiuto lì non arriva mai al log di Nextcloud.

---

## Bluesky {#bluesky}

Ogni account di questa istanza può essere anche un account Bluesky: questo Nextcloud è il suo personal data server (PDS), `alice.<host>` il suo handle, e un relay Bluesky legge ciò che pubblica. Alla persona non viene chiesto nulla; l'amministratore lo attiva una volta, nella pagina di amministrazione, dopo aver soddisfatto i requisiti qui sotto. Il progetto e ciò che porta ogni fase sono in [docs/Atproto-Compatibility.md](Atproto-Compatibility.md). Una volta attivo, `contrib/atproto-live-probe.sh <host> <handle>` verifica dall'esterno che la rete possa raggiungere tutto ciò di cui ha bisogno, e [docs/Atproto-Live-Test.md](Atproto-Live-Test.md) percorre a mano il resto.

**Requisiti**, ognuno dei quali è un controllo nella scheda Bluesky e tra i controlli della configurazione della Panoramica; la scheda rifiuta di attivare Bluesky finché uno di essi fallisce. Nella scheda, la (i) dietro un controllo che non va bene dice che cosa fare, con i comandi e le regole per questo server:

- **https** sull'host dell'istanza. Un PDS viene raggiunto da relay e app sulla rete pubblica, e per loro un PDS in semplice http non è un PDS; l'unica eccezione è un server di sviluppo con cui nessun altro parla.
- **Un host jolly per gli handle.** L'handle di ogni account è `alice.<host>` e viene risolto con `GET https://alice.<host>/.well-known/atproto-did`, quindi un record DNS `*.<host>` deve puntare a questo server e il certificato deve coprirlo (un certificato jolly di Let's Encrypt richiede la sfida DNS-01). Le regole del server web per quell'host sono in `contrib/webserver` (il blocco degli handle alla fine di ogni file).
- **`*.<host>` in `trusted_domains`.** Nextcloud risponde a una richiesta per un host di cui non si fida con una pagina di errore, prima che l'app la veda:

  ```
  php occ config:system:set trusted_domains 3 --value='*.social.example.com'
  ```
- **Le regole alla radice.** Il documento DID indica l'host nudo come PDS, quindi `/xrpc/` deve essere servito alla radice esattamente come `/api/` per le app Mastodon, insieme a `/.well-known/did.json`. Le regole sono negli stessi file:

  ```
  RewriteRule ^/?xrpc/com\.atproto\.sync\.subscribeRepos$ ws://127.0.0.1:8787/xrpc/com.atproto.sync.subscribeRepos [P,QSA,L]
  RewriteRule ^/?xrpc/(.*)$ http://127.0.0.1/index.php/apps/social/xrpc/$1 [P,QSA,L]
  RewriteRule ^/?\.well-known/did\.json$ http://127.0.0.1/index.php/apps/social/.well-known/did.json [P,QSA,L]
  ```

  `curl https://<host>/xrpc/_health` risponde con la versione dell'app quando funzionano. "301 Moved Permanently" significa che le regole funzionano ma `http://127.0.0.1` si limita a reindirizzare a https: falle puntare all'indirizzo che usa la tua regola `/api/`, oppure configura il listener di loopback descritto nel file.

  Apache ha bisogno di `mod_proxy_wstunnel` per la prima; nginx delle intestazioni `Upgrade`/`Connection` che il blocco fornito imposta, e di `X-Forwarded-For`: senza di essa ogni relay raggiunge il demone dal loopback e conta come un unico indirizzo (il demone registra un avviso quando se ne accorge).
- **Il demone del firehose.** `occ social:atproto:serve` è un processo di lunga durata che serve il flusso di eventi a cui si iscrivono i relay. Gestisce al massimo 256 connessioni, 8 da uno stesso indirizzo (un indirizzo IPv6 conta con il suo /64), e oltre risponde 503. L'indirizzo è quello del peer della connessione oppure, quando il peer è il loopback o è nei `trusted_proxies` del server, il client che il suo proxy indica in `X-Forwarded-For`. Una connessione che non ha inviato la sua richiesta di upgrade entro 10 secondi viene chiusa, ogni iscritto riceve un ping ogni 30 secondi e viene chiuso dopo due minuti senza risposta, una riproduzione a partire da un cursore viene inviata alla velocità con cui il relay la legge senza rallentare nessun altro, e uno stesso indirizzo può avviare 6 riproduzioni al minuto. Un passaggio che fallisce, perché il database è sparito per un momento, viene registrato nel log e ritentato un secondo dopo; il processo e le sue connessioni restano attivi. Con systemd:

  ```
  [Unit]
  Description=Aloha Social Bluesky firehose
  After=network.target mariadb.service

  [Service]
  User=www-data
  WorkingDirectory=/var/www/nextcloud
  ExecStart=/usr/bin/php occ social:atproto:serve --bind 127.0.0.1:8787
  Restart=always
  RestartSec=5

  [Install]
  WantedBy=multi-user.target
  ```

  In un container, lo stesso comando sotto il supervisore del container. Il demone fa rapporto alla scheda ogni quindici secondi; un rapporto più vecchio di un minuto viene mostrato come “Non in esecuzione”.
- **Il listener Jetstream (facoltativo).** Con un endpoint Jetstream impostato nella scheda (`wss://jetstream2.us-east.bsky.network`, quello di Bluesky, o uno gestito da te), `occ social:atproto:listen` porta i post degli account Bluesky seguiti dalle persone di qui entro pochi secondi, invece che al successivo passaggio del poller. È una seconda unit come quella sopra, con `ExecStart=/usr/bin/php occ social:atproto:listen`. Fa rapporto alla parte “Lettura di Bluesky” della scheda ogni quindici secondi; senza di esso, tutta la lettura la fa il poller, come prima. Il punto a cui è arrivato e i suoi rapporti vengono conservati nel database invece che nelle impostazioni dell'app, così non costano nulla al resto del server; un valore che una versione precedente teneva nelle impostazioni viene spostato una volta.
- **I relay.** Il controllo “Dei relay trasmettono questo server” della scheda chiede a ogni relay configurato come vede questo server: se lo ha scansionato o no, quanti dei suoi account trasmette, e se lo rallenta o lo esclude. Un relay limita quanti account ed eventi può avere un nuovo server; quando rallenta, i post degli account oltre il limite non arrivano su Bluesky, e solo chi gestisce il relay può alzare il limite. È un avviso, mai un motivo per cui l'interruttore si rifiuta.
- **Cron.** Il processo di manutenzione (ogni cinque minuti) aggiorna Bluesky con i post pubblici dell'ultimo giorno — un post che il listener ha perso viene pubblicato, una modifica entro il periodo di tolleranza viene sostituita, il record di un post eliminato viene rimosso — invia di nuovo le operazioni della directory, sfoltisce il firehose oltre la sua finestra, scarta le chiavi ritirate, e rimuove i post Bluesky letti qui che i loro autori hanno eliminato lì. Il normale requisito del cron lo copre.
- **Messaggi diretti (attivi per impostazione predefinita).** Il servizio di chat della scheda (`https://api.bsky.chat`, quello di Bluesky) è dove vengono conservati i messaggi diretti delle persone con gli account Bluesky. Quando è impostato, un messaggio da qualcuno su Bluesky arriva qui nei Messages della persona, e uno scritto qui a qualcuno su Bluesky viene inviato lì; il cron di sincronizzazione legge i messaggi di ogni account ogni due minuti finché ce ne sono, e almeno ogni mezz'ora. Un'app Bluesky che ha effettuato l'accesso qui con una password per app che consente i messaggi diretti raggiunge le stesse conversazioni. Lasciarlo vuoto disattiva i messaggi diretti con Bluesky, sia qui sia nelle app.

**Attivazione.** La scheda Bluesky controlla i requisiti e aziona l'interruttore. Avvia prima il demone: aspetta finché Bluesky non è attivo, e l'interruttore si rifiuta finché il demone non è in esecuzione. Mentre Bluesky è disattivato, **Ricontrolla** non può giudicare ciò che questo server offre solo quando è attivo, e lo dice; l'interruttore controlla anche quello. L'eccezione sono gli indirizzi degli handle: un server nuovo non ha ancora nessuna identità da cercare, quindi l'interruttore si limita a un avviso. Premi **Ricontrolla** quando le identità esistono. Poi `php occ social:atproto:identities` dà a ogni account esistente la sua identità (i nuovi account, e qualsiasi account che il comando ha mancato, ne ricevono una al loro primo post pubblico), e `php occ social:atproto:crawl` dice ai relay di iscriversi. Un'identità è `pending` finché la directory PLC non l'ha accettata — subito se la directory risponde, altrimenti quando il processo di manutenzione riesce a far passare l'operazione; prima di allora non va nulla su Bluesky per quell'identità, e i post scritti nel frattempo seguono entro un giorno da quando la directory l'ha accettata. Da quel momento ogni post pubblico di ogni account va su Bluesky quando viene creato, le modifiche entro cinque minuti sostituiscono la copia su Bluesky e quelle successive la lasciano com'è, con il suo link al post attuale qui, e un post eliminato viene eliminato anche lì. I post diretti, solo per i follower e non in elenco non escono mai. Nell'altra direzione, le persone di qui seguono gli account Bluesky con il loro handle nudo (`alice.bsky.social`) e li leggono nel loro feed principale; il processo di sincronizzazione legge i feed degli autori seguiti dall'AppView pubblico di Bluesky, e chiede all'AppView, come ciascun account locale, cosa gli ha fatto Bluesky — follow, “Mi piace”, repost, risposte, menzioni — che arrivano in Attività come qualsiasi altra cosa. Ogni persona può disattivare la propria presenza su Bluesky in Impostazioni → App e account → Bluesky (“Essere su Bluesky”): il suo account viene allora disattivato lì, come Bluesky disattiva un account — non mostrato, nulla pubblicato, app Bluesky disconnesse — e torna com'era quando lo riattiva; ciò che ha scritto nel frattempo resta fuori da Bluesky. Nulla di ciò che esegue un amministratore lo riattiva o ricrea l'identità: `occ social:atproto:identities` lo lascia com'è e mostra `(deactivated)` accanto, e `--list` mostra lo stato di ogni identità.

**Cosa mostra la scheda.** L'host degli handle, l'endpoint del PDS e il `did:web` dell'istanza; i relay (`https://bsky.network` per impostazione predefinita; “Informa i relay ora” invia di nuovo la richiesta di scansione); la directory PLC e l'AppView con cui parla l'istanza (i valori predefiniti sono quelli di Bluesky; il processo di interoperabilità li fa puntare ai propri — `atproto_appview` per le letture pubbliche, `atproto_appview_auth` e `atproto_appview_did` per le letture fatte come utente, che l'AppView pubblico rifiuta); quante identità e quanti repository ci sono — e quante di quelle identità sono state disattivate dai loro proprietari — quanti eventi contiene la finestra di riproduzione e il numero di sequenza di testa; l'ultimo rapporto del demone; l'età della chiave di rotazione dell'istanza; e il lato della lettura — quanti autori Bluesky sono seguiti, per quanti account vengono richieste le notifiche, e quanto è indietro il più lento di ciascuno. `atproto_sync_ceiling` (predefinito 200) limita le richieste all'AppView fatte da un passaggio di sincronizzazione.

I controlli di prontezza recuperano anche i documenti pubblici OAuth protected-resource e authorization-server dall'origine PDS configurata. Richiedono risposte JSON HTTP 200 senza reindirizzamenti, un authorization server corrispondente, e i requisiti OAuth di AT Protocol: PAR, DPoP con ES256, i grant authorization code e refresh, S256, lo scope `atproto`, l'autenticazione di client pubblici e confidenziali, e gli endpoint di autorizzazione e di token condivisi. Un controllo fallito significa che la riscrittura pubblica alla radice è incompleta o che i metadati OAuth non sono adatti all'accesso con Bluesky.

I controlli dei relay distinguono la scoperta dell'host dalla visibilità dei repository: a ogni relay configurato viene chiesto sia se ha scansionato l'host del PDS sia se ha sincronizzato un DID locale attivo. Il secondo controllo individua un relay che conosce l'host ma non ha ancora indicizzato l'account di prova.

**Dati di Bluesky.** Accanto alla scheda, sotto Federazione, una sezione di sola lettura mostra come sta andando Bluesky qui: gli account con un'identità Bluesky e quanti dei loro proprietari l'hanno disattivata; i post scritti su Bluesky da qui nell'ultimo giorno e nell'ultima settimana; i repository con i loro record e la dimensione dei media che contengono; quanti account Bluesky vengono letti e, con un endpoint Jetstream impostato, quanto è indietro il suo cursore salvato; e il firehose — gli iscritti riportati per ultimi dal demone, l'evento più recente e quanti eventi vengono conservati per la riproduzione. Tutto viene contato dalle tabelle di questo server, al massimo un minuto fa; quando Bluesky è disattivato la sezione lo dice. Il numero di blocchi nei repository non viene mostrato, perché solo un conteggio dell'intera tabella dei blocchi potrebbe darlo.

**Bloccare su Bluesky.** L'elenco *Bloccati su Bluesky* della scheda (oppure `occ
social:atproto:block`) blocca un account Bluesky tramite il suo DID, oppure un intero host PDS e gli host sotto di esso. Un account bloccato non viene risolto, letto né ascoltato, e uno che le persone di qui seguono viene rimosso con i suoi post — l'equivalente Bluesky del blocco di un dominio. Le segnalazioni che le persone fanno su account Bluesky con *forward* spuntato vanno al servizio di moderazione di Bluesky (`atproto_moderation_did`, per impostazione predefinita quello di Bluesky), inviate da questo server, non a nome di chi segnala. Vengono inviate all'endpoint `#atproto_labeler` indicato dal documento DID di quel servizio, che deve essere `https` e un indirizzo pubblico; imposta `atproto_moderation_endpoint` (`occ config:app:set social
atproto_moderation_endpoint --value http://ozone.internal:3000`) per inviarle altrove, per esempio a un servizio di moderazione sulla rete locale.

**Video.** Un video pubblicato qui va su Bluesky come video Bluesky: viene inviato al servizio video di Bluesky (`atproto_video_service`, `https://video.bsky.app` per impostazione predefinita, e `atproto_video_service_did`) a nome di chi lo pubblica, e il post segue quando il servizio lo ha elaborato, di solito entro pochi minuti. Un video che Bluesky non accetta — oltre 100 MB o tre minuti, o oltre il limite giornaliero dell'account — esce come link al post qui. Imposta `atproto_video_service` su un valore vuoto per pubblicare ogni video come link.

**Blob.** Le immagini e i video dei record Bluesky di un account sono i suoi blob, contati nei byte dei blob dei Dati di Bluesky. Un blob caricato da un'app Bluesky è temporaneo finché un record non lo nomina; uno che nessun record nomina entro un giorno viene rimosso dal processo di manutenzione di Bluesky, e un blob se ne va con l'ultimo record che lo nomina. Non viene rimosso nulla mentre l'account è in trasferimento, né un video che il servizio video ha salvato per un post non ancora scritto. Il file di un blob rimosso se ne va subito quando nient'altro sull'istanza lo usa, altrimenti resta con ciò che lo usa. Dettagli: [Compatibilità ATProto](Atproto-Compatibility.md#blob-lifecycle-boundary).

**Chiavi e backup.** La chiave di firma di ogni account e le chiavi di rotazione e di servizio dell'istanza sono salvate sigillate con il segreto dell'istanza, come le chiavi degli actor. Sono le identità: un DID le cui chiavi sono perse non può più essere aggiornato, e la frase di recupero della persona (Impostazioni → Bluesky → Your Bluesky account) è la sua via di ritorno personale. Fai il backup del database *e* del `secret` di `config.php` insieme. Se il segreto cambia, nessuna chiave si apre più e non si può firmare nulla; la scheda Bluesky e il controllo della configurazione dicono allora quante chiavi non si possono aprire, e `OC_OLD_SECRET=<previous secret> php occ social:atproto:keys:reseal
--old-secret-from-env` sigilla di nuovo ogni chiave con il nuovo segreto finché quello vecchio è ancora noto. Senza il vecchio segreto, le chiavi sono perse. Dopo un ripristino da un backup più vecchio la sequenza del firehose torna indietro; esegui `php occ
social:atproto:crawl` e i relay rileggono ogni repository. `php occ social:atproto:rotate-key` sostituisce la chiave di rotazione dell'istanza; quella vecchia resta valida per la finestra di 72 ore della directory.

**La disattivazione** conserva ogni identità e ogni repository e ferma il lavoro del demone (chiude le sue connessioni entro pochi secondi e aspetta), il processo di manutenzione e la pubblicazione; gli handle smettono di risolversi finché non viene riattivato.
## La pagina di amministrazione {#the-administration-page}

**Amministrazione → Aloha Social.** Le sezioni sono divise in sei gruppi, in base a ciò che l'admin è venuto a fare, e se ne mostra un gruppo alla volta:

| Gruppo | Sezioni |
| --- | --- |
| **Panoramica** | Richiede attenzione, Attività qui |
| **Moderazione** | Segnalazioni, Commenti in attesa di revisione, Account, Account verificati, Refused photos |
| **Registrazioni** | Chi può registrarsi, In attesa e invitati, Account esterni, Aloha Directory (solo quando il server li invia, vedi [Utenti esterni](#external-users)) |
| **Discover and features** | Topics on Discover, Cosa può essere di tendenza, Emoji personalizzate, GIF library, Annunci, Funzionalità, Per te |
| **Federazione** | Server consentiti e bloccati, Liste di blocco, Relay, Bluesky e Dati di Bluesky (finché Bluesky è attivo, vedi [Bluesky](#bluesky)), Consegne |
| **Server** | Informazioni su questo server, Impostazioni del server, Conservazione, Archiviazione, Processi in background |

Su uno schermo largo i gruppi sono un elenco accanto alla pagina, ciascuno con una riga che dice cosa contiene, e le sezioni del gruppo aperto sono elencate sotto di esso. Su uno schermo stretto sono una fila di schede sopra la pagina. **Trova un'impostazione** cerca in tutti i gruppi insieme, per nome della sezione, per descrizione o per una parola con cui è nota (“cron”, “spam”, “blocklist”).

La pagina si apre su **Panoramica**, e **Richiede attenzione**, in cima, elenca ciò che è in attesa, a partire dal più urgente, ogni riga un link alla sezione che se ne occupa: processi in background in ritardo o non registrati, consegne vicine all'abbandono, segnalazioni aperte, post in attesa di revisione, registrazioni in attesa di approvazione, ciò che un server pubblico dovrebbe mostrare e non mostra (vedi [Pronto per essere pubblico](#ready-to-be-public); solo per gli amministratori) e consegne non riuscite che verranno ritentate. I gruppi con qualcosa in attesa mostrano il numero accanto al nome; una consegna ritentata e le informazioni di base di un server che si limita a federare sono elencate ma non contate, perché sono informazioni e non lavoro in attesa.

Ogni sezione ha un id, e l'indirizzo indica quella sullo schermo: `/settings/admin/social#reports` apre Moderazione su Segnalazioni. La notifica di segnalazione e il widget Segnalazioni della dashboard portano a `#reports`, il widget sullo stato della federazione a `#federation`.


- **Segnalazioni** — ciò di cui si sono lamentate le persone di qui e i server pari altrove. Quelle aperte sono la tabella; quelle risolte sono raccolte sotto di esse e vengono caricate una pagina alla volta quando si apre la sezione richiusa. Cinquanta per pagina, lato server, con un *Mostra altro* sotto ciascuna delle due.
- **Attività qui** — i post scritti su questo server nell'ultimo giorno e nell'ultima settimana, e quanti account li hanno scritti. Solo post locali: un conteggio che includesse ciò che è arrivato sarebbe un numero sugli altri server e sull'impostazione di conservazione di questo.
- **Commenti in attesa di revisione** — la coda di revisione: il primo post di un nuovo account e i post che hanno fatto scattare una delle regole antispam. Ogni riga riporta il testo, perché un post trattenuto non è in nessuna timeline e non c'è altro posto dove andarlo a leggere. *Pubblica* lo invia; *Rifiuta* lo elimina e lo comunica all'autore o all'autrice. Tre interruttori in alto attivano e disattivano la revisione del primo post, le regole antispam e la trattenuta di ogni post che contiene un video.
- **Funzionalità** — ciò che questa istanza offre a chi la usa. Tre interruttori, **tutti attivi per impostazione predefinita**: *Shorts di 24 ore* (shorts che vedono solo i follower e che spariscono dopo un giorno) e le timeline *Foto* e *Video*. Disattivarne uno lo toglie dalla barra laterale e smette di offrirlo; nulla di già pubblicato viene toccato, quindi un video pubblicato mentre Video era disattivato resta un video e ricompare nel momento in cui lo si riattiva. La quarta impostazione sono i gruppi Nextcloud che diventano liste di Aloha Social, ed è **vuota per impostazione predefinita**: chiunque appartenga a un gruppo scelto riceve una lista per quel gruppo con i membri che hanno un account Aloha Social, nessuno viene seguito tramite essa e nulla viene federato, ma una lista di gruppo rivela a tutti i membri del gruppo chi altro ne fa parte -- ed è per questo che nessun gruppo diventa una lista finché un amministratore o un'amministratrice non lo sceglie. Deselezionare un gruppo toglie le sue liste alla successiva riconciliazione del cron. L'ultimo interruttore riguarda le *emoji animate* nel selettore di GIF (`gif_pack`, attivo per impostazione predefinita), e la scheda dice da dove vengono: il server scarica ogni immagine una volta da `fonts.gstatic.com` di Google. Solo per gli amministratori, non per i delegati.
- **Account** — tutti gli account che questa istanza conosce, che qualcuno si sia lamentato o no. Cerca per nome utente, per handle o per istanza, filtra per origine e per ciò che pesa su di loro, e intervieni su qualsiasi di essi.
- **Refused photos** — file che questa istanza non conserverà, identificati dal loro sha256. L'unica cosa che gli strumenti a livello di account non fanno è impedire che un *file* ritorni; un file rifiutato viene respinto ovunque arrivi, che sia un caricamento qui o un allegato scaricato da un altro server. L'elenco mostra i 100 più recenti; quando ce ne sono di più dice quanti, e **Mostra altro** aggiunge i 100 successivi sotto. **Consenti di nuovo** funziona su qualsiasi riga, in qualsiasi pagina.
- **Topics on Discover** — alcuni argomenti con un nome, ciascuno un piccolo gruppo di hashtag, mostrati in cima alla pagina **Scopri** sopra gli elenchi delle tendenze. Le tendenze su un piccolo server sono quattro hashtag e un matrimonio; questa è la parte della pagina scelta invece che contata, ed è ciò che fa sembrare Scopri un buon punto di partenza. (La voce **Esplora** della barra laterale è un'altra cosa: gli hashtag e le liste che ciascuno segue, con la sua icona a forma di binocolo.) Per impostazione predefinita non c'è nessun argomento, e quella parte della pagina manca finché non se ne aggiunge uno.
- **Cosa può essere di tendenza** — Esplora mostra ciò di cui si parla, contato e nient'altro, quindi il primo hashtag sgradevole che prende piede lo fa sulla pagina Esplora di tutti, e l'unico rimedio era aspettare. Escluderne uno lo nasconde da ogni elenco di tendenze qui e dalla griglia di Scopri; i contatori continuano a contare, quindi riammetterlo ripristina il numero che avrebbe avuto. Gli hashtag si possono escludere dall'elenco delle tendenze in tempo reale lì accanto; un link o un post si esclude incollandone l'indirizzo. Ciò che è escluso forma un unico elenco, di qualunque tipo sia, perché la domanda è “cosa sto tenendo fuori da Esplora”.
- **Emoji personalizzate** — le immagini che le persone di qui possono inserire in un post come `:shortcode:`. Viaggiano con il post, quindi le vede anche chi è su un altro server. Il caricamento passa per lo stesso codice usato da `occ social:emoji`, quindi ciò che viene rifiutato qui è esattamente ciò che rifiuta il comando.
- **GIF library** — le immagini proprie di questo server nel selettore di GIF dell'editor, offerte a tutti prima delle emoji animate: elencale, aggiungine una (un nome, ciò che le persone cercano, e una GIF, una WebP animata o un MP4 di al massimo 8 MiB) e rimuovine una. Aggiungerne una con un nome già presente nella raccolta la sostituisce; rimuoverne una lascia come sono i post che l'hanno allegata. Il caricamento passa per lo stesso codice usato da `occ social:gif add`, con gli stessi controlli. Aperta ai delegati, come Emoji personalizzate.
- **Informazioni su questo server** (nel gruppo **Server**) — tutto ciò che mostra la pagina **Informazioni su questo server** del menu dell'account, per gli utenti, in un unico posto:
  - il **nome**, che è quello di Temi (Theming), mostrato con un link a Temi;
  - la **descrizione** (`extended_description`), che è anche ciò che le app Mastodon ricevono come descrizione di questo server, il suo primo paragrafo dove un'app elenca i server; senza descrizione ricevono lo slogan di Temi;
  - l'**indirizzo di contatto** e l'**account di contatto** (`contact_email`, `contact_account`);
  - le **regole del server**, una per riga. Ogni client le mostra a chi sta decidendo se iscriversi, `/api/v1/instance/rules` le fornisce, e una segnalazione per violazione delle regole le cita. I moderatori a cui la sezione è delegata possono modificare le regole; la descrizione e il contatto spettano all'amministrazione;
  - il *Privacy policy link* e il *Legal notice link* di Temi, mostrati con un link a Temi, dove si impostano.

  Quando il server è aperto al pubblico e manca qualcosa di tutto questo, la sezione dice cosa, con una frase per ciascun elemento. Le regole e le emoji un tempo si impostavano solo tramite `occ`, ed è per questo che la maggior parte delle istanze non aveva né le une né le altre.
- **Conservazione** — per quanto tempo si conservano i post remoti che non interessano a nessuno qui.
- **Archiviazione** — cosa c'è sul disco, diviso tra ciò che è stato pubblicato qui (il lavoro di qualcuno, che non va da nessuna parte) e ciò che è in cache da altri server. Il totale lo calcola il processo in background una volta al giorno, perché contarlo richiede una ricerca per ogni file salvato; la pagina dice quando è stato misurato. `occ social:media:usage` lo misura su richiesta. Sotto i dati, i due limiti della cache dei media di altri server — i giorni per cui si conserva una copia (predefinito 30) e lo spazio massimo che può occupare (predefinito 5 GiB) — e ciò che l'ultima pulizia giornaliera ha rimosso. Vedi [La cache dei media riempie il disco](#the-media-cache-fills-the-disk).

  Non è una scheda, ma è la cosa da sapere accanto a questa: un **allegato remoto rifiutato** — dopo aver cambiato i limiti dei media di questa istanza o aver risolto un problema temporaneo all'origine, riprova solo quel file con `occ social:media:retry <remote_url>`. Usa esattamente il `remote_url` indicato dall'allegato; Aloha Social cancella il rifiuto salvato per quell'unica riga non in cache e riprova subito. I normali controlli sui media valgono comunque, quindi un nuovo tentativo può essere rifiutato di nuovo. Un'immagine che ha semplicemente impiegato troppo ad arrivare mentre il suo post veniva ricevuto non viene rifiutata: il processo in background la scarica di nuovo, e sia lui sia il comando di nuovo tentativo concedono due minuti a un download.
- **Consegne** — cosa sta facendo la coda in uscita, compreso da quanto tempo fallisce la consegna che fallisce da più tempo: i conteggi dicono quanto e dove, e questo dato dice se è cominciato un'ora fa o una settimana fa, che è la differenza tra un server pari che si sta riavviando e una consegna che non avverrà mai.
- **Processi in background** — quando è stato eseguito l'ultima volta ciascun processo cron di questa app, e se è più tardi del dovuto. Quasi tutto ciò che l'app fa lontano da una pagina avviene secondo una pianificazione: i post vengono inviati, gli shorts di 24 ore scadono, i media vengono ripuliti, i video transcodificati, i dati sull'archiviazione rilevati. Quando il cron si ferma, il sintomo è un post che non arriva mai e un disco che non si svuota mai, e nulla nell'app lo diceva. Un processo è considerato in ritardo dopo **tre** dei suoi intervalli, perché il cron di Nextcloud è a sua volta periodico e un processo da cinque minuti su un timer da quindici minuti è sempre indietro di due intervalli senza che ci sia nulla di sbagliato. Un processo del tutto assente dall'elenco è l'aspetto di un aggiornamento le cui migrazioni non sono state eseguite; la pagina lo dice invece di mostrare uno zero. I dati vengono letti dall'elenco dei processi di Nextcloud, quindi non possono discostarsi da ciò che è realmente accaduto.
- **Server consentiti e bloccati** — la lista di blocco o la lista dei consentiti, la stessa che gestisce `occ social:fediverse`.
- **Liste di blocco** — importa una lista di server da bloccare, con un'anteprima di ciò che farebbe, oppure segui una lista che qualcun altro pubblica; vedi [*seguire una lista pubblicata*](#commands-by-task) sotto Moderazione, più avanti.
- **Annunci** — un avviso che ogni account di qui vede una volta.
- **Impostazioni del server** — le impostazioni a livello di istanza qui sotto, che prima non avevano alcuna interfaccia e si potevano impostare solo con `occ config:app:set`; il contatto e la descrizione sono in **Informazioni su questo server**. Tra queste c'è la scelta se i metadati pubblici dell'istanza mostrino quanti account e post ha questo server (`hide_instance_counts`).
- **Relay** — i relay a cui questo server è iscritto. Un nuovo server vede solo ciò che seguono le persone che lo usano, quindi la sua timeline federata è vuota il primo giorno e scarna per mesi, e là fuori nessuno ne ha ancora sentito parlare. Un relay rompe questo circolo: ritrasmette i post pubblici di ogni server iscritto e inoltra a tutti loro i post pubblici di questo server. Incolla l'indirizzo del relay — i relay lo pubblicano sulla propria pagina principale, e di solito finisce con `/actor` — e la riga mostrerà **In attesa di risposta** finché il relay non risponde, il che per alcuni relay significa quando una persona ha esaminato la richiesta. Si condividono **i post pubblici e nient'altro**: un post solo per i follower ha un pubblico scelto, e un relay è l'opposto di un pubblico scelto. Un post arrivato tramite relay viene scaricato dal server che lo ha scritto invece di essere preso per buono dal relay, quindi arriva come il post che è e non come “relay.example ha condiviso questo”.

Ogni sezione è una scheda con il suo nome e una riga che dice a cosa serve, e le tre azioni che non si possono annullare — sospendere un account, rimuovere un post, rimuovere un annuncio — chiedono conferma in una finestra di dialogo che dice cosa comportano prima di eseguirle.

La pagina può essere **delegata**: assegna la sezione Aloha Social a un gruppo in *Privilegi di amministrazione* e quel gruppo potrà moderare senza amministrare il server. Impostazioni del server e Relay sono l'eccezione — nessuna delle due viene mostrata a un delegato e i loro endpoint lo respingono, perché ciò che contengono è una decisione sul server e non su una segnalazione: un relay cambia ciò che contiene ogni timeline federata qui e dove viene inviato ogni post pubblico scritto qui. Un delegato non può intervenire sull'account di un amministratore Nextcloud, e nessuno — amministratore o delegato — può silenziare, sospendere, revocare un provvedimento o ripulire il proprio account.

### Per te {#for-you}

**Amministrazione → Aloha Social → Per te** ha un interruttore per il feed, **Show a For you feed**, attivo per impostazione predefinita. “Per te” ordina i post per ogni persona in base alle persone che segue, agli hashtag che legge, al contenuto dei post, alla loro freschezza e a ciò che è popolare qui e su altri server; chi legge non sceglie argomenti. L'app web e le app mobili leggono la stessa classifica (`/api/v1/recommendations/timeline`, e `/api/v1/timelines/interests` per i client Mastodon). Disattivarlo nasconde il feed e ferma ogni apprendimento, conservando ciò che è stato appreso. Vedi [For-You.md](For-You.md) per il modello dei dati e del consenso.

L'apprendimento è **su consenso** di ciascun lettore. **Learn from my reading**, nelle impostazioni di “Per te” di ogni persona, fa contare gli hashtag che legge; **Also learn from likes, saves and the videos I watch** è un secondo consenso che si aggiunge al primo. L'interruttore **Learn from reading for people who have not chosen** della scheda (`interests_default`) è disattivato per impostazione predefinita; attivarlo rende il primo dei due il comportamento predefinito per ogni lettore che non ha scelto, il che può richiedere il suo consenso dove la profilazione basata sulla lettura lo richiede. Gli interessi appresi vengono conservati mentre l'apprendimento è disattivato.

Due pause sotto **If something goes wrong** servono in caso di incidente: **Pause fetching posts from other servers** (`rec_remote_discovery_paused`) lascia a “Per te” i post che questo server ha già, e **Pause learning from likes, saves and watching** (`rec_learning_paused`) ferma per tutti l'apprendimento dalle attività. I quattro numeri che regolano gli interessi per hashtag (`interests_half_life`, `interests_threshold`, `interests_cap`, `interests_window`) si impostano solo con `occ config:app:set social`.

---

## Utenti esterni {#external-users}

Le persone senza un account su questo server possono registrarne uno da sole, quando un amministratore o un'amministratrice lo attiva. Accedono dalla normale pagina di accesso e raggiungono Aloha Social e nient'altro. È disattivato per impostazione predefinita, e le tre schede si trovano nel gruppo **Registrazioni** della pagina di amministrazione, solo per gli amministratori veri e propri: chi può avere un account qui non è una decisione che spetta ai moderatori.

**Registrazione.** L'interruttore *Consenti alle persone di registrarsi*, il numero massimo di account esterni (la registrazione si chiude quando se ne raggiunge il numero, con un messaggio che lo dice), i megabyte di media che ciascuno può caricare e l'età minima che una persona conferma. *Chi ottiene un account* è chiunque si registri, chiunque un amministratore approvi, oppure solo chi ha un link di invito; un invito fa entrare chi lo possiede in ogni modalità, senza approvazione. Con *Confirm the email address* attivo, come da impostazione predefinita, l'account viene creato quando si apre il link nell'email di conferma, quindi il server ha bisogno di una posta funzionante. Con *Chiunque si registri* e la conferma disattivata, ogni registrazione diventa subito un account, creato con qualunque indirizzo sia stato digitato; la scheda mostra un avviso finché il modulo è impostato così, e lascia a te la scelta. Il modulo chiede anche di accettare le regole del server (nella sezione **Informazioni su questo server**) e rimanda all'informativa sulla privacy e alle note legali impostate in Amministrazione → Temi. Il riquadro con le informazioni aggiuntive su registrazione e privacy è testo semplice mostrato nella pagina di introduzione e accanto al modulo. Parte da un modello tradotto e può essere adattato a questa istanza. *Richiedi a chi si registra di accettare questo avviso* aggiunge una casella di spunta obbligatoria. Quando è attivo, Aloha Social registra insieme all'account la versione del testo, l'ora e il testo accettato. Il record resta per tutta la vita dell'account e viene rimosso quando l'account viene eliminato. Per le registrazioni in attesa, la presa visione passa all'account quando viene creato; quelle rifiutate vengono rimosse, e le registrazioni non confermate scadono dopo 24 ore. Queste impostazioni forniscono una traccia di controllo, non una consulenza legale né la garanzia che un avviso sia sufficiente per una determinata giurisdizione. Chi gestisce il server resta responsabile delle norme locali e di qualsiasi consenso richiesto. *Make the browser solve a puzzle before registering*, attivo per impostazione predefinita, chiede una prova di lavoro (proof of work) per ogni registrazione che non arriva con un link di invito: quando il modulo si apre, il browser riceve un rompicapo e ci lavora in background (in un Web Worker) mentre la persona scrive, e la registrazione porta con sé la soluzione. Nulla viene inviato a terzi, a differenza di un servizio captcha. Ogni soluzione viene accettata una sola volta e per 20 minuti. Così ogni registrazione costa qualche secondo di calcolo, che chi compila il modulo quasi non nota e che uno script che registra migliaia di account paga migliaia di volte; non ferma un attaccante determinato con abbastanza computer. È attivo anche in modalità di approvazione: lì, altrimenti, le registrazioni automatiche riempirebbero la coda di approvazione, che smette di accettare registrazioni a 1000, e farebbero partire un'email di conferma ciascuna. *Difficulty* si misura in bit, da 12 a 24, e ogni passo raddoppia il lavoro: con il valore predefinito di 20 un computer impiega circa un secondo e un telefono qualche secondo, a volte più di dieci, che per lo più passano mentre si compila il modulo. La pagina può avviare un worker dagli script di questo stesso server (`worker-src 'self'`); dove un browser non riesce ad avviarne uno, il rompicapo viene risolto nella pagina stessa. Aumentala quando le registrazioni automatiche passano, abbassala quando le persone si stancano di aspettare.

*Nomi utente che nessuno può registrare* si aggiunge a un elenco integrato (`admin`, `root`, `support`, `social`, `postmaster` e simili). I domini email presenti nella lista di blocco degli accessi vengono rifiutati qui come per ogni account.

Il modulo non rivela a chi lo compila se un indirizzo email è già registrato qui, né se un nome utente è il login di un utente Nextcloud senza account Aloha Social. In entrambi i casi la risposta è la stessa di una nuova registrazione, “controlla la tua email”, e l'email va invece a quell'indirizzo: *Hai già un account*, oppure *Scegli un altro nome utente*. Una registrazione del genere conta per il limite di registrazioni per indirizzo come qualsiasi altra. Con *Confirm the email address* disattivato una nuova registrazione riceve una risposta diversa, quindi lì le risposte si possono distinguere.

Perché il modulo non possa essere usato per riempire la casella di uno sconosciuto da molti indirizzi, le email che invia sono limitate anche per destinatario: una sola *Hai già un account* o *Scegli un altro nome utente* per indirizzo email ogni 6 ore (un link di conferma fa partire la stessa attesa), e al massimo 3 email di qualsiasi tipo dal modulo verso uno stesso indirizzo in 24 ore. L'indirizzo viene contato come lo riceve la sua casella — maiuscole, un `+tag` e i punti di Gmail non lo rendono un altro indirizzo — e solo come hash calcolato con il segreto dell'istanza. Un'email trattenuta riceve esattamente la stessa risposta di una inviata; un link di conferma trattenuto non salva alcuna registrazione, quindi l'indirizzo torna libero quando il limite scade.

*Richiedi l'autenticazione a due fattori* è l'impostazione di Nextcloud per l'autenticazione a due fattori obbligatoria per il gruppo `social-external`, la stessa che si trova in Amministrazione → Sicurezza; cambiarla richiede la tua password. Quando è attiva, gli utenti esterni configurano un secondo fattore al primo accesso.

Dove Aloha Social è attivo solo per alcuni gruppi, gli utenti esterni vengono ammessi aggiungendo `social-external` a quei gruppi. Attivare la registrazione lo fa automaticamente, e la scheda avvisa e offre un pulsante quando la restrizione li lascia fuori.

**In attesa e invitati.** Le registrazioni in attesa di approvazione, con *Approva*, che crea l'account e invia un'email alla persona, e *Rifiuta*, che elimina la registrazione e le invia un'email, con un motivo se lo indichi. Sotto, i collegamenti di invito: una nota per ricordare a chi è destinato ciascuno, quante registrazioni ammette (0 per un numero illimitato) e per quanti giorni funziona (0 per sempre). *Consenti a tutti qui di inviare collegamenti di invito* dà anche a ogni utente una sezione *Invita persone* nelle sue impostazioni di Aloha Social, con link monouso che funzionano per una settimana, al massimo dieci aperti alla volta. Agli utenti esterni non viene mai offerta e non possono inviare inviti: una registrazione su invito salta l'approvazione, quindi i loro inviti permetterebbero a ogni persona invitata di farne entrare altre senza che nessuno le approvi. Nemmeno un account sospeso può inviare inviti, e i link che aveva inviato prima della sospensione smettono di funzionare. Una registrazione confermata dopo il passaggio alla modalità con approvazione attende anch'essa l'approvazione, anche se era stata inviata prima.

**Account esterni.** Ogni account esterno con la sua email e lo stato di verifica, lo stato attivo o disattivato, l'origine della registrazione, quando si è registrato e quando ha effettuato l'ultimo accesso, l'uso dei media, e la versione e l'ora dell'eventuale avviso di registrazione accettato. La ricerca trova il nome utente e il nome visualizzato. Ordina per nome utente o per data di registrazione, dal più recente o dal più vecchio. I filtri riguardano lo stato dell'account, l'origine e la data di registrazione, l'attività di accesso, l'uso minimo di media e l'accettazione dell'avviso. L'elenco è suddiviso in pagine e a ogni richiesta esamina al massimo un numero limitato di candidati. *Disattiva* e *Attiva* sono quelli di Nextcloud. *Promuovi* trasforma un account esterno in un normale account di questo server con lo stesso nome utente, la stessa password, la stessa configurazione a due fattori e lo stesso account Aloha Social; da quel momento valgono i gruppi e le app che gli assegni, e non si può tornare indietro. *Elimina* rimuove l'account e il suo account Aloha Social, come avviene quando si elimina qualsiasi utente Nextcloud. Entrambe le azioni chiedono la tua password. Gli utenti esterni compaiono anche nella pagina Utenti, con *Aloha Social* come backend e nel gruppo `social-external`.

**App Guests.** Gli account auto-registrati di Aloha Social usano il backend utenti `Social` di Aloha Social e il gruppo `social-external`. Sono distinti dagli account creati dall'[app Guests](https://github.com/nextcloud/guests), che usa il backend `Guests` e il gruppo `guest_app`. Le restrizioni sugli account e il filtro dei collaboratori di Aloha Social riguardano solo il suo backend, quindi non classificano un account dell'app Guests come account esterno di Aloha Social. Le due app possono essere installate insieme, ma è l'app Guests a stabilire quali app Nextcloud possono aprire i suoi account: aggiungi `social` alla sua lista di app consentite se quegli account devono usare Aloha Social. Questa impostazione non applica a un account Guests le restrizioni riservate ad Aloha Social; gli account Guests restano regolati dall'app Guests e dalle regole dei gruppi Nextcloud.

Cosa raggiunge un utente esterno: Aloha Social, l'accesso e l'uscita, le proprie impostazioni personali per dati personali, lingua, sicurezza, aspetto e notifiche, e le proprie notifiche. Tutto il resto viene rifiutato prima di essere eseguito, comprese tutte le app installate in seguito, e WebDAV, CalDAV e CardDAV sono rifiutati del tutto, quindi i client desktop e mobili di Nextcloud e Talk non funzionano per loro; le app Mastodon sì. Nessuno al di fuori di Aloha Social li trova nella finestra di condivisione, nel menu dei contatti, nell'elenco degli stati utente o nella rubrica di sistema. Vedi [Architecture.md](Architecture.md#external-users) per sapere come.

`occ social:reset` si rifiuta di funzionare finché esistono account esterni: i loro login sono righe di questa app.
## Aloha Directory {#aloha-directory}

[Aloha Directory](https://directory.aloha.social) è il posto in cui le app Aloha Social trovano un server da suggerire a chi si iscrive. I curatori esaminano ogni server prima di inserirlo nell'elenco e poi lo controllano ogni ora. Partecipare è facoltativo. La lettura dei suoi elenchi è attiva per impostazione predefinita: il server li scarica una volta al giorno e li verifica con la chiave radice della directory, che è fissata nell'app.

**Entrare nell'elenco.** In *Amministrazione → Aloha Social → Registrazioni → Aloha Directory*:

1. Apri le registrazioni in *Chi può registrarsi*, liberamente o con approvazione. Un server che accetta solo inviti non viene inserito nell'elenco.
2. Compila il profilo: chi gestisce il server, dove si trova il server, gli impegni di moderazione e lo spazio di archiviazione per account. I campi vuoti usano ciò che il server dice già di sé; le regole vengono da *Informazioni su questo server*.
3. Imposta l'indirizzo di contatto in *Informazioni su questo server*. La directory invia lì le decisioni dei curatori e l'avviso quando la chiave di directory del server viene sostituita; un server senza indirizzo di contatto non può chiedere di essere inserito.
4. Premi *Ask to be listed*. Il server crea una chiave usata solo per la directory e fornisce una verifica (challenge) su `/.well-known/aloha-directory`, che la directory scarica via HTTPS insieme a NodeInfo. La pagina mostra l'esito entro un minuto.

La directory raggiunge il server al suo indirizzo Nextcloud. Ha bisogno di `/.well-known/aloha-directory`, `/.well-known/nodeinfo`, `/status.php` e `/api/v2/instance` alla radice di quell'host: le regole per il server web in `contrib/webserver` inoltrano l'ultimo.

In seguito un processo in background invia un segnale di vita (heartbeat) ogni ora: se le registrazioni sono aperte, quanti account liberi ci sono (al massimo il numero che hai impostato), quanto è lunga la coda di approvazione e se le consegne procedono, e il numero di account, a meno che i conteggi non siano nascosti (`hide_instance_counts`). La directory pubblica solo cifre approssimative (“molti posti”). Le domande dei curatori e i reclami che inoltrano compaiono nella sezione, dove puoi rispondere. *Leave the directory* ritira il server. Quando la directory rifiuta (per esempio perché l'orologio del server è sfasato di più di cinque minuti), la sezione mostra il motivo e il server resta nell'elenco finché non riesce a ritirarsi.

**Ricerca.** Quando le persone cercano qualcuno da seguire, il server interroga fino a quattro fornitori di ricerca accettati dai curatori, presi dal file firmato `search.json`, invece di un elenco fisso di grandi server. I fornitori che condividono la lingua del server vengono per primi. Puoi disattivarlo nella stessa sezione, oppure indicare le tue fonti nel valore dell'app `directories`.

**Fare da fornitore di ricerca.** In *Search for other servers*, nel profilo, *Answer account searches from other Aloha servers* offre questo server come uno di quei fornitori. Gli altri server Aloha Social gli chiedono allora degli account (`/api/v1/accounts/lookup` e `/api/v1/directory`) senza accedere, al massimo 30 volte al minuto ciascuno. Serve l'indirizzo di un'informativa che dica cosa si può trovare e cosa viene registrato, e per quanti giorni le ricerche restano nei log, al massimo
7. Sono i curatori a decidere se il server diventa un fornitore.

**Gli elenchi si usano solo se la verifica riesce.** Ogni elenco è firmato. Il server controlla la firma con la chiave radice della directory e rifiuta un elenco più vecchio di quello che ha già. Un elenco vale solo finché una chiave che lo ha firmato è ancora attendibile: quando la directory revoca una chiave di elenco, il server scarta ciò che era firmato solo da quella chiave e accetta il successivo elenco firmato. L'app fissa la chiave radice mostrata su [directory.aloha.social/keys](https://directory.aloha.social/keys). `directory_root_keys` la sostituisce per una directory di prova (staging); finché quell'impostazione non contiene una chiave utilizzabile, non viene letto nulla e la sezione lo dice sotto l'interruttore della ricerca.

## Moderazione {#moderating}

Le segnalazioni arrivano da due direzioni: un utente locale che segnala qualcuno tramite un client, e un'istanza pari che invia `POST /api/v1/reports` per il reclamo di uno dei suoi utenti. Entrambe finiscono nella stessa tabella, e gli amministratori (e il gruppo delegato) ricevono una notifica. Nell'interfaccia web un utente segnala un post dal suo menu o un account dal suo profilo, scegliendo una categoria (spam, violazione delle regole del server, illegale, altro); per una violazione delle regole sceglie le regole coinvolte, che la tabella Segnalazioni elenca sotto la categoria con il testo che ogni regola aveva quando la segnalazione è stata inviata. Una segnalazione su un account di un altro server può anche essere inoltrata a quel server, a nome di questo server.

Un moderatore può fare cinque cose a un account, in ordine di gravità:

| Azione | Cosa comporta | Reversibile |
|--------|---------------|------------|
| **Avvisa** | Niente. All'account viene detto che c'è un problema e tutto il resto rimane com'è. | n/d |
| **Mark everything sensitive** | Ogni post che l'account pubblica da ora in poi viene contrassegnato come sensibile, qualunque cosa dica. Resta nelle timeline e i suoi follower continuano a vederlo — dietro un clic. | sì, completamente |
| **Silenzia** | L'account esce dalle timeline pubblica e globale. Chi lo segue di proposito continua a vederlo. | sì, completamente |
| **Rimuovi** | Un post viene eliminato. Un post locale viene eliminato ovunque sia arrivato; uno remoto solo qui. | no |
| **Sospendi** | Tutto ciò che l'account ha pubblicato qui viene eliminato, il suo attore in cache viene scartato, i suoi rapporti di follow in entrambe le direzioni spariscono, e tutto ciò che invia in seguito viene rifiutato. La sospensione di un account **locale** viene federata come `Delete`. | il rifiuto cessa; nulla di ciò che è stato eliminato ritorna |

*Risolvi* segna il reclamo come gestito e non cambia nulla dell'account, quindi una segnalazione si può chiudere dopo aver applicato una qualsiasi delle quattro azioni, o nessuna.

**Disattivare l'utente Nextcloud** non è un'azione di moderazione, e non elimina nulla: i post, i follower e l'identità nel Fediverso e su Bluesky dell'account restano. Blocca le app della persona. I token delle app Mastodon, le password per app e le sessioni di accesso (OAuth) di Bluesky, il trasferimento qui di un account Bluesky e i caricamenti di video a nome dell'account vengono tutti rifiutati finché l'utente è disattivato, e nessuna notifica push arriva ai dispositivi della persona. Nulla viene revocato, quindi riattivare l'utente fa tornare le app senza dover accedere di nuovo.

**Chi ha segnalato viene informato dell'esito** (DSA art. 16(5)). Risolvere una segnalazione inviata da qualcuno di questo server gli invia una notifica Nextcloud che dice se i moderatori *took action* o *took no action*, mai quale moderatore ha deciso. *Action* significa un avviso, una silenziazione, una sospensione o una rimozione registrata contro l'account segnalato dopo l'invio della segnalazione, oppure eseguita dalla segnalazione stessa; contrassegnare come sensibili i media dell'account e la revoca di un provvedimento non contano. Riaprire la segnalazione ritira la notifica, e risolverla di nuovo ne invia una nuova. Per una segnalazione arrivata da un altro server non c'è nessuno qui da informare.

**Cosa viene registrato.** `social_moderation` contiene ciò che vale *adesso* — una riga per account, sostituita dalla decisione successiva ed eliminata quando il provvedimento viene revocato. `social_strikes` è lo storico: un avviso, una silenziazione, una sospensione, una rimozione e una revoca scrivono ciascuno una riga con il nome del moderatore, e nulla la cancella se non la scomparsa dell'account stesso. Il conteggio dei provvedimenti nell'elenco degli account conta ciò che pesa sull'account, quindi una revoca è nello storico e non nel conteggio.

**Account verificati.** Questo server può garantire per degli account — un'azienda che verifica le proprie persone, una comunità gli account che conosce — e un account verificato porta una spunta accanto al nome ovunque qui, con l'etichetta *Verificato da* e un nome. I moderatori verificano un account in **Moderazione → Account verificati** (tramite il suo handle; la sezione elenca ogni account verificato, chi lo ha verificato e quando) oppure dal menu del profilo dell'account (*Verifica account*, *Rimuovi verifica*). Si può verificare qualsiasi account: uno di qui, uno su un altro server del Fediverso, uno su Bluesky.

Il nome dopo *Verificato da* è quello dell'**account verificatore**, che un amministratore o un'amministratrice (non un delegato) sceglie nella stessa sezione: un account locale che rappresenta il server o l'organizzazione. Senza di esso, le spunte vengono date a nome del server stesso (Temi). Con Bluesky attivo, l'account verificatore riceve un'identità Bluesky, e ogni verifica di un account che ne ha una — ogni account locale, ogni account Bluesky — viene pubblicata anche da esso come verifica Bluesky, riscritta automaticamente quando l'account verificato cambia handle o nome visualizzato. **Le app Bluesky mostrano quelle spunte solo quando Bluesky considera l'account verificatore un verificatore attendibile**, il che è una decisione di Bluesky e non una che questo server può prendere (l'annuncio di Bluesky: https://bsky.social/about/blog/04-21-2025-verification); fino ad allora sono mostrate solo qui. Un account del Fediverso senza identità Bluesky è verificato solo qui, e l'elenco lo dice. Scegliere un altro account verificatore sposta ogni verifica su di esso in background; non sceglierne nessuno ritira quelle pubblicate.

**Il registro di controllo.** Sospendere, silenziare, revocare un provvedimento, rimuovere un post e bloccare o sbloccare un'istanza emettono ciascuno `OCP\Log\Audit\CriticalActionPerformedEvent`, quindi con l'app `admin_audit` del core attiva finiscono nel registro di controllo accanto a “l'utente X è stato aggiunto al gruppo Y”, con il nome del moderatore che ha agito. Senza quell'app nessuno ascolta e non viene scritto nulla. Su Nextcloud 36 e successivi ogni voce riporta un id di operazione:

| Operazione | Registrata quando |
| --- | --- |
| `social.account.silenced` | Un account viene silenziato |
| `social.account.suspended` | Un account viene sospeso |
| `social.account.forced_sensitive` | I post che un account pubblica da ora in poi vengono contrassegnati come sensibili; i post precedenti mantengono il proprio contrassegno |
| `social.account.forced_sensitive_lifted` | Quel contrassegno viene revocato |
| `social.account.lifted` | Una silenziazione o una sospensione viene revocata |
| `social.post.taken_down` | Un moderatore rimuove un post |
| `social.instance.blocked` | Un'istanza viene aggiunta alla lista di blocco |
| `social.instance.unblocked` | Un'istanza viene tolta dalla lista di blocco |
| `social.instance.allowed` | Un'istanza viene aggiunta alla lista dei consentiti |
| `social.instance.disallowed` | Un'istanza viene tolta dalla lista dei consentiti |

**Prima che qualcuno lo veda.** Due regole trattengono un post invece di pubblicarlo. Le regole antispam sono attive per impostazione predefinita; la revisione del primo post è disattivata finché un amministratore o un'amministratrice non la attiva:

- **revisione del primo post** (`review_first_post`) trattiene il primo post di un account che non ha ancora pubblicato nulla qui. Gli account qui sono utenti Nextcloud, quindi uno spammer deve ricevere un account da questo server prima di poter pubblicare qualcosa — e su un'istanza che dà account a sconosciuti, la cosa più economica che si possa fare è far sì che la prima cosa che scrivono venga vista da una persona. **Disattivata per impostazione predefinita**: sull'istanza normale, i cui account sono persone create dall'amministrazione, tratteneva il primo post di ogni nuova persona e faceva sembrare rotti i suoi primi cinque minuti — l'editor si chiudeva, il post non compariva ed esisteva solo in un pannello che nessuno aveva ancora aperto. Attivala dove la registrazione è aperta. **I post di un amministratore non vengono mai trattenuti**: chi può svuotare la coda non è qualcuno da metterci dentro, e il primo post su un'istanza nuova di zecca è dell'amministratore — trattenuto, faceva sembrare rotta un'installazione appena fatta, perché il post non compariva e l'unico posto in cui esisteva era un pannello che non aveva ancora aperto.
- **autospam** (`autospam`) trattiene un post che fa scattare una regola di un elenco brevissimo: più di cinque link in un post breve, oppure più di cinque menzioni da un account che nessuno segue e che non segue nessuno. Non c'è un elenco di parole né un punteggio — “sette link” è qualcosa con cui un moderatore può essere d'accordo o no in un secondo, “0,82” no.

Un **messaggio diretto non viene mai trattenuto**, qualunque cosa dica: trattenerlo metterebbe una corrispondenza privata davanti a un moderatore a cui non era indirizzata, per il motivo di una macchina. Né lo è un post di un account contro cui c'è già una decisione in vigore — di quell'account si sta già occupando la decisione.

Nulla viene pubblicato, e nulla viene eliminato, senza che qualcuno prema qualcosa. Un post trattenuto viene salvato come la *richiesta* inviata dal client, non come un post: non è in nessuna timeline, in nessun profilo, in nessuna outbox e in nessuna ricerca, nemmeno quelli del suo autore, e la sua copia è in **il tuo profilo → Drafts → In attesa di revisione**, dove l'autore può ritirarla. Approvarlo ripercorre per la richiesta la strada di un post immediato e lo data al momento attuale. Rifiutarlo lo elimina, lo comunica all'autore e registra un provvedimento di rimozione. Un account può averne venti in attesa; oltre quel numero i suoi post vengono rifiutati direttamente, perché nessuno leggerà il quarantesimo.

**Istanze, non account.** *Server consentiti e bloccati* è l'elenco a livello di istanza. In modalità lista di blocco (quella predefinita, `access_type=all_but`) tutto ciò che vi compare viene rifiutato, compreso ogni sottodominio, e bloccare un dominio mette in coda l'eliminazione di tutto ciò che ha mai inviato. In modalità lista dei consentiti (`none_but`) l'elenco contiene le uniche istanze con cui questo server parlerà — e il confronto è esatto, quindi un sottodominio di un dominio in elenco è un'istanza diversa e non è compreso.

L'unica cosa che una voce comprende è **ciò che un'istanza consentita tiene altrove**. Le immagini di un post vengono scaricate da qualunque host il post indichi come loro sede, e di norma non è l'host da cui viene il post: un post su `mastodon.xyz` ha i suoi media su `6-28.mastodon.xyz`, e anche un object storage o una CDN sono comuni. Questi host vengono giudicati come l'istanza che li ha indicati, perché nessuno può elencare i bucket in cui un altro server tiene le sue immagini. Giudicarli a sé rifiutava ogni immagine di ogni istanza consentita, così la modalità lista dei consentiti federava il testo e nient'altro.

In modalità lista di blocco un'istanza che è un fastidio più che una minaccia può essere **silenziata** invece che bloccata: i suoi account escono dalle timeline pubbliche e restano leggibili per chi li segue, e nulla viene eliminato. Il modulo *Aggiungi istanza* chiede quale delle due (*Blocca* o *Silenzia*), e una voce già in elenco si può cambiare con il suo pulsante **Modifica**; `occ social:fediverse silence` fa lo stesso da una shell. Ogni voce può avere due motivazioni: una **nota per i moderatori**, che vedono solo le persone che possono aprire questa pagina e l'API di amministrazione di Mastodon, e una **motivazione pubblica**, che `/api/v1/instance/domain_blocks` fornisce come `comment` quando il server pubblica il suo elenco (*Pubblica l'elenco delle istanze bloccate* nella scheda Server, `publish_blocks`). Entrambe sono conservate in `social_server_block` accanto al dominio, al massimo 1000 caratteri ciascuna, e spariscono quando l'istanza viene tolta da entrambi gli elenchi — bloccarla di nuovo in seguito riparte senza motivazione. Un elenco importato come CSV porta le motivazioni nella sua colonna `#public_comment` (quella che scrive l'esportazione di Mastodon) per le istanze che l'importazione aggiunge; un'istanza già in elenco mantiene ciò che era stato scritto qui.

---

### Da un'app di amministrazione Pixelfed {#from-a-pixelfed-admin-app}

Le schermate di amministrazione dell'app ufficiale di Pixelfed chiamano le route `/api/admin/*` proprie di Pixelfed, e questa istanza risponde — dietro lo stesso controllo di accesso di tutto quanto sopra, e tramite lo stesso servizio, quindi una rimozione dall'app è la stessa rimozione di una fatta da questa pagina. Utenti, segnalazioni aperte e istanze con cui questo server federa ci sono tutti; `unlisted` di Pixelfed su un'istanza corrisponde al livello di silenziazione e il suo `banned` alla lista di blocco. La sua schermata **autospam** mostra la coda di revisione di questa istanza, con *not spam* che pubblica un post trattenuto e *delete* che lo rifiuta. Ciò che questa istanza non ha — contrassegni per account “unlisted” o “content warning”, interruttori che si azionano dall'app — riceve come risposta che non esiste o un rifiuto motivato, mai un 200 che non ha cambiato nulla. Le route e le loro risposte sono in [API.md](API.md).

## Configurazione {#configuration}

Tutto ciò che segue è configurazione dell'app sotto `social`, letta e scritta con:

```bash
occ config:app:get social <key>
occ config:app:set social <key> --value=<value>
```

Niente di tutto questo è raggiungibile tramite l'API di configurazione delle app del core: la pagina delle impostazioni scrive tramite i propri endpoint con validazione, e un delegato può scrivere solo ciò che accettano le route di moderazione.

### Impostati dall'app, non da te {#set-by-the-app-not-by-you}

| Chiave | Predefinito | Significato |
|-----|---------|---------|
| `cloud_url` | *(vuoto)* | L'indirizzo base da cui si costruisce ogni id, confermato da un amministratore nella schermata di configurazione (vedi [Prima che federi](#before-it-federates)). Cambiarlo a mano non riscrive gli id già emessi. |
| `setup_admins_notified` | *(vuoto)* | Quando gli amministratori sono stati avvisati, come timestamp Unix, che qualcuno ha aperto l'app prima che fosse configurata. Scritto una volta sola, così vengono avvisati una volta sola. Dato di servizio, non un'impostazione. |
| `social_url` | *(vuoto)* | L'URL base dell'app (`…/apps/social/`), da cui viene generato ogni id e che usano i link ai profili, WebFinger e NodeInfo. Ricavato da `cloud_url` — mai dalla richiesta — la prima volta che l'app viene aperta con `cloud_url` impostato, e di nuovo da `occ social:reset`. |
| `social_address` | *(vuoto)* | Il nome host con cui vengono federati gli account, quando non è l'host di `cloud_url`. Impostalo solo se l'indirizzo nel Fediverso è davvero diverso dall'host Nextcloud, e solo prima che esista il primo account. Il dominio ha poi bisogno dei [reindirizzamenti a Nextcloud](#accounts-on-another-domain-than-nextcloud). |
| `service` | `1` | Non usato; un residuo dell'installer originale. |
| `installed_version` | | Scritto dal meccanismo di aggiornamento. |
| `media_cache_purged` | *(scritto dalla pulizia)* | Ciò che l'ultima pulizia della cache dei media ha rimosso, come JSON con il momento in cui è stata eseguita: file e byte, per tipo, e le righe i cui file erano già spariti. Scritto da `Cron\MediaSweep` e da `occ social:media:purge` (non da una prova a vuoto); lo mostra la scheda Archiviazione. Dato di servizio, non un'impostazione; salvato in modo lazy, quindi Nextcloud lo carica solo quando viene letto. |
| `media_usage` | *(scritto dal processo)* | L'ultima misurazione di ciò che c'è sul disco, come JSON con il momento in cui è stata fatta. Dato di servizio, non un'impostazione: il percorso richiede uno `stat` per ogni file salvato e va fatto nel cron, quindi la pagina di amministrazione legge questo valore invece di contare al caricamento della pagina. Salvato in modo lazy, quindi Nextcloud lo carica solo quando viene letto; un valore che una versione precedente ha salvato nell'altro modo viene trasferito la prima volta che viene letto o scritto. |
| `mastodon_stream_heartbeat` | *(scritto dal daemon)* | Quando `occ social:mastodon:stream` ha detto l'ultima volta che era in servizio, come timestamp Unix, rinnovato ogni 30 secondi e impostato a `0` quando si ferma. Dato di servizio, non un'impostazione: l'entità dell'istanza annuncia un indirizzo di streaming (`urls.streaming_api`, `configuration.urls.streaming`) solo finché questo valore ha meno di 90 secondi, così le app su un server senza il daemon interrogano periodicamente. Salvato in modo lazy. |
| `directory_known` | *(scritto dal processo)* | Ciò che `Cron\Cache` ha scoperto l'ultima volta sui server che la pagina Scopri può interrogare: l'elenco dei server di `fediverse.info` e il software NodeInfo di ogni server pari federato, come JSON con la data di lettura di ciascuno. Dato di servizio, non un'impostazione: la pagina legge questo valore invece di interrogare quei server mentre qualcuno aspetta. |
| `polls_swept` | `0` | Fin dove è arrivata la pulizia dei sondaggi chiusi, come timestamp. |
| `stream_author_hosts_filled` | `0` | Impostato a `1` da `Cron\StreamAuthorHosts` quando ogni post riporta l'host del suo autore in `social_stream.author_host`. Fino ad allora i filtri per domini bloccati e istanze silenziate confrontano un post anche in base all'id del suo attore, il che è più lento. Dato di servizio, non un'impostazione. |
| `thread_roots_filled` | *(non impostato)* | Impostato a `1` da `Cron\ThreadRoots` quando ogni messaggio diretto salvato ha la radice del suo thread. Dato di servizio: `Cron\BackfillWatch` rimette in coda il processo finché questo valore manca. |
| `stream_card_urls_filled` | `0` | Impostato a `1` da `Cron\BackfillCardUrls` quando ogni anteprima di link riporta l'hash del suo indirizzo in `social_stream_card.url_prim`. Fino ad allora la timeline di un link guarda anche le anteprime che non ce l'hanno, il che è più lento. Dato di servizio, non un'impostazione. |
| `story_secret` | *(generato)* | Il segreto da cui deriva la capability di recupero di uno short di 24 ore (la bearcap con cui Pixelfed lo scarica), creato la prima volta che ne viene pubblicato uno. Cambiarlo invalida tutte insieme le capability in circolazione, ed è l'unica revoca che serve: uno short di 24 ore vive un giorno. Non impostarlo mai a mano. |
| `cache_cron_start` | `0` | Da quale dei passaggi di `Cron\Cache` comincia il prossimo ciclo. Scritto dal processo quando esaurisce il suo budget di cinque minuti, così su un'istanza molto attiva i passaggi in fondo all'elenco non sono quelli che non vengono mai eseguiti; un ciclo che termina riparte dall'inizio. Dato di servizio, non un'impostazione. |
| `poster_backfill_cursor` | `0` | Il nid dell'ultimo video salvato che `Cron\VideoPosters` ha esaminato per un fotogramma di anteprima. Scritto dal processo, cinque video ogni quindici minuti; un video da cui non è riuscito a ricavare un fotogramma resta indietro e il processo non lo riprova — `occ social:media:posters` riprova ogni video che ne è ancora privo. Dato di servizio, non un'impostazione: eliminalo perché il processo ripassi tutti i video. |
| `avatar_thumb_cursor` | `0` | Il nid dell'ultimo avatar remoto in cache a cui `Cron\Cache` ha dato la piccola miniatura disegnata dall'app web, oppure `done` quando li ha passati tutti. Scritto dal processo, 100 avatar per ciclo; gli avatar messi in cache da allora vengono salvati con la loro miniatura. Dato di servizio, non un'impostazione: eliminalo perché il processo riesamini tutti gli avatar in cache. |
| `orphaned_accounts_cursor` | *(vuoto)* | L'`id_prim` dell'ultimo account che `Cron\OrphanedAccounts` ha esaminato cercando un utente Nextcloud eliminato; vuoto per partire dal primo. Dato di servizio. |
| `orphaned_accounts_seen` | *(vuoto)* | Gli account di utenti Nextcloud eliminati trovati da `Cron\OrphanedAccounts`, come JSON dall'id utente al momento in cui ha visto ciascuno la prima volta; li elimina un giorno dopo. Dato di servizio. |
| `notification_digests_cursor` | *(vuoto)* | L'id utente visitato per ultimo da `Cron\NotificationDigests`. Un'esecuzione visita al massimo 1000 utenti con riepiloghi o ore di silenzio, in ordine di id utente, e la successiva riprende dall'utente dopo questo, ricominciando dal primo alla fine, così ogni utente di questo tipo ha il suo turno, per quanti siano. Dato di servizio, non un'impostazione. |
| `backups_cursor` | *(vuoto)* | L'id utente visitato per ultimo da `Cron\Backups`. Un'esecuzione mette in coda al massimo 200 backup, in ordine di id utente, e la successiva riprende dall'utente dopo questo, ricominciando dal primo alla fine. Dato di servizio, non un'impostazione. |
| `client_api_root` | *(non impostato)* | Se l'API dei client ha risposto alla radice del dominio l'ultima volta che il controllo di configurazione *Le app Mastodon non possono connettersi a questo server* l'ha verificata: `1`, `0`, oppure non impostato dove nessuno l'ha ancora chiesto. Salvato e non solo tenuto in cache perché da esso si costruisce il documento di discovery OAuth, e quella è una route che qualsiasi client può chiamare. |
| `client_api_scheme` | *(non impostato)* | Se la risposta di quella verifica conteneva indirizzi con lo schema con cui era stata chiesta: `0` quando si è visto un proxy che perde lo schema (ogni URL assoluto dice `http` su un sito `https`), cosa che lo stesso controllo di configurazione segnala. |
| `dest_nid_filled` | `0` | Impostato a `1` da `Version1000Date20260917000001` quando ogni riga dei destinatari riporta l'id numerico del post, il che permette alla timeline home di usare la sua query di paginazione veloce; è un flag, perché chiedere alla tabella una riga con nid zero significa scansionare per intero la tabella più grande dell'app. Dato di servizio, non un'impostazione. |
| `atproto_firehose_status` | *(vuoto)* | L'ultimo rapporto del daemon firehose (`occ social:atproto:serve`), come JSON: se è in esecuzione, il suo pid, quando è partito e quando ha fatto l'ultimo rapporto, il numero di sequenza di testa e quanti relay sono iscritti. Lo leggono la scheda Bluesky e il controllo di configurazione; un daemon che non fa rapporto da un minuto viene mostrato come fermo. |
| `atproto_crawl_accepted` | `0` | Ora Unix dell'ultima richiesta di crawl a un relay accettata per questo PDS. Dato di servizio usato dalla pianificazione automatica dei nuovi tentativi; non modificarlo a mano. |
| `atproto_crawl_attempted` | `0` | Ora Unix dell'ultimo tentativo automatico di crawl da parte di un relay, compresi i tentativi che nessun relay ha accettato. Dato di servizio usato per non chiedere crawl troppo spesso; non modificarlo a mano. |
| `atproto_crawl_results` | `[]` | Risultato JSON dell'ultima richiesta automatica di crawl ai relay, per relay, oppure un errore quando la richiesta non è riuscita. Mostrato nella diagnostica dello stato di Bluesky; non modificarlo a mano. |
| `atproto_delete_cursor` | `0` | Fin dove è arrivata la pulizia delle eliminazioni Bluesky nel suo passaggio lento su tutti i post Bluesky salvati, 25 per esecuzione. Il passaggio ricomincia alla fine, così i post con PDS temporaneamente non disponibili vengono ritentati. Dato di servizio, non un'impostazione. |
| `atproto_delete_recent_cursor` | `0` | Fin dove è arrivato il passaggio veloce della pulizia delle eliminazioni sui post Bluesky pubblicati negli ultimi sette giorni, fino a otto pagine da 25 per esecuzione. Ricomincia alla fine del periodo. Dato di servizio, non un'impostazione. |
| `atproto_delete_max_nid` | `0` | L'id di post più alto rilevato all'inizio del passaggio attuale della pulizia delle eliminazioni. I nuovi post aspettano il passaggio successivo, così una timeline in crescita non può continuare a spostare in avanti la fine della pulizia. Dato di servizio, non un'impostazione. |
| `atproto_detach_cursor` | `0` | Lo stesso per la pulizia sulle citazioni locali di post Bluesky dell'ultimo mese, che segna come revocata anche qui una citazione che l'autore citato ha staccato. |
| `stream_archived_filled` | `0` | Impostato a `1` da `Version1000Date20261013100500` quando ogni post ha un valore in `social_stream.archived`. Fino ad allora ogni elenco di post ammette anche un post la cui colonna è ancora vuota, un `OR` che il database pianifica male. |
| `stream_media_kind_filled` | `0` | Impostato a `1` da `Version1000Date20261013100500` quando nessun post è più privo di `media_kind`. Fino ad allora i filtri Foto, Video e media giudicano un post anche dai suoi allegati, e le timeline ristrette usano la query con join, più lenta. |
| `retention_checked` | *(scritto dalla pulizia)* | Fin dove il percorso di conservazione di oggi ha valutato i vecchi post remoti, come `day\|creation\|id_prim`. Ogni esecuzione riprende da lì, così un post che la conservazione mantiene viene esaminato una volta al giorno; la prima esecuzione di un nuovo giorno riparte dal post più vecchio. Eliminarlo fa ripartire il percorso. |
| `index_skipped` | *(non impostato)* | Quanti post la riparazione dell'indice delle timeline (`Cron\Index`) ha rinunciato a sistemare; lo mostra il controllo di configurazione *riparazioni dell'indice*. Vedi [Post saltati dalle riparazioni dell'indice](#posts-the-index-repairs-skipped). |
| `search_index_skipped` | *(non impostato)* | Quanti post il riempimento retroattivo della ricerca (`Cron\SearchIndex`) ha lasciato fuori dall'indice delle parole; lo mostra lo stesso controllo. |
| `search_index_failing` | *(non impostato)* | `cursor:count` del blocco su cui il riempimento retroattivo della ricerca continua a fallire; dopo due fallimenti indicizza un post alla volta finché non trova il post da saltare. |
### Impostazioni del server {#server-settings}

Impostazioni valide per tutta l'istanza. La maggior parte si trova nella sezione **Impostazioni del server** della pagina delle impostazioni, mentre il contatto e la descrizione sono in **Informazioni su questo server**; entrambe controllano gli intervalli indicati qui, e ognuna si può impostare anche con `occ`.

| Chiave | Predefinito | Significato |
|-----|---------|---------|
| `contact_email` | *(vuoto)* | A chi scrivere riguardo a questa istanza. È `instance.email` di Mastodon: ogni client lo legge alla sua prima richiesta e lo mostra nella pagina di informazioni del server. Resta vuoto finché qualcuno non lo compila, cosa che finora la maggior parte delle istanze non ha mai fatto, perché niente diceva che esistesse. |
| `contact_account` | *(vuoto)* | L'account Aloha Social locale responsabile di questa istanza. Scegli un account locale in base al nome utente in Informazioni su questo server; gli account remoti e gli account di team senza un utente Nextcloud vengono rifiutati. Aloha Social salva l'id dell'utente Nextcloud a cui appartiene e risale all'account attuale quando costruisce `/api/v1/instance` e `/api/v2/instance`, così le modifiche al profilo si riflettono senza riscrivere l'impostazione. Se svuoti il campo, l'account di contatto viene omesso. |
| `extended_description` | *(vuoto)* | Che cos'è questa istanza, scritto in Informazioni su questo server: la pagina Informazioni lo mostra, le app Mastodon lo ricevono come `description` dell'istanza (il primo paragrafo come `short_description` e in `/api/v2/instance`; se è vuoto, lo slogan di Theming), e `/api/v1/instance/extended_description` lo fornisce. Fino a 10.000 caratteri. |
| `max_size` | `10` | La dimensione massima di un'immagine o di un file caricato, in MB. 1–10.240. |
| `max_video_size` | `2048` | Il video più grande, in MB. 1–102.400. Gli altri server rifiutano già file molto più piccoli di questo limite. |
| `image_max_edge` | `0` | Il lato più lungo che può avere un'immagine **salvata**, in pixel. `0` salva ogni caricamento esattamente com'è arrivato: è il valore predefinito, e l'unica impostazione che non perde nulla, perché questa app rimuove i metadati senza perdita di qualità e ricodifica un'immagine solo se deve ruotarla. Impostalo (480–16.384) su un'istanza dove lo spazio costa o dove le persone pubblicano da un telefono da 48 megapixel. Un'immagine già entro il limite non viene ricodificata, perché non rimpicciolire nulla e perdere comunque una generazione di qualità sarebbe il peggio di entrambe le cose. Un'immagine con un lato di oltre 5.000 pixel viene inviata agli altri server senza indicarne le dimensioni, perché Pixelfed scarta un post che ne dichiara di più grandi. |
| `image_quality` | `85` | La qualità con cui viene salvata un'immagine ricodificata, 40–100. Viene considerata solo quando `image_max_edge` è impostato. |
| `video_transcode` | `1` | Se i video caricati qui vengono ricodificati in H.264 dentro un MP4 da un processo in background; un video in cache da un altro server non viene mai toccato. **Attivo per impostazione predefinita, e non fa nulla dove ffmpeg non è installato**: il controllo di configurazione *Aloha Social: conversione video* dice qual è il caso. Che cosa converte: `.mov`, WebM, Matroska e gli altri formati in `VideoTranscodeService::CONVERTIBLE`, e un MP4 il cui video ffprobe non riconosce come H.264 (per esempio HEVC, che i telefoni registrano e che solo Safari riproduce). Un MP4 H.264 non viene mai ricodificato; senza ffprobe un MP4 resta com'è. Perché: **il `media_types` predefinito di Pixelfed accetta `video/mp4` e nient'altro**, quindi ogni `video/quicktime` pubblicato da qui, cioè ogni video preso direttamente da un iPhone, viene scartato dalla sua inbox senza avvisare nessuno, e Safari non riproduce WebM. **Il file convertito sostituisce l'originale, che viene eliminato**: la ricodifica comporta una perdita di qualità, quindi disattivala dove i file caricati vanno conservati esattamente come sono. Non viene mai eseguita durante un caricamento: convertire un video richiede minuti, non i secondi di un fotogramma di anteprima, quindi il caricamento termina come ha sempre fatto. Un **nuovo post** con un video del genere viene messo in coda ma **trattenuto** mentre il suo video viene convertito da un processo dedicato alla successiva esecuzione di cron, e poi parte indicando l'MP4; lo si trattiene per al massimo dieci minuti (`VideoDeliveryHold::HOLD_SECONDS`), dopo i quali viene consegnato così com'è. I post senza un video del genere, e tutti i post su un server senza ffmpeg o con questa opzione disattivata, non vengono trattenuti affatto. I video più vecchi vengono convertiti da un passaggio periodico, uno ogni quarto d'ora; per smaltire subito un arretrato usa `occ social:media:transcode`. Un'istanza che non ha mai salvato questa chiave la trova attiva dopo l'aggiornamento. |
| `video_max_height` | `1080` | L'altezza massima con cui viene scritto un video convertito, 240–2160. Solo più piccolo, mai più grande: un video a 480p resta a 480p. Viene considerata solo quando `video_transcode` è attivo. |
| `video_ladder` | `0` | Se ogni MP4 salvato viene scritto **anche** in una scala di dimensioni più piccole, come HLS, così che un player possa scegliere quella adatta alla connessione. È una questione diversa da `video_transcode`, che riguarda il fatto che un video si possa riprodurre altrove; questa riguarda il fatto che si possa guardare su un telefono in treno. Disattivato per impostazione predefinita, perché significa diverse codifiche ffmpeg per ogni video su questo server. Ogni gradino è un solo file (`-hls_flags single_file` scrive la versione come MP4 frammentato e la playlist indirizza i suoi segmenti come intervalli di byte), quindi un video di quaranta minuti sono tre file anziché mille, che è anche la forma in cui pubblica PeerTube. L'originale viene conservato ed è ciò che usa un player senza HLS. Richiede ffmpeg **e** ffprobe. Un video ogni mezz'ora; per smaltire subito un arretrato usa `occ social:media:ladder`. Viene costruita solo da `video/mp4`: un `.mov` passa prima dal transcodificatore. |
| `video_ladder_heights` | `360,720,1080` | Quali altezze, separate da virgole, 144–2160. Le altezze uguali o superiori a quella del video vengono saltate anziché ingrandite, e l'altezza del video stesso è sempre un gradino, quindi il gradino migliore non è mai peggiore del file accanto. Un elenco senza nulla di utilizzabile viene rifiutato dalla scheda di amministrazione, invece di essere sostituito in silenzio con il valore predefinito. Viene considerata solo quando `video_ladder` è attivo. |
| `search_window_days` | `365` | Fino a quanto indietro nel tempo scorre una ricerca nei contenuti quando non può usare il suo indice delle parole: prima che `Cron\SearchIndex` abbia indicizzato i post salvati prima dell'aggiornamento (finché `search_index_ready` non è `1`), per una query che è solo l'inizio di una parola, e per una composta soltanto dalle parole funzionali inglesi e tedesche che l'indice tralascia (`the`, `and`, `der`, `und` …). Una ricerca del genere è un intervallo anziché una singola parola indicizzata, e senza limiti legge ogni post che l'istanza abbia mai salvato; un anno copre ciò che chiunque stia cercando. `0` cerca in tutto, cosa che un'istanza abbastanza piccola può permettersi. Una ricerca di parole intere legge l'indice e non è limitata da questa impostazione. |
| `rec_remote_discovery_paused` | `0` | Ferma le richieste di scoperta remota di Per te verso il Fediverso e Bluesky; i post già presenti qui vengono comunque ordinati. |
| `rec_learning_paused` | `0` | Ferma per tutti l'apprendimento dall'attività di Per te, compresi gli account che hanno dato il consenso. |
| `local_actor_cursor` | `''` | Dato di servizio, non un'impostazione: il punto a cui è arrivato il giro di cron che aggiorna gli account locali. Prima leggeva in memoria tutti gli account locali a ogni passaggio; ora procede a pagine, ed è questo valore che fa continuare il passaggio successivo invece di ricominciare da capo. |
| `profile_link_cursor` | `''` | Dato di servizio, non un'impostazione: il punto a cui è arrivato il giro di cron sugli account locali i cui campi del profilo contengono un link, così il passaggio successivo controlla i prossimi. |
| `video_quota` | `0` | Quanti megabyte di video può conservare qui **un singolo account**; `0` significa nessuna quota, che è ciò che di fatto ha oggi ogni istanza. È una questione diversa da `max_video_size`, che è un limite sul singolo file: quello riguarda una richiesta, questa un anno di richieste. Disattivata per impostazione predefinita, perché un'istanza che ha funzionato senza quota e se ne ritrova una dopo l'aggiornamento comincerebbe a rifiutare i caricamenti proprio degli account che la usano di più. Viene verificata una volta, quando un caricamento viene scritto, rispetto alla dimensione registrata per ogni file salvato: un video caricato prima che questa app registrasse le dimensioni non conta nulla finché il processo giornaliero sull'utilizzo non ci è passato sopra, compilando la colonna man mano. Le **scale che questo server costruisce non contano nella quota**: vengono create perché l'admin le ha chieste, sono parecchie volte più grandi del caricamento e trasformerebbero una quota comunicata a qualcuno in una parecchie volte più piccola. Vengono però contate in ciò che viene mostrato all'admin, perché occupano disco reale. Chi occupa cosa si vede in **Amministrazione → Aloha Social → Archiviazione**. |
| `nsfw_policy` | `default` | Che cosa succede ai contenuti multimediali che qualcuno ha segnato come sensibili, per chi legge e non ha scelto da sé. Sono le tre politiche NSFW di PeerTube con i nomi che Mastodon usa per gli stessi tre stati: `show_all` (il *display* di PeerTube), `default` (il suo *blur*: coperto, con il blurhash visibile, a un tocco di distanza, ed è ciò che questa app ha sempre fatto) e `hide_all` (il suo *hide*: non mostrato, e senza un pulsante per mostrarlo). Chiunque può cambiarla per sé in **Impostazioni** nell'app, e “segui l'istanza” resta uno stato a sé, quindi cambiare questo valore sposta tutti quelli che seguono l'istanza e nessuno di quelli che hanno scelto. Un **avviso sul contenuto è un'altra cosa** e copre sempre il suo post, qualunque cosa dica questa impostazione. |
| `review_videos` | `0` | Se ogni post con un video deve aspettare un moderatore. È la terza regola della coda di revisione, accanto al primo post di un nuovo account e alle regole antispam, ed è quella che vuole un'istanza che ospita video: un video sono minuti dell'attenzione di qualcuno e parecchio disco di qualcun altro. **A differenza delle altre due non riguarda l'account**: anche un account fidato con mille post alle spalle viene trattenuto, ogni volta, perché la questione è il video. Il video di un moderatore non viene trattenuto, e nemmeno un messaggio diretto. Si trova in **Amministrazione → Aloha Social → Moderazione → Commenti in attesa di revisione**, come **Trattieni ogni commento con un video**. |
| `inbox_throttle` | `300` | Richieste in arrivo all'inbox consentite al minuto per indirizzo di origine (un indirizzo IPv6 conta per il suo /64) prima che la firma venga verificata, e quattro volte tanto per host di origine verificato. `0` accetta tutto, ed è ciò che vuole un'istanza dietro un proprio limitatore di frequenza. |
| `rate_limit_user` | `900` | Quante richieste all'API client può fare **un account con accesso effettuato** in ogni finestra, che arrivino con la sua sessione Nextcloud o con il token di un'app Mastodon. Le rotte che si diramano (la ricerca, le directory, il grafo dei follow, i thread, le raccolte di un account, gli hashtag correlati) hanno limiti propri, e li applica Nextcloud (per un token lo fa l'app, perché Nextcloud non conosce l'account del token); questo è il budget per tutto il resto, cioè circa trecento rotte che prima non avevano alcun limite. Generoso di proposito: serve a impedire a uno scraper di leggere l'intera istanza a velocità di macchina, non a dettare il ritmo a un'app. Un solo budget per tutta l'API, non uno per rotta. `0` lo disattiva, ed è ciò che vuole un'istanza dietro un proprio limitatore. La federazione, la coda interna e le rotte che servono byte (allegati, avatar, emoji, GIF) non vengono mai contate, e il feed RSS di un account ha un limite proprio, 300 al minuto per indirizzo: una pagina pubblica sono quaranta richieste di immagini, e le consegne arrivano a raffiche da una manciata di indirizzi. |
| `rate_limit_anon` | `300` | Lo stesso budget per chi chiama **senza un account**, contato per indirizzo (un indirizzo IPv6 conta per il suo /64). |
| `rate_limit_window` | `300` | Quanto dura quella finestra, in secondi. |
| `token_max_days` | `365` | Per quanti giorni funziona un token di accesso OAuth dal momento in cui è stato emesso, **per quanto venga usato**, per un'app che non l'ha mai rinnovato. Quasi tutte le app Mastodon sono di questo tipo (Mastodon stesso emette token che non scadono mai e nessun token di rinnovo, quindi le app non hanno mai imparato a rinnovarli), e per loro questo valore dice ogni quanto chiedono alla persona di accedere di nuovo; un anno lo limita a una volta l'anno, come prima. Un'app che rinnova il token non ne è toccata: oltre questo limite il suo token di accesso viene rifiutato, l'app lo rinnova, e da quel momento vale `refreshed_token_hours`. Ognuno vede quando un'app si disconnetterà da sola in **Impostazioni → Apps → App autorizzate**. `0` lascia vivere per sempre un token in uso. |
| `token_idle_days` | `90` | Per quanti giorni un'app può restare **inutilizzata** (nessuna richiesta con il suo token di accesso, nessun rinnovo) prima di essere disconnessa e di perdere la sua iscrizione alle notifiche push. Ogni utilizzo sposta in avanti la data, quindi un'app usata ogni giorno non ci arriva mai; un telefono dimenticato in un cassetto sì. Almeno `1`. |
| `refreshed_token_hours` | `24` | Per quante ore funziona un token di accesso emesso da un **rinnovo**. Un'app che ha rinnovato una volta ha dimostrato di saper rinnovare il token da sola, quindi i suoi token possono durare poco: un token copiato dal dispositivo smette di funzionare entro questo tempo, e l'app non se ne accorge. Il token di rinnovo stesso cambia a ogni uso, e uno usato due volte disconnette l'app. `0` conta questi token secondo `token_max_days` come tutti gli altri. |
| `follow_limit` | `100` | Quanti follow può inviare **un singolo account** in un'ora. Un account compromesso, o uno che esegue uno script, può spedire follow a migliaia di server dall'indirizzo di questa istanza in pochi minuti, e ognuno è una richiesta firmata di cui questa istanza risponde. Un'ora anziché un giorno perché ciò che questo limite intercetta è una raffica, e abbastanza alto da lasciar passare comunque l'importazione di un elenco di follow da un altro server. Viene contato dalle righe del database, quindi regge anche su un'istanza senza memcache. `0` significa nessun limite. |
| `atproto_opaque_records` | `10000` | Quanti record può tenere **un singolo account** nel suo repository Bluesky in collezioni per cui Aloha Social non ha un ruolo, cioè tutto tranne post, like, repost, follow, blocchi, il profilo, l'impostazione della chat, liste, elementi delle liste, starter pack, generatori di feed, gate e link del profilo. Le app possono scrivere record del genere, e questo server li salva e li pubblica così come sono scritti, quindi senza un limite una sola app potrebbe riempire il repository e ogni relay che lo copia. Una scrittura oltre il limite viene rifiutata con un errore `InvalidRequest` che indica i limiti; eliminare questi record resta possibile. I record portati da un trasferimento vengono contati ma mai rifiutati. `0` significa nessun limite. |
| `atproto_opaque_mb` | `50` | Lo stesso limite in megabyte: la dimensione totale di quei record, così come sono salvati. `0` significa nessun limite. |
| `atproto_kept_records` | `100000` | Quanti tra liste, elementi delle liste, starter pack, generatori di feed, gate di thread e post e link del profilo può tenere **un singolo account** nel suo repository Bluesky, contati insieme. Li scrivono le app Bluesky, e questo server li salva e li pubblica così come sono scritti; il limite è molto più alto di ciò che una persona accumula e serve a fermare un'app che scrive senza fine. Una scrittura oltre il limite viene rifiutata con un errore `InvalidRequest` che indica i limiti; eliminare resta possibile, e ciò che scrive questo server stesso o che porta un trasferimento viene contato ma mai rifiutato. `0` significa nessun limite. |
| `atproto_kept_mb` | `100` | Lo stesso limite in megabyte: la dimensione totale di quei record, così come sono salvati. `0` significa nessun limite. |
| `atproto_move_repo_mb` | `256` | Il repository più grande, in megabyte, che un account Bluesky che si trasferisce qui può portare con sé, sia che lo scarichi questo server (*Porta qui il tuo account Bluesky*) sia che lo invii uno strumento (`com.atproto.repo.importRepo`). Il repository viene letto interamente in memoria e occupa circa tre volte la sua dimensione mentre viene controllato e scritto, quindi il limite effettivo non supera mai un quarto del `memory_limit` di PHP nel processo che se ne occupa: il processo in background per un trasferimento avviato qui, il server web per l'importazione di uno strumento. Con i 512 MB consigliati da Nextcloud sono 128 MB; per accogliere account più grandi alza `memory_limit` (per `php-cli` e per il server web) insieme a questo valore. Un repository oltre il limite ferma il trasferimento con `repo-too-large` (uno strumento riceve **413**). Un account con 100.000 post e like occupa all'incirca da 30 a 50 MB. `0` significa nessun limite oltre a quello della memoria. |
| `domain_media_quota` | `0` | Quanti megabyte di media può tenere qui **un singolo altro server**. Ogni immagine in un post di un account che qualcuno qui segue viene scaricata e messa in cache, e niente limitava tutto questo in base alla provenienza: un server che pubblica immagini grandi a ritmo elevato riempie il disco di ogni istanza che segue qualcuno su di esso. Il server è l'host dell'indirizzo del file stesso (il suo `url`), che per un'istanza Mastodon è spesso un host separato per i media. Il conteggio parte dal valore rilevato dal giro giornaliero sull'archiviazione, più i byte messi in cache con successo da quell'host da allora: i download rifiutati o illeggibili non consumano quota. Il valore può essere vecchio fino a un giorno e tende a rifiutare in anticipo. Disattivata per impostazione predefinita, perché un'istanza che federa da un anno e si ritrova una quota dopo l'aggiornamento comincerebbe a rifiutare le immagini dei server con cui comunica di più. Chi occupa cosa si vede in **Amministrazione → Aloha Social → Archiviazione**. |
| `secure_mode` | `0` | Rifiuta le richieste ActivityPub non firmate. È la modalità sicura di Mastodon. Attivarla rende questa istanza invisibile a ogni server che non firma le sue richieste e a ogni lettore anonimo; è una decisione su con chi federare, non una misura di protezione da applicare di default. |
| `publish_blocks` | `0` | Pubblica le istanze bloccate e silenziate, con le loro motivazioni pubbliche, su `/api/v1/instance/domain_blocks`, come fa Mastodon, così chi sta scegliendo un server può vedere con chi non comunica. Se *questo* server vuole che chiunque possa leggerlo è una decisione sulla trasparenza. |
| `allow_self_signed` | `0` | Accetta server i cui certificati non superano la verifica. **Solo per lo sviluppo**: su un server usato da altri, consegna ogni richiesta federata a chiunque riesca a rispondere a quell'indirizzo. |
| `hide_instance_counts` | `0` | Tiene il numero di account e di post fuori dai metadati pubblici dell'istanza, che chiunque può leggere senza accedere e che i crawler del Fediverso raccolgono: `/api/v1/instance` e `/api/v2/instance` riportano allora `0`, NodeInfo omette `usage.users.total` e `usage.localPosts`, e `/api/v1/instance/activity` riporta `0` post a settimana. In ogni caso il numero di account è quello degli account di questa app (account locali non eliminati né sospesi), mai tutti gli utenti Nextcloud. Si imposta dalla scheda Server. |
| `stories` | `1` | Se questa istanza offre gli Shorts: un'immagine o un video che sparisce dopo un giorno. Se è disattivato, la barra sparisce dalla timeline e non viene accettato nulla di nuovo; ciò che è già stato pubblicato scade come sarebbe scaduto comunque. Si imposta dalla scheda “Sections”. |
| `gif_pack` | `1` | Se l'editor offre il pacchetto di emoji animate (Noto Animated Emoji di Google). Ciò che viene distribuito con l'app è l'elenco, non le immagini: il server scarica ogni immagine una volta da `fonts.gstatic.com` e la conserva in appdata (`Cron\GifPack` la prima schermata in anticipo, il resto man mano che qualcuno le sceglie). I browser di chi legge chiedono sempre e solo a questo server. `0` non scarica nulla e lascia nel selettore ciò che è stato aggiunto con `occ social:gif add`. Su un server il cui `config.php` imposta `has_internet_connection` a `false` il pacchetto non viene offerto e non viene scaricato nulla, qualunque cosa dica questa impostazione. Si imposta dalla scheda Funzionalità. |
| `section_photos` | `1` | Se la sezione Foto viene offerta nella barra laterale: gli stessi post letti attraverso un filtro. Disattivarla nasconde la sezione e smette di offrirla; i post non vengono toccati, e riattivarla li mostra di nuovo. Si imposta dalla scheda “Sections”. |
| `section_videos` | `1` | Lo stesso per la sezione Video. |
| `group_lists` | `[]` | Quali gruppi Nextcloud diventano liste per i loro membri, come array JSON di id di gruppo; al massimo 100. Vuoto significa nessun gruppo, ed è il valore predefinito: prima ogni gruppo di cui una persona faceva parte diventava una lista, e così tutti in un gruppo venivano a sapere chi altro ne faceva parte. Un gruppo che non esiste più viene scartato quando l'impostazione viene letta, senza riscriverla. Si imposta dalla scheda “Sections”. |
| `interests` | `1` | Se viene offerto Per te. Disattivato nasconde il feed e ferma ogni apprendimento, conservando ciò che è stato appreso. Cambiarlo invalida gli eventi di apprendimento in sospeso provenienti dalle pagine aperte. Un aggiornamento che trova attivo il vecchio `rec_v4_enabled` attiva questa impostazione, poi rimuove quella chiave e `rec_force_legacy_feed` (`Version1000Date20261213000001`). Vedi [For-You.md](For-You.md). |
| `interests_default` | `0` | Se l'apprendimento degli interessi per hashtag è attivo per un utente che non ha mai impostato da sé **Learn from my reading**. **Disattivato per impostazione predefinita, quindi l'apprendimento richiede il consenso**: ogni utente lo attiva in Impostazioni → Lettura → Per te. `1` lo rende il valore predefinito per chiunque non abbia scelto; la scelta dell'utente vince sempre. Disattivarlo non elimina nulla di ciò che è stato appreso, e Per te continua a usarlo; l'apprendimento riprende quando viene riattivato. Un aggiornamento rimuove una volta un `1` salvato (`Version1000Date20261108400000`), perché la scheda di Per te lo salvava insieme a tutti gli altri valori. Non dà il consenso all'apprendimento dall'attività, che è separato. |
| `interests_half_life` | `30` | Quanto velocemente svanisce il punteggio di un hashtag appreso, in giorni (1–365). Solo con `occ`. |
| `interests_threshold` | `3` | Il punteggio che un hashtag appreso deve raggiungere per contare come interesse (0,5–20). Solo con `occ`. |
| `interests_cap` | `30` | Il numero massimo di interessi per hashtag di una singola persona (5–100). Solo con `occ`. |
| `interests_window` | `7` | Fino a quanti giorni indietro la classifica degli hashtag che alimenta Per te va a cercare post (1–30). Solo con `occ`. |
| `cache_actor_days` | `180` | Giorni per cui conservare un account remoto in cache a cui nessuno qui fa più riferimento (nessuno lo segue, non segue nessuno, nessun post salvato, nessuna relazione in sospeso) prima che `Cron\Cache` lo rimuova insieme al suo avatar. `0` disattiva la pulizia. |
| `media_cache_days` | `30` | Giorni per cui conservare una copia in cache dei media di un altro server (un allegato, l'avatar o l'immagine di intestazione di un account remoto, o un'emoji personalizzata) prima che `Cron\MediaSweep` la elimini; viene scaricata di nuovo la prossima volta che qualcuno la guarda. `0` disattiva il limite di età. Si imposta dalla scheda Archiviazione. Vedi [La cache dei media riempie il disco](#the-media-cache-fills-the-disk). |
| `media_cache_mb` | `5120` | Megabyte che le copie in cache dei media di altri server possono occupare in tutto; `Cron\MediaSweep` elimina le più vecchie finché non rientrano nel limite. `0` disattiva il limite di dimensione. Si imposta dalla scheda Archiviazione. |
| `atproto_oauth_trusted` | `[]` | Le app Bluesky di cui l'admin si fa garante, per client id OAuth, come array JSON: la pagina di consenso dell'accesso con Bluesky mostra il nome e il logo di queste app, che non prende mai da un'app sulla sua sola parola. Si imposta dalla scheda Bluesky. |

### Moderazione e federazione {#moderation-and-federation}

| Chiave | Predefinito | Significato |
|-----|---------|---------|
| `access_type` | `all_but` | `all_but`: federa con tutti tranne le istanze elencate (lista di blocco). `none_but`: federa solo con quelle elencate (lista di autorizzazione). |
| `access_list` | `[]` | Le istanze di quella lista, come array JSON di nomi host. Una voce copre anche tutti i propri sottodomini. Si gestisce dalla pagina delle impostazioni e con `occ social:fediverse`. |
| `silenced_list` | `[]` | Istanze i cui account vengono tenuti fuori dalle timeline pubbliche e globali ma restano leggibili per chi li segue. È il livello intermedio che un blocco non ha. |
| `retention_days` | `0` | I post remoti più vecchi di questo valore con cui nessun utente locale ha interagito, di cui nessuno segue l'autore e sotto cui nessuno ha risposto vengono eliminati insieme ai loro allegati in cache. `0` lo disattiva. I contenuti locali non vengono mai toccati. |
| `notification_retention_days` | `90` | Le righe delle notifiche nell'app più vecchie di questo valore vengono eliminate dalla stessa pulizia, che `retention_days` sia impostato o no. `0` le conserva per sempre. |
| `notification_policy_defaults` | *(tranquilla)* | Il valore iniziale della politica delle notifiche di un **nuovo** account locale, come JSON con le cinque chiavi della politica di Mastodon, ciascuna `accept` o `filter`. Se non è impostato, vale la politica tranquilla: le persone che l'account non segue, gli account con meno di 30 giorni, le menzioni private non richieste e gli account limitati da questo server vengono **trattenuti per la revisione** (niente campanella, push o email; aspettano tra le richieste dell'account), tutti gli altri passano. Viene letto una sola volta, quando l'account viene creato (la schermata del primo avvio, `occ social:account:create`, la registrazione di un utente esterno e ogni altro percorso passano tutti dallo stesso `AccountService::createActor()`), quindi cambiarlo **non tocca mai un account esistente**; gli account creati prima che esistesse questa impostazione continuano a ricevere tutto finché chi li possiede non sceglie. Si scrive tramite `GET`/`POST /apps/social/admin/notification-policy` (solo amministratori, non delegati; qualsiasi valore diverso da `accept` o `filter` viene rifiutato con un 422, perché l'admin decide che cosa attende la revisione, mai che cosa viene buttato via), il cui valore attuale la pagina delle impostazioni riceve come `notificationPolicyDefaults`. |
| `federate_blocks` | `1` | Se i blocchi personali di un utente vengono federati all'istanza dell'account bloccato. `0` li tiene locali. |
| `publish_video_objects` | `auto` | La forma, sulla rete, di un post composto da un solo video, per ogni server che lo riceve: un `Video` ActivityPub (la forma di PeerTube, che PeerTube richiede; un `Note` lo scarta) oppure un `Note` con il video allegato (che Pixelfed richiede; Mastodon li legge entrambi). **`auto`**: `Video` ai server che usano PeerTube, `Note` a tutti gli altri. Il software di un server si ricava dal suo NodeInfo: dalla cache della directory quando c'è, altrimenti lo chiede il processo di consegna subito prima di inviare il post (al massimo 8 server per esecuzione del worker, due richieste ciascuno, attraverso la stessa protezione in uscita e la stessa lista di accesso di ogni consegna; una risposta viene conservata una settimana, l'assenza di risposta un giorno). La consegna immediata all'interno della richiesta di pubblicazione non chiede mai; una riga del genere viene lasciata al worker della coda. Anche l'indirizzo del post stesso risponde con il `Video` quando PeerTube lo recupera, in base all'host che ha firmato la richiesta. **`on`** (o `1`): `Video` a ogni server che non si sa essere Pixelfed, senza ricerche. **`off`** (o `0`): `Note` a ogni server, PeerTube compreso, e non viene creato alcun canale per i video di un account: PeerTube allora non li mostra mai. Gli account ricevono il proprio canale video (il `Group` sotto cui PeerTube archivia un `Video`) la prima volta che pubblicano un video, a meno che questa impostazione non sia `off`. |
| `starter_pack_sources` | non impostato | Da dove vengono letti gli starter pack, come array JSON: un handle (`"user@host"`) legge ogni collezione pubblica di quell'account, un indirizzo `https://` legge quella singola collezione, e `"bluesky:suggested"` legge gli starter pack suggeriti da Bluesky finché Bluesky è attivo. Se non è impostato, legge le collezioni curate da @Gargron su mastodon.social (`Gargron@mastodon.social`) e i suggerimenti di Bluesky; `[]` non legge nulla e rimuove ciò che era stato letto. Viene letto una volta al giorno, oppure subito con `occ social:starter-packs:refresh`. Vengono offerte solo le collezioni segnate come individuabili e non sensibili, e solo i membri il cui server ha autorizzato la loro inclusione (FEP-7aa9), al massimo 50 per pack. Un account che hai silenziato o sospeso, uno su un server che blocchi o silenzi, e un account Bluesky che blocchi vengono esclusi da ogni pack, e un pack curato da uno di questi account non viene offerto. Un server che quel giorno non risponde mantiene ciò che era stato letto da lui l'ultima volta. Anche il valore `starter_packs` impostato a `[]` nasconde questi pack. |
| `network_stats` | `1` | Se la pagina delle statistiche può chiedere a [FediDB](https://fedidb.com) quanto è grande il Fediverso (server, account, account che hanno pubblicato nell'ultimo mese) per mostrarlo accanto al numero di server con cui questo federa. Una richiesta ogni sei ore per tutta l'istanza, senza alcun account, alcuna query e nulla su questa istanza; un rilevamento che non risponde viene lasciato in pace per mezz'ora. La richiesta la fa un processo in background dopo che qualcuno ha aperto la pagina con dati da aggiornare, mai durante il caricamento della pagina: finché non è stato eseguito una volta la sezione manca, e gli ultimi dati restano fino a trenta giorni mentre un rilevamento non è raggiungibile. Impostalo a `0` e la sezione non c'è proprio, invece di mostrare zeri: un'istanza che non fa alcuna richiesta in uscita per disegnare una pagina è una cosa legittima da volere. Lo stesso valore governa la sezione sulla **crescita** subito sotto, che chiede a [Fediverse Observer](https://fediverse.observer) gli ultimi due anni mese per mese: FediDB pubblica un'istantanea e nessuno storico, quindi l'andamento nel tempo viene da un secondo rilevamento, una volta al giorno. I due non concordano sui totali, perché esplorano server diversi e contano in modo diverso gli account inattivi, quindi la pagina li tiene separati e indica la fonte di ciascuno: una pagina che ne facesse la media produrrebbe un numero che nessuno dei due rilevamenti sottoscriverebbe. |
| `rules` | *(vuoto)* | Le regole dell'istanza mostrate da `/api/v1/instance/rules`, una per riga. |
| `verification_account` | *(vuoto)* | L'account locale a nome del quale questo server verifica gli account, indicato con l'id dell'actor; si imposta in Moderazione → Account verificati (solo amministratori). Vedi [Moderazione](#moderating). |
| `review_first_post` | `0` | Trattiene il primo post di un account che non ha ancora pubblicato nulla qui, perché un moderatore lo veda prima che parta. Disattivato per impostazione predefinita; attivalo dove gli account vengono dati a sconosciuti. I post dell'admin non vengono mai trattenuti: un moderatore che aspetta sé stesso è un circolo vizioso, e su una nuova istanza il primo post è il suo. |
| `review_posts` | `1` | Quanti post pubblicati deve avere un account prima che i suoi post smettano di essere trattenuti. `1` è la revisione del primo post nel senso di sempre. Un account si “diploma” quando ha avuto approvati altrettanti post: una persona l'ha guardato altrettante volte, che è l'unica misura della fiducia qui che non sia un'ipotesi. Massimo 20. |
| `autospam` | `1` | Trattiene un post che fa scattare una delle regole antispam: più di cinque link in un post breve, oppure più di cinque menzioni da un account che nessuno segue e che non segue nessuno. Le regole non rifiutano mai nulla, mostrano soltanto il post a una persona. |
| `ai_tags` | *(vuoto)* | Hashtag che etichettano un post come **creato con l'IA**, separati da virgole, aggiunti all'elenco integrato (`#aigenerated`, `#aigeneratedart`, `#generatedbyai`, `#genai`, `#generativeai`, `#madewithai`, `#midjourney`, `#stablediffusion`, `#dalle`, `#dalle3`, `#sora`, `#fluxai`, `#comfyui`). Vengono confrontati senza il `#` e senza distinguere maiuscole e minuscole; un tag integrato non si può rimuovere. Il tag generico `#AI` viene sempre ignorato, anche se è elencato qui; tag come `#aiart`, `#aiimage`, `#aiphoto` e `#aivideo` non sono integrati, ma l'admin può aggiungerli. A chi attiva **Nascondi i commenti creati con l'IA** in Impostazioni → Blocked and muted non viene mostrato alcun post con uno di questi tag, né alcun post la cui immagine dichiara nei metadati una provenienza da generazione automatica (IPTC `DigitalSourceType` pari a `trainedAlgorithmicMedia` o `compositeWithTrainedAlgorithmicMedia`, in XMP o dentro un manifesto C2PA; viene letto quando l'immagine viene salvata, prima che i metadati vengano rimossi). **Che cosa può fare e che cosa no:** riconosce le *etichette* (un hashtag aggiunto dall'autore o dal suo strumento, un marchio di provenienza che un generatore ha scritto nel file) e nient'altro. Un post generato che non ha né l'una né l'altro non viene riconosciuto; una vera fotografia etichettata `#ai` dal suo autore non viene scambiata per generata. Qui non c'è nessun classificatore, e non dovrebbe essercene uno. |
| `blocklist_sources` | `[]` | Le liste di blocco pubblicate che questa istanza segue, come JSON: un oggetto per fonte con il suo id, da dove viene scaricata, in che formato è, se è attiva e che cosa ha fatto l'ultima esecuzione. Vuoto finché l'admin non ne attiva una in **Liste di blocco**; `Cron\BlocklistSync` rilegge ogni giorno le fonti attive. Vedi [seguire una lista pubblicata](#commands-by-task). |

### Utenti esterni {#external-users-1}

Si impostano dalle schede degli utenti esterni; queste sono le chiavi che scrivono.

| Chiave | Predefinito | Significato |
|-----|---------|---------|
| `external_enabled` | `0` | Se le persone senza account possono registrarne uno per Aloha Social. |
| `external_max` | `100` | Quanti account esterni possono esistere. |
| `external_media_quota` | `1024` | Megabyte di media che ogni utente esterno può caricare. `0` significa nessuna quota. |
| `external_signup_mode` | `approval` | `open`, `approval` o `invite`. |
| `external_verify_email` | `1` | Se l'indirizzo email viene confermato prima di creare l'account. |
| `external_min_age` | `16` | L'età che una persona conferma alla registrazione. `0` non chiede nulla. |
| `external_reserved` | `[]` | Nomi utente che nessuno può registrare, come array JSON, in aggiunta a quelli integrati. |
| `external_user_invites` | `0` | Se ogni utente può inviare link di invito. |
| `external_signup_notice` | *(vuoto)* | Le informazioni aggiuntive sulla registrazione e sulla privacy mostrate nella pagina introduttiva e accanto al modulo, come testo semplice. Se è vuoto, viene mostrato il testo modello tradotto. |
| `external_signup_pow` | `1` | Se una registrazione senza invito deve portare con sé una prova di lavoro calcolata dal browser. `0` la disattiva. |
| `external_signup_pow_bits` | `20` | La difficoltà di quella prova di lavoro, in bit iniziali a zero di un hash SHA-256, da `12` a `24`. Ogni passo raddoppia il lavoro. |
| `external_signup_notice_required` | `0` | Se per registrarsi bisogna spuntare una casella che conferma di aver letto l'avviso. Se è attivo, la versione dell'avviso, l'ora e il testo così come è stato accettato vengono registrati con l'account (le chiavi per account più sotto). |

### Aloha Directory {#aloha-directory-1}

| Chiave | Predefinito | Significato |
|-----|---------|---------|
| `directory_advertise` | `0` | Se il server partecipa: gli heartbeat vengono inviati finché è attivo. Viene impostato da *Ask to be listed* e *Leave the directory*. |
| `directory_advertised_accounts` | *(vuoto)* | Il numero massimo di account liberi che l'heartbeat riporta. Se è vuoto, li riporta tutti. |
| `directory_aloha_list` | `1` | Se la ricerca interroga i provider selezionati di `search.json`. |
| `directory_list_mirror` | *(vuoto)* | Un indirizzo `https://` da cui leggere le liste al posto della directory. |
| `directory_url` | `https://directory.aloha.social` | La directory stessa; cambiala solo per una directory di staging. |
| `directory_root_keys` | *(vuoto)* | Un oggetto JSON con id di chiavi radice e chiavi pubbliche base64url, usato al posto delle chiavi fissate nell'app. Per una directory di staging. |

### Per singolo account {#per-account}

Valori utente sotto l'app `social`, scritti dall'app per un singolo account e riletti da essa; `occ user:setting <user> social <key>` li mostra. Gli interruttori di apprendimento di Per te che chi legge imposta per sé sono elencati in [For-You.md](For-You.md).

| Chiave | Predefinito | Significato |
|-----|---------|---------|
| `app_settings` | *(non impostato)* | Gli interruttori propri dell'app Pixelfed per questo account, come JSON (`updated_at` e i gruppi `common`), salvati per `/api/v1.1/compose/settings` nel modo in cui li salva Pixelfed, così che un'app reinstallata ritrovi tutto com'era stato lasciato. Vengono conservati solo gli interruttori di Pixelfed; il server non ne interpreta nessuno. |
| `break_reminder_minutes` | *(non impostato)* | Dopo quanti minuti di uso continuato le app suggeriscono una pausa: la scelta personale di ognuno in **Impostazioni → Lettura → Break reminder** (o da un'app Aloha Social), 30 finché non è impostato, `0` disattivato. Non esiste un'impostazione per tutto il server. |
| `external_signup_notice_version` | *(non impostato)* | La versione dell'avviso di registrazione che un utente esterno ha accettato, quando `external_signup_notice_required` era attivo al momento della registrazione. Viene rimosso insieme all'account. |
| `external_signup_notice_accepted` | *(non impostato)* | Quando l'ha accettato, come timestamp Unix. |
| `external_signup_notice_snapshot` | *(non impostato)* | Il testo dell'avviso com'era quando l'ha accettato. |
| `handle_publish_failed` | *(non impostato)* | Quando Nextcloud ha rifiutato per l'ultima volta l'handle Fediverso dell'account sul suo profilo, come timestamp Unix. Per un giorno da quel momento non si riprova a pubblicare l'handle, e il valore viene cancellato quando una pubblicazione riesce. |
| `keyboard_shortcuts` | *(non impostato)* | `0` quando l'account ha disattivato le scorciatoie a un tasto dell'app web con **Usa le scorciatoie da tastiera** nell'elenco Scorciatoie da tastiera (`?`); qualsiasi altro valore le lascia attive. |

### Configurazione di sistema {#system-configuration}

Due valori di `config.php`, che non sono documentati da nessun'altra parte:

| Chiave | Predefinito | Significato |
|-----|---------|---------|
| `social.checkssl` | `true` | Se il controllo di configurazione WebFinger verifica il certificato che gli viene presentato. Impostalo a `false` su un'istanza che usa un certificato di cui il server stesso non si fida. Riguarda solo il controllo: la federazione verifica comunque. |
| `social.tests` | *(non impostato)* | Attiva `GET /apps/social/test/{account}/`, un autotest di WebFinger. Lascialo non impostato fuori dallo sviluppo. |

E due impostazioni di Nextcloud stesso che qui contano: `allow_local_remote_servers`, che deve essere attiva perché un'istanza possa federare con qualcosa su un indirizzo privato (una configurazione da sviluppo), e `has_internet_connection`, che, impostata a `false`, impedisce che il pacchetto di emoji animate venga offerto o scaricato.

---

## Comandi per attività {#commands-by-task}

Il riferimento completo è [OCC-Commands.md](OCC-Commands.md); questi sono quelli che un admin usa più spesso.

**Funziona?**

```bash
occ social:check:install            # the setup checks; reads only, changes nothing
occ social:check:install --offline  # the same without the two network probes
occ social:queue:status             # what the outbound queue is doing
occ social:debug:details <id>       # who can see one post and where it lands
```

`social:check:install` conta anche i follow e i post che puntano a un account che non è più in cache. Si limita a riportarli. `occ social:check:install --repair` li rimuove e dà a ogni account locale il follow verso sé stesso di cui ha bisogno la sua timeline Home. `--config` stampa anche la configurazione dell'app.

Aloha Social ripara anche automaticamente gli indici secondari dei destinatari e degli hashtag, in passaggi di cron limitati a cinque minuti. Ogni passaggio visita al massimo 500 stream, salva l'ultimo NID completamente indicizzato e riprende da lì; una riga non riuscita viene ritentata nei passaggi successivi, e dopo cinque errori viene registrata nel log come saltata e il giro prosegue. Quando il giro raggiunge il post più recente la riparazione è completa (configurazione dell'app `index_done` = `1`) e il processo non fa più nulla; eliminare quella chiave lo fa ripartire dal cursore salvato. Mantieni funzionanti i processi in background di Nextcloud, perché `Cron\Index` dipende da essi. Il comando manuale `occ social:check:install --index --force` resta una ricostruzione completa per gli amministratori; svuota e ripopola entrambi gli indici e non va pianificato come comando cron.

**Utenti esterni**

```bash
occ social:external list                                        # who, and how many of how many
OC_PASS=... occ social:external add <handle> --email EMAIL --password-from-env
occ social:external promote <handle>                            # make one an ordinary account
```

**Utenti eliminati mentre l'app era disattivata**

```bash
occ social:account:orphans                  # accounts whose Nextcloud user is gone
occ social:account:orphans --delete         # delete the ones Nextcloud deleted
```

Eliminare un utente Nextcloud elimina il suo account Aloha Social, ma solo mentre l'app è attiva. Un account il cui utente è stato eliminato mentre l'app era disattivata resta attivo: si risolve ancora, e nessun `Delete` raggiunge gli altri server. Il processo `Cron\OrphanedAccounts` trova questi account ogni giorno e li elimina un giorno dopo averli visti per la prima volta; `social:account:orphans` li elenca subito. Un account conta come orfano solo quando è stato Nextcloud stesso a eliminare l'utente: nessun backend utenti conosce l'id e Nextcloud non conserva più alcuna impostazione per esso. Mentre un backend utenti come LDAP o SAML è disattivato o irraggiungibile, i suoi utenti hanno ancora le loro impostazioni, quindi i loro account vengono elencati come `unconfirmed` e non vengono mai eliminati automaticamente.

**Le consegne sono in ritardo**

```bash
occ social:queue:process            # drain it now instead of waiting for cron
occ social:queue:retry              # give failing deliveries the full run of retries again
```

**Moderazione**

```bash
occ social:fediverse list                  # the access list; bare, it prints the mode
occ social:fediverse add <instance>        # block it (or allow it, in allow-list mode)
occ social:fediverse remove <instance>
occ social:fediverse import <csv_file>     # add reviewed CSV domains to a block list
occ social:fediverse import <csv_file> --dry-run   # print what it would add, change nothing
occ social:fediverse silence <instance>    # out of the public timelines, still followable
```

`import` legge la prima colonna del CSV, accetta un'intestazione `#domain`/`domain` oppure un file semplice con un dominio per riga, convalida l'intero file prima di cambiare qualsiasi cosa e aggiunge i domini alla lista di blocco `all_but` esistente. Rifiuta la modalità lista di autorizzazione, non scarica né attiva una lista di sua iniziativa e applica a ogni nuova voce il normale comportamento di audit e di eliminazione del dominio in coda.

La stessa importazione si trova nella pagina di amministrazione in **Liste di blocco**, con un selettore di file e un'anteprima: legge il file, dice quanti server bloccherebbe e quanti ne silenzierebbe, e non cambia nulla finché non si preme il pulsante sotto quel numero. La pagina e il comando eseguono lo stesso codice, quindi una lista importata in un modo non può risultare letta diversamente nell'altro.

**Seguire una lista pubblicata.** La stessa sezione offre due fonti, entrambe disattivate finché l'admin non ne attiva una:

| Fonte | Che cos'è |
|--------|------------|
| `mastodon.social` | l'elenco dei server moderati di quel server, tramite `/api/v1/instance/domain_blocks` di Mastodon |
| `thebad.space` | una lista condivisa anziché quella di un singolo server, come esportazione CSV in base a quanti dei suoi server partecipanti sono d'accordo. Il valore predefinito è `/80`: ciò che blocca l'ottanta per cento di loro |

Un server Mastodon risponde a `/api/v1/instance/domain_blocks` solo se i suoi amministratori hanno attivato la pubblicazione, e la maggior parte non l'ha fatto: per questo viene offerto un solo server di questo tipo anziché una serie. Punta una delle due fonti all'endpoint di un altro server per seguire quello; un server che non pubblica la sua lista dà la risposta “quel server non ha consegnato una lista” invece di generare un errore.

Una fonte seguita viene riletta una volta al giorno da `OCA\Social\Cron\BlocklistSync`. **Controlla ora** ne legge una subito; per una fonte disattivata riporta che cosa *farebbe* seguirla, ed è così che si legge una lista prima di adottarla.

Disattivare una fonte fa smettere di rileggerla. Non annulla ciò che ha già applicato: un blocco elimina ciò che questa istanza conservava di quel server, e quello non torna.

**La gravità viene rispettata.** Una riga segnata `suspend` blocca il server; una riga segnata `silence` lo silenzia (fuori dalle timeline pubbliche, globali e degli hashtag, ma ancora seguibile) e una riga segnata `noop` non fa nulla. Leggere la colonna e bloccare tutto eliminerebbe ciò che questa istanza conserva di server che la fonte limita soltanto: delle 276 voci di mastodon.social, 30 sono silenziamenti, e delle 200 di The Bad Space alla soglia dell'80% lo sono 2. Una lista senza colonna della gravità è una lista di blocchi, che è ciò che qui ha sempre significato un semplice file con un dominio per riga.

Ogni voce aggiunta mette in coda un'eliminazione del dominio, che cancella ciò che questa istanza conserva di quel server, quindi l'importazione chiede conferma prima di scrivere: `--no-interaction` salta la domanda, e `--dry-run` stampa i domini e non cambia nulla. Una riga che indica un'etichetta sola (`com`, `localhost`) viene rifiutata, perché una voce copre tutti i propri sottodomini e una riga del genere bloccherebbe un intero dominio di primo livello; lo stesso vale per una riga che indica questa istanza. Non è un controllo sui suffissi pubblici: `co.uk` passa comunque, ed è a questo che serve `--dry-run`. I file oltre 8 MB vengono rifiutati senza essere letti. L'admin può scaricare e rivedere un'[esportazione CSV di The Bad Space](https://tweaking.thebad.space/exports) prima di importarla; la fonte dell'esportazione e la politica di moderazione restano una scelta dell'admin.

**Blocchi IP**

Un blocco IP nega a un indirizzo o a un intervallo tutto ciò che Aloha Social serve. I blocchi si creano tramite l'API di amministrazione (`POST /api/v1/admin/ip_blocks`), che rifiuta un intervallo più ampio di un /16 (IPv4) o di un /32 (IPv6) e uno che contiene il tuo indirizzo così come lo vede il server: dietro un reverse proxy di cui Nextcloud non si fida (`trusted_proxies`), quell'indirizzo è quello del proxy, e bloccarlo chiuderebbe fuori tutti. Gli amministratori di Nextcloud raggiungono l'API di amministrazione e la pagina delle impostazioni anche da un indirizzo bloccato, quindi possono sempre togliere un blocco. Dove questo non basta, per esempio da un token o da uno script, usa la console:

```bash
occ social:ip-blocks:list                     # every block, with its id
occ social:ip-blocks:remove <id-or-range>     # lift one; the range completes in the shell
```

**Manutenzione**

```bash
occ social:stream:prune             # apply retention, purge finished queue rows and old notifications
occ social:media:purge              # apply the media cache limits now (see --help for one-off limits)
occ social:cache:refresh            # re-fetch cached remote accounts and waiting remote media
occ social:domain:purge <instance>  # remove what a now-blocked instance sent
```

**Ricominciare da capo**

```bash
occ social:reset                    # empties every Social table; asks twice
occ social:reset --uninstall        # removes everything the app stored and disables it
```

---

## Gestire un'istanza grande {#running-a-large-instance}

Tutto quello che segue è facoltativo, e a un'istanza piccola non serve nulla di tutto ciò. Sono le tre cose che smettono di funzionare per prime quando un'istanza cresce, e cosa fare per ognuna.

**Installa `notify_push`.** Senza di esso, ogni scheda aperta chiede al server la timeline home e il numero di non letti **ogni trenta secondi**; con esso è il server ad avvisare il client, e il polling scende a una volta ogni cinque minuti: il volume di richieste si riduce di dieci volte, al prezzo di installare un'app. Ora le richieste di polling rispondono anche `304` quando non è cambiato nulla, quindi anche senza di esso la maggior parte costa una consultazione dell'indice e una risposta vuota anziché una pagina generata, e una scheda che nessuno sta guardando non fa polling affatto: si aggiorna una volta quando ci si torna, e finché il server continua a non rispondere rallenta fino a un tentativo ogni cinque minuti.

**Avvia dei worker di consegna.** `Cron\Queue` consegna a venti server alla volta e prende un lotto dopo l'altro per i suoi 240 secondi: con server che rispondono entro un secondo sono fino a 6.000 consegne per esecuzione, circa 30.000 all'ora, e quando ogni lotto incappa nel timeout di 30 secondi di un server morto, ancora circa 160 per esecuzione. Un server che non risponde viene lasciato in pace (prima per un minuto, poi per il doppio, fino a un'ora), e questo viene registrato nel database (`social_host_breaker`), quindi regge senza memcache e da un'esecuzione all'altra: un server morto costa un timeout per attesa, non uno per riga. Un'istanza i cui account sono seguiti su decine di migliaia di server supera comunque questa capacità con un post popolare, e `occ social:worker` è la stessa consegna in un ciclo che non si ferma; **se ne possono eseguire diversi contemporaneamente**, vedi [OCC-Commands.md](OCC-Commands.md) per un'unità systemd. Ognuno consegna negli stessi lotti di venti server, quindi è il numero dei processi, non la loro ampiezza, ad aggiungere capacità. Invia anche, entro pochi secondi, le notifiche push delle app Mastodon, che altrimenti aspettano la successiva esecuzione del cron.

**Controlla che cron arrivi davvero alla fine.** I passi hanno un budget di 300 secondi per passaggio e riprendono da dove si sono fermati, quindi un passaggio che esaurisce il tempo è normale. Un passaggio che non raggiunge *mai* i passi successivi non lo è: è in `social:check` e nel log di Nextcloud che lo si vede.

**Gli account remoti in cache** vengono aggiornati da `Cron\Cache` per un massimo di 90 secondi a passaggio, e i loro dettagli (conteggi, post fissati, link verificati) per altri 90 al massimo, un lotto da cinquanta dopo l'altro, partendo da quelli che aspettano da più tempo. Un aggiornamento è un solo recupero, quindi, tra un terzo di secondo e un secondo ciascuno, fanno da 90 a 300 account a passaggio, da 11.000 a 36.000 al giorno: abbastanza perché il ciclo di aggiornamento di dieci giorni regga con circa 110.000–360.000 account in cache, mentre un solo lotto da cinquanta a passaggio reggeva fino a circa 60.000. Un aggiornamento dei dettagli richiede tre o più recuperi, quindi ne copre meno, da 30 a 90 a passaggio. Oltre queste dimensioni il ciclo si allunga e i più vecchi vengono comunque aggiornati per primi; una chiave cambiata nel frattempo viene recuperata di nuovo la prima volta che una firma non si verifica.

**I media remoti** vengono scaricati in background quando non si possono scaricare subito. Un post che arriva nell'inbox ha i suoi allegati scaricati prima di essere salvato, tutti entro dieci secondi. I file che a quel punto non sono ancora arrivati, e quelli di un post recuperato dal suo server o portato da una sincronizzazione di una timeline remota, vengono messi in coda e scaricati dallo svuotamento della coda (`Cron\Queue` o `occ social:worker`), otto alla volta, al massimo quattro dallo stesso server, con un massimo di 120 secondi per ondata. `Cron\Cache` passa in rassegna ciò che sta ancora aspettando, dal più recente, per un massimo di 90 secondi a passaggio. Un server fermato dal circuit breaker dei recuperi non viene interpellato, e uno i cui download sono falliti non viene interpellato di nuovo nella stessa esecuzione. Avvia `social:worker` se le immagini degli account molto attivi arrivano in ritardo: senza di esso la coda viene svuotata ogni dodici minuti.

**Pianifica la finestra di aggiornamento su un'istanza grande.** `occ upgrade` tiene il server in modalità manutenzione mentre girano le migrazioni dell'app; `occ app:update social` le esegue subito senza di essa, quindi prima attiva tu la modalità manutenzione (vedi [Aggiornare](Upgrading.md#during-the-upgrade)). Aggiornando dalla 0.24.1, ciò che richiede quel tempo è:

- **Modifiche allo schema di `social_stream`**, la tabella più grande: `Version1000Date20221118000002` (lo schema compattato, che aggiunge ciò che mancava alla 0.24), `Version1000Date20261004000001`, `…20261008000400`, `…20261008000501`, `…20261008000503`, `…20261009004200`, `…20261012500100` e `…20261016100400`. Su SQLite ognuna copia l'intera tabella, da 15 a 40 secondi per milione di post ciascuna; PostgreSQL e MySQL/MariaDB aggiungono una colonna senza riscrivere la tabella e costruiscono un indice con un solo passaggio su di essa.
- **Tre passaggi sulle righe che restano nell'aggiornamento**, perché l'app non può funzionare senza: `Version1000Date20260920000002` (il server di ogni account in cache) e `…20260925000002` (il suo handle in minuscolo, che ogni ricerca di un account per handle legge), in proporzione agli account in cache, e `…20261110000001` (la chiave con cui `/media` trova una copia salvata, e che dice alla cache dei media che cosa è già stato scaricato), in proporzione ai documenti multimediali. `…20261012500100` legge anche i post con video, tramite un indice.
- **Due passi di riparazione una tantum** su un'istanza che non li ha mai eseguiti (una installata da zero con una release 0.2x): `BackfillStreamPostFields` e `BackfillRemoteVisibility` leggono ciascuno ogni post una volta.
- **Un costo fisso per passo**: Nextcloud legge lo schema del database per ognuno dei 78 passi dalla 0.24.1, una frazione di secondo ciascuno: in tutto circa 15 secondi su PostgreSQL e 30 su MariaDB, qualunque sia la quantità di dati.

Gli altri passaggi sulle righe vengono eseguiti dopo l'aggiornamento, come processi in background (`Cron\Backfill*`): quali post sono notizie, l'unica grafia di ogni hashtag, i contatori, i conteggi delle citazioni, quando sono stati aggiunti preferiti e segnalibri, e il sondaggio di ogni voto. Ognuno lavora fino a un minuto per esecuzione di cron e si rimette in coda finché non ha finito; uno che viene interrotto a forza riprende un'ora dopo dal punto da cui era partita quell'esecuzione. Finché un processo non raggiunge una riga, l'app la mostra in modo incompleto, non sbagliato: un post più vecchio non è ancora nella timeline News, manca dalla timeline di un tag che ha scritto in modo diverso, mostra zero like, boost e risposte, un preferito o un segnalibro più vecchio finisce in fondo al suo elenco, e chi ha votato in un sondaggio più vecchio non viene avvisato della sua chiusura. Mantieni cron in funzione dopo l'aggiornamento; `occ background-job:worker` li smaltisce più in fretta.

Misurato su un Mac con Apple Silicon e SSD locale, PHP 8.3, SQLite 3.55, PostgreSQL 17 e MariaDB 13.1, aggiornando dalla 0.24.1 alla 1.0. I dati: 100.000 post di 2.000 account (il `social:benchmark` della 0.24.1), tre su cinque con conteggi di like, boost e risposte, tre su cento che ne citano un altro, 150.000 righe di hashtag di cui un terzo non in minuscolo, 30.000 preferiti e segnalibri, 30.000 documenti multimediali, 100.000 like, boost e voti nei sondaggi e 22.000 account in cache; e lo stesso moltiplicato per dieci su SQLite.

| Database | Post | `occ upgrade` | di cui passaggi sulle righe | processi in background dopo |
|---|---|---|---|---|
| SQLite | 100.000 | 26 s (35 s prima che la 1.0 li spostasse) | 2 s (9 s) | 6 s |
| PostgreSQL | 100.000 | 23 s (31 s) | 3 s (13 s) | 16 s |
| MariaDB | 100.000 | 44 s (49 s) | 4 s (16 s) | 13 s |
| SQLite | 1.000.000 | 5,6 min (6,5 min) | 47 s (144 s) | 110 s |

I tempi variano di circa un decimo da un'esecuzione all'altra. Il tempo cresce all'incirca in proporzione ai post, agli account in cache e ai documenti multimediali, quindi su SQLite aspettati circa sei minuti di modalità manutenzione per milione di post, in gran parte dovuti alle modifiche allo schema; su PostgreSQL e MySQL/MariaDB le modifiche allo schema costano molto meno. Misuralo prima su una copia del database.

**Da una release precedente alla 0.23** (0.10.0 e precedenti) l'aggiornamento rimuove anche un follow registrato due volte (una in sospeso e una accettata, cosa che quelle release permettevano), conservando quella accettata, e dà a `social_stream_dest` e `social_stream_tag` una chiave primaria, il che su MySQL/MariaDB ricostruisce entrambe le tabelle. Quelle release funzionano su Nextcloud fino alla 34, ed è su questo percorso che l'aggiornamento è testato: aggiorna prima l'app su Nextcloud 34, poi Nextcloud.

Esistono impostazioni pensate per le dimensioni, elencate sopra: `search_window_days` limita ciò che una ricerca nei contenuti scorre quando non può usare il suo indice delle parole, `retention_days` limita i post remoti conservati, e `media_cache_days` e `media_cache_mb` limitano quanto costano i media remoti in cache. Queste impostazioni barattano la completezza con un costo limitato, e il valore predefinito di ciascuna è quello che vuole un'istanza di medie dimensioni.

`occ social:debug:benchmark` crea una quantità realistica di contenuti e misura i tempi delle query delle timeline su di essi, ed è l'unico modo onesto per scoprire quanto costa tutto questo sull'hardware che hai davanti.

## Backup e ripristino {#backup-and-restore}

Aloha Social tiene il suo stato in tre posti, e un backup ha bisogno di tutti e tre, presi insieme:

- **Il database**: ogni post, follow, account, lista, notifica e consegna in coda, nelle tabelle `social_*` (con il prefisso delle tabelle di Nextcloud). Fai il backup dell'intero database di Nextcloud, come descrive la documentazione di Nextcloud; un dump delle sole tabelle dell'app non è un backup coerente, perché gli account sono utenti Nextcloud.
- **`config.php`, e al suo interno `secret`.** La chiave di firma ActivityPub di ogni account, e ogni chiave Bluesky (vedi [Chiavi e backup](#bluesky)), sono salvate sigillate con quel segreto. Un database ripristinato accanto a un segreto diverso ha account che non possono più firmare nulla: gli altri server rifiutano allora tutto ciò che inviano.
- **La directory dei dati**: i file dell'app sono in `appdata_<instanceid>/social/`, cioè le immagini e i video pubblicati qui, le emoji personalizzate, le GIF dell'istanza e le emoji animate che ha scaricato, le importazioni in corso e le copie in cache dei media di altri server.

Ripristina tutti e tre dallo stesso momento, con l'app alla versione che aveva quando è stato fatto il backup, poi esegui `occ social:check:install`. Si limita a leggere: esegue i controlli di configurazione e conta i follow e i post il cui account non è nella cache degli account. Dopo un ripristino completo quel numero è piccolo. Un numero grande significa che le tabelle `social_*` non sono state ripristinate tutte dallo stesso momento. Ripristina di nuovo l'intero database invece di eseguire `--repair`, che eliminerebbe i follow e i post di ogni account che non trova.

**Che cosa non si può recuperare senza il segreto.** Le chiavi ActivityPub non si possono più aprire: gli account conservano i loro post e i loro follower, ma gli altri server accettano solo ciò che è firmato con la chiave che già conoscono, quindi gli account non possono più federare, e niente in questa app può crearne una sostitutiva di cui gli altri server si fiderebbero. Le chiavi Bluesky si possono risigillare con un nuovo segreto solo finché quello vecchio è noto (`occ social:atproto:keys:reseal`). Conserva una copia di `secret` insieme ai backup del database, e al sicuro quanto loro.

**A che cosa rinuncia un backup più piccolo.** Le copie in cache dei media di altri server sono la parte più grande della directory dei dati e quella di minor valore: gli originali si trovano sui server che li hanno pubblicati. Escluderle mantiene piccolo un backup, al prezzo di ritrovarsi senza quelle immagini qui dopo un ripristino. I file pubblicati qui non esistono da nessun'altra parte.

## Cosa tenere d'occhio {#what-to-watch}

- **Amministrazione → Panoramica.** I controlli di configurazione descritti sopra sono lì proprio perché anche un admin che non apre mai Aloha Social ne venga a sapere.
- **La coda di consegna.** Un numero crescente di consegne fallite verso un solo host è un problema di quell'istanza; un numero crescente verso tutti è un problema di questa.
- **`social.log` / il log di Nextcloud.** Errori di verifica della firma sulle richieste in arrivo, e avvisi `could not federate` su quelle in uscita.
- **Disco.** Gli allegati remoti in cache sono la cosa più grande che questa app salva. `media_cache_days` e `media_cache_mb` sono ciò che li limita (30 giorni e 5 GiB per impostazione predefinita); impostarli entrambi a `0` significa conservare ogni immagine davanti a cui qualcuno qui sia mai passato scorrendo.
- **Il log di audit**, se `admin_audit` è attivo: ogni decisione di moderazione, con il moderatore che l'ha presa.
