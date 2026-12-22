---
title: Colaborar
description: "Ayuda a construir Aloha Social: informa de errores, propón ideas, traduce, diseña, escribe código o mejora la documentación. Todo ocurre de forma abierta en GitHub."
layout: contribute
ways:
  - icon: bug
    tint: coral
    title: Informar de un error
    body: ¿Has visto algo raro? Cuéntanos qué hiciste, qué esperabas y qué pasó en su lugar. La plantilla de incidencias te guía paso a paso.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Abrir una incidencia
  - icon: lightbulb
    tint: sun
    title: Proponer una idea
    body: ¿Echas algo en falta? Cuéntanos qué te gustaría y por qué. Si es un cambio grande, abre primero una incidencia para que podamos hablarlo antes de que nadie escriba código.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Compartir una idea
  - icon: languages
    tint: sea
    title: Traducir
    body: Las traducciones se hacen en Transifex, donde ya trabajan muchas personas voluntarias. Elige tu idioma y empieza con unos pocos textos.
    href: https://app.transifex.com/nextcloud/
    label: Únete en Transifex
  - icon: code2
    tint: coral
    title: Escribir código
    body: El servidor y la app web, la app para Android y la app para Apple aceptan pull requests. Las incidencias con la etiqueta “good first issue” son un buen punto de partida.
    href: https://github.com/AlohaSocial/social/labels/good%20first%20issue
    label: Buscar una primera incidencia
  - icon: palette
    tint: sun
    title: Diseñar
    body: Dibuja una pantalla más tranquila, pule un icono o prueba un recorrido y cuéntanos dónde te resultó torpe. Las cuestiones de diseño llevan la etiqueta “design”.
    href: https://github.com/AlohaSocial/social/labels/design
    label: Ver incidencias de diseño
  - icon: book-open
    tint: sea
    title: Mejorar la documentación
    body: Las guías están en el repositorio, junto al código. Una frase más clara o una errata corregida es una pull request como cualquier otra.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Ver la documentación
steps:
  - title: Busca algo que hacer
    body: Elige una incidencia con la etiqueta “good first issue” o “help wanted”, o abre una con tu propia idea. Saluda en la incidencia para que nadie haga el mismo trabajo dos veces.
  - title: Haz un fork y una rama
    body: Haz un fork del repositorio en GitHub, clona tu fork y crea una rama para tu cambio.
  - title: Hazlo, con una prueba
    body: Una corrección viene con una prueba que falla sin ella. Si añades un comando, un ajuste o una ruta, actualiza la documentación en la misma pull request.
  - title: Firma y haz el commit
    body: "Firma cada commit con `git commit -s`. Esa línea certifica que puedes aportar el cambio. Los mensajes de commit indican un ámbito: `fix(timeline): …`."
  - title: Abre una pull request
    body: Un solo tema por pull request. Se ejecutan las comprobaciones automáticas, alguien del equipo la revisa y entre todos la preparan para fusionarla.
repos:
  - name: Servidor y app web
    repo: AlohaSocial/social
    body: La app en sí, con el cliente web que la acompaña. La federación, la API para clientes, la moderación y todo lo que ves en el navegador.
    chips: [PHP, Vue, JavaScript, AGPL-3.0]
    check: composer run test:unit
    guide: https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md
  - name: Aloha for Android
    repo: AlohaSocial/Android
    body: Una app nativa para teléfonos, tabletas y plegables que sigue funcionando sin conexión. Usa Material Design.
    chips: [Kotlin, Jetpack Compose, MIT]
    check: ./gradlew alohaUnitTests
    guide: https://github.com/AlohaSocial/Android/blob/main/CONTRIBUTING.md
  - name: Aloha for Apple platforms
    repo: AlohaSocial/Apple
    body: Una sola app para iPhone, iPad, Mac, Vision Pro, Apple Watch y Apple TV, sin código de terceros.
    chips: [Swift 6, SwiftUI, MIT]
    check: swift test
    guide: https://github.com/AlohaSocial/Apple/blob/main/CONTRIBUTING.md
rules:
  - title: Firma cada commit
    body: "`git commit -s` añade la línea del Developer Certificate of Origin. Solo tú puedes añadirla."
  - title: Un solo tema por pull request
    body: Los cambios pequeños y concretos se revisan más rápido y se fusionan antes.
  - title: Las pruebas van con el cambio
    body: Las comprobaciones que ejecutas en tu equipo son las mismas que ejecuta la CI, así que nada te sorprende después.
  - title: ¿Has usado una herramienta de IA? Dilo.
    body: "Añade una línea `Assisted-by:` al commit y menciónalo en la pull request. Una persona sigue siendo responsable de cada línea."
  - title: Sé amable y paciente
    body: Al otro lado de cada revisión hay una persona. Los repositorios de las apps tienen un código de conducta, y se aplica en todo el proyecto.
---
