---
title: Aloha Social para el terminal
description: "aloha es el cliente de línea de comandos de Aloha Social: lee, publica, responde y modera desde tu terminal, automatízalo con JSON o usa el cliente a pantalla completa."
layout: cli
eyebrow: Línea de comandos
hero_title: Aloha Social en tu terminal.
lede: "aloha lee, publica, responde y modera desde la línea de comandos. Úsalo en scripts como cualquier otra herramienta, o abre el cliente a pantalla completa y no apartes las manos del teclado."
sticker: Funciona por SSH
install_label: Consigue aloha
source_label: Código fuente en GitHub
hero_alt: "El cliente a pantalla completa de aloha: una barra lateral con My Feed, For you, Local, Global, Photos, Videos, Activities y Direct messages (la interfaz aparece aquí en inglés), y un feed de publicaciones con sus descripciones de imagen"
hero_caption: "aloha tui, el cliente a pantalla completa. Nunca necesitas el ratón."

benefits_eyebrow: Por qué te va a gustar
benefits_title: Para quienes viven en un terminal.
benefits:
  - icon: terminal
    tint: coral
    title: Rápido
    body: Un comando muestra tu feed y otro responde a una publicación. No hay pestañas ni páginas que esperar.
  - icon: braces
    tint: sea
    title: Pensado para scripts
    body: "Cada comando puede responder en JSON, y su código de salida le dice a un script qué ha pasado. Publica tus notas de versión desde la CI o pasa tus publicaciones guardadas a `jq`."
  - icon: layout-list
    tint: sun
    title: También a pantalla completa
    body: "`aloha tui` tiene los atajos de teclado de la app web, hilos junto a tu feed, un editor de publicaciones y actualizaciones en directo."
  - icon: key-round
    tint: sea
    title: Inicia sesión desde cualquier sitio
    body: Apruebas un código corto en tu teléfono o tu portátil, así que no necesitas un navegador en la máquina donde estás. Tu sesión se guarda en el llavero de tu sistema.
  - icon: scan-eye
    tint: sun
    title: Fácil de leer
    body: "Las descripciones de las imágenes se muestran siempre, las imágenes aparecen directamente en los terminales que pueden dibujarlas, y `--plain` da a los lectores de pantalla texto limpio, sin colores ni símbolos."
  - icon: gavel
    tint: coral
    title: Para quienes moderan
    body: Las denuncias, las acciones sobre cuentas y los dominios bloqueados se pueden gestionar desde el terminal.

tour_eyebrow: Un recorrido rápido
tour_title: Todo lo que haces en las apps, línea a línea.
tour_lede: "Cada lista numera lo que muestra, así que @1, @2 y @3 señalan lo que acabas de ver: `aloha like @2` da “Me gusta” a la segunda publicación."
tour:
  - title: Lee tu feed
    body: "“Mi feed”, “Para ti”, “Local” y “Global”, una etiqueta, una lista o tus publicaciones guardadas. Las fotos vienen con sus descripciones."
    commands: ["aloha feed -n 3", "aloha feed local", "aloha feed tag photography"]
    src: /img/cli/feed.png
    width: 1200
    height: 560
    alt: "aloha feed muestra tres publicaciones con su autor, la hora, el texto, las descripciones de las fotos y los contadores"
  - title: Sigue una conversación
    body: Una publicación y todas sus respuestas, en forma de árbol. Responde a cualquiera de ellas por su número.
    commands: ["aloha show @4", "aloha reply @4 \"¡Cuenta conmigo!\""]
    src: /img/cli/thread.png
    width: 1200
    height: 680
    alt: "aloha show muestra una publicación y sus respuestas como un árbol con sangrías"
  - title: Publica, da “Me gusta” y guarda
    body: Escribe tu publicación en la misma línea, pásala por una tubería o escríbela en tu editor. Las fotos llevan su descripción, y los borradores y las publicaciones programadas funcionan como en las apps.
    commands: ["aloha post --media sea.jpg --alt \"Un mar violeta en calma\" \"Última luz 🌅\"", "aloha like @1 && aloha save @1"]
    src: /img/cli/post.mp4
    poster: /img/cli/post-poster.jpg
    width: 1200
    height: 640
    alt: "Publicar una foto con su descripción, verla arriba del feed y después darle “Me gusta” y guardarla"
  - title: Mantente al día de tus Actividades
    body: "Menciones, impulsos y nuevos seguidores en una sola lista. Responde a solicitudes de seguimiento y mensajes directos, o deja que `aloha watch` te muestre lo nuevo en cuanto ocurre."
    commands: ["aloha activities --unread", "aloha messages send @ben \"¿Comemos mañana?\"", "aloha watch activities"]
    src: /img/cli/activities.png
    width: 1200
    height: 540
    alt: "aloha activities lista menciones con su texto e impulsos de tus publicaciones"
  - title: Automatízalo
    body: "`--json` te da la respuesta del propio servidor, lista para `jq`. Un token en una variable de entorno es todo lo que necesita un bot."
    commands: ["aloha feed global --json | jq -r '.[].url'", "ALOHA_TOKEN=… aloha post \"Ya está aquí la v2.1\""]
    src: /img/cli/json.png
    width: 1200
    height: 470
    alt: "aloha feed con --json pasado a jq, que muestra cuentas y enlaces"
  - title: El cliente a pantalla completa
    body: "Muévete con j y k, abre un hilo con Intro, da “Me gusta” con l y responde con r. En un terminal ancho, el hilo se abre junto a tu feed."
    commands: ["aloha tui"]
    src: /img/cli/tui-thread.png
    width: 1640
    height: 900
    alt: "El cliente a pantalla completa con la barra lateral, My Feed en el centro y un hilo abierto a la derecha"
  - title: Inicia sesión desde cualquier sitio
    body: aloha muestra un código corto y un código QR. Apruébalo en cualquier dispositivo en el que tengas la sesión iniciada y listo. Funciona incluso en un servidor al que te has conectado por SSH.
    commands: ["aloha login tu.servidor"]
    src: /img/cli/login.png
    width: 1200
    height: 760
    alt: "aloha login muestra un código corto, un enlace y un código QR para aprobar el inicio de sesión"

install:
  eyebrow: Instalar
  title: Consigue aloha.
  lede: Un pequeño programa para macOS, Linux y Windows, en Intel y ARM. La primera versión está en camino; hasta entonces, compílalo con Go e inicia sesión.
  now:
    - go install github.com/alohasocial/cli/cmd/aloha@latest
    - aloha login tu.servidor
  requirements: "Para compilarlo necesitas Go 1.26 o posterior. aloha funciona con cualquier servidor de Aloha Social, y también con otros servidores compatibles con Mastodon, sin los extras de Aloha Social. El [README](https://github.com/AlohaSocial/cli#readme) (en inglés) tiene todos los comandos."
  soon_title: Con la primera versión
  soon:
    - { label: "macOS y Linux (Homebrew)", command: "brew install alohasocial/tap/aloha" }
    - { label: Windows, command: "winget install AlohaSocial.CLI" }
    - { label: "Windows (Scoop)", command: "scoop install aloha" }
    - { label: "Debian, Ubuntu, Fedora", command: "Paquetes .deb y .rpm" }
  soon_note: Muy pronto

cta:
  title: Una cuenta, en todas las apps.
  body: aloha inicia sesión con la misma cuenta que la app web y las apps para tu teléfono, tableta y ordenador.
  primary: Ver todas las apps
---
