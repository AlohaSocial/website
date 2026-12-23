---
title: Apps y descargas
description: "Consigue Aloha Social: ten tu propio servidor o únete a uno con cuentas gratuitas, y luego descarga las apps para dispositivos Apple, Android, Windows, Linux y el terminal."
layout: clients
# The old Get started page now leads here.
aliases: [get-started]
hero:
  title: Aloha Social en dos pasos.
  lede: Primero necesitas una cuenta en un servidor, ya sea el tuyo o uno que gestione otra persona. Después eliges las apps para tus dispositivos.
account:
  eyebrow: Paso 1
  title: Consigue tu cuenta.
  lede: Aloha Social vive en servidores. Ten uno para ti, tu familia o tu organización, o únete a uno que gestione otra persona.
  paths:
    - label: Tu propio servidor
      icon: server
      title: Ten tu propio servidor de Aloha Social
      summary: Aloha Social es una app para Nextcloud. Si tienes un servidor Nextcloud, estás a dos clics de tu propia red social. Necesita Nextcloud 34 a 36 con PHP 8.3 a 8.5.
      steps:
        - "Consigue Nextcloud: [instálalo por tu cuenta](https://nextcloud.com/install/) en tu propio ordenador o servidor, o deja que un [proveedor de Nextcloud](https://nextcloud.com/providers/) lo gestione por ti."
        - "Abre **Aplicaciones** en Nextcloud, busca **Aloha Social** y haz clic en **Descargar y activar**. También está en la [Nextcloud App Store](https://apps.nextcloud.com/apps/social)."
        - Haz las comprobaciones de la guía de administración y después invita a tu gente. Cada persona entra con la cuenta que ya tiene y recibe una dirección como @tunombre@tu.cloud.
      links:
        - { label: Leer la guía de administración, href: /es/docs/admin/ }
        - { label: Conseguir Nextcloud, href: "https://nextcloud.com/install/" }
    - label: El servidor de otra persona
      icon: users
      title: Únete a un servidor con cuentas gratuitas
      summary: Muchos servidores de Aloha Social dan la bienvenida a gente nueva y ofrecen cuentas gratuitas. No tienes que gestionar nada tú.
      steps:
        - "Encuentra un servidor amable en el [Aloha Directory](https://directory.aloha.social/), o pregunta a tus amigos, a tu familia o a tu organización si tienen uno."
        - Lee las reglas del servidor y crea tu cuenta.
        - Descarga las apps de abajo e inicia sesión. Tu cuenta funciona en todos tus dispositivos.
      links:
        - { label: Buscar un servidor, href: "https://directory.aloha.social/" }
        - { label: Leer la guía de uso, href: /es/docs/user/ }
# "Find your way" quiz above the two paths. The order of the questions and answers
# and the decision rules live in layouts/clients.html; this block is only the copy.
quiz:
  title: Encuentra tu camino
  intro: ¿No sabes qué camino es el tuyo? Tres preguntas rápidas.
  questions:
    who:
      text: ¿Para quién es?
      answers: { me: Solo para mí, people: Para mi familia y amigos, org: Para mi organización o comunidad }
    nextcloud:
      text: ¿Ya usas Nextcloud?
      answers: { have: "Sí", none: "No", unsure: No sé qué es eso }
    self:
      text: ¿Te gustaría gestionar tu propio servidor?
      answers: { diy: "Sí, me gusta", simple: "No, prefiero lo sencillo" }
  result_eyebrow: Tu camino
  restart: Empezar de nuevo
  results:
    switch:
      title: Activa Aloha Social
      text: Ya casi estás. Añade Aloha Social a tu Nextcloud desde la App Store y en unos minutos tendrás tu propia red social.
      links:
        - { label: Nextcloud App Store, href: "https://apps.nextcloud.com/apps/social" }
        - { label: Leer la guía de administración, href: /es/docs/admin/ }
    install:
      title: Instala Nextcloud por tu cuenta
      text: ¿Te gusta trastear? Genial. Instala Nextcloud en tu propio ordenador o servidor y luego añade Aloha Social desde la App Store.
      links:
        - { label: Conseguir Nextcloud, href: "https://nextcloud.com/install/" }
        - { label: "Luego, añade Aloha Social", href: "https://apps.nextcloud.com/apps/social" }
    provider:
      title: Deja que lo gestione un proveedor
      text: Un proveedor de Nextcloud se ocupa del servidor y de las actualizaciones para que no tengas que hacerlo tú. Luego añade Aloha Social desde la App Store.
      links:
        - { label: Buscar un proveedor, href: "https://nextcloud.com/providers/" }
        - { label: "Luego, añade Aloha Social", href: "https://apps.nextcloud.com/apps/social" }
    join:
      title: Únete a un servidor amable
      text: No tienes que gestionar ni instalar nada. Elige un servidor amable en el Aloha Directory, crea tu cuenta y descarga las apps de abajo.
      links:
        - { label: Buscar un servidor, href: "https://directory.aloha.social/" }
        - { label: Ver las apps, href: "#downloads" }
apps_note: ¿Aún no tienes la app? Tu navegador también sirve ♡
apps:
  eyebrow: Paso 2
  title: Descarga las apps.
  lede: Elige las que necesites. En todas entras con la misma cuenta.
  soon: Muy pronto
  footnote: "No necesitas una app para empezar. La app web viene con cada servidor y funciona en cualquier navegador moderno, también en el móvil. Las apps de Mastodon y Pixelfed también pueden iniciar sesión."
  platforms:
    - name: Web
      group: web
      system: Cualquier navegador moderno
      icon: globe2
      note: Viene con cada servidor de Aloha Social. Solo tienes que abrir la dirección de tu servidor e iniciar sesión.
      badge: Sin descargas
    - name: Android
      group: android
      system: Teléfonos, tabletas y plegables
      icon: smartphone
      note: Una app nativa hecha con Material Design, con widgets y lectura sin conexión.
      stores: [{ label: Google Play, key: android_play }, { label: F-Droid, key: android_fdroid }]
    - name: Linux
      group: desktop
      system: Escritorios Linux
      icon: terminal
      note: La misma app de escritorio, con el aspecto de tu sistema.
      stores: [{ label: Descargar, key: desktop_linux }]
    - name: iPhone
      group: apple
      system: iOS
      icon: smartphone
      note: La app completa, con widgets, opciones para compartir y notificaciones.
      stores: [{ label: App Store, key: apple }]
    - name: iPad
      group: apple
      system: iPadOS
      icon: tablet
      note: La misma app, pensada para la pantalla grande.
      stores: [{ label: App Store, key: apple }]
    - name: Mac
      group: apple
      system: macOS
      icon: laptop
      note: Una app nativa para Mac con ventanas, menús y atajos de teclado de verdad.
      stores: [{ label: Mac App Store, key: apple_mac }]
    - name: Apple Watch
      group: apple
      system: watchOS
      icon: watch
      note: Cronología, notificaciones y respuestas rápidas en tu muñeca. Viene con la app para iPhone.
      stores: [{ label: App Store, key: apple }]
    - name: Apple TV
      group: apple
      system: tvOS
      icon: tv
      note: Vídeos y Shorts en la pantalla grande.
      stores: [{ label: App Store, key: apple }]
    - name: Windows
      group: desktop
      system: Windows 11
      icon: monitor
      note: La app de escritorio, con un icono en la bandeja del sistema.
      stores: [{ label: Descargar, key: desktop_windows }]
    - name: Apple Vision Pro
      group: apple
      system: visionOS
      icon: glasses
      note: Tu cronología, tus fotos y tus vídeos, flotando en tu habitación.
      stores: [{ label: App Store, key: apple }]
    - name: Terminal
      group: terminal
      system: macOS, Linux y Windows
      icon: terminal
      note: "aloha lee, publica y modera desde la línea de comandos, o a pantalla completa en tu terminal. También funciona por SSH."
      stores: [{ label: Descargar, key: cli }]
      more: { label: Conoce aloha, href: /es/cli/ }
compare_columns: [App web, Android, Apple, Escritorio, Terminal]
compare:
  - row: Funciona en
    values:
      - Cualquier navegador moderno en un teléfono, una tableta o un ordenador
      - Teléfonos, tabletas y plegables Android
      - iPhone, iPad, Mac, Vision Pro, Apple Watch y Apple TV
      - Mac, Windows y Linux
      - Cualquier terminal en Mac, Windows y Linux, también por SSH
  - row: Se conecta a
    values:
      - Tu propio servidor
      - Aloha Social en primer lugar; también servidores compatibles con Mastodon
      - Aloha Social en primer lugar; también servidores compatibles con Mastodon
      - Aloha Social en primer lugar; también servidores compatibles con Mastodon
      - Aloha Social en primer lugar; también servidores compatibles con Mastodon
  - row: Licencia
    values: ["AGPL-3.0-or-later, con el servidor", MIT, MIT, GPL-3.0-or-later, MIT]
---
