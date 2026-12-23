---
layout: markdown-page
sticker: Hola, somos nosotros
tint: sea
title: "Sobre nosotros"
description: "Quién desarrolla Aloha Social, cómo funciona el proyecto, cómo participar y el aviso legal."
---

Aloha Social es una red social de código abierto que funciona en tu propio servidor. La app de servidor se publica bajo la licencia AGPL-3.0-or-later; las apps nativas tienen sus propias licencias. El proyecto se desarrolla de forma abierta en [github.com/AlohaSocial](https://github.com/AlohaSocial).

## El equipo

Aloha Social lo desarrolla un pequeño equipo principal junto con personas de toda la comunidad del Fediverso.

### Equipo principal

- Andy Scherzinger
- Benedikt Schächner
- Frank Karlitschek
- Jan C. Borchardt
- Jos Poortvliet

Todas las personas que han contribuido aparecen en [GitHub](https://github.com/AlohaSocial/social/graphs/contributors).

No hay un núcleo cerrado ni un servicio en la nube privativo detrás. El código del servidor, el cliente web, las traducciones, las pruebas y la documentación están todos en el repositorio.

## Cómo funciona el proyecto

- **Desarrollado en abierto.** Las incidencias, las pull requests y las decisiones de diseño se discuten en GitHub. Los cambios grandes se describen en el directorio `docs/` del repositorio antes de programarlos.
- **Probado.** La CI ejecuta las pruebas unitarias y las comprobaciones de compilación. Otros trabajos aparte comprueban que la app funciona con Nextcloud y se entiende bien con otros servicios.
- **Documentado junto al código.** La documentación de referencia son archivos Markdown en el [directorio docs/](https://github.com/AlohaSocial/social/tree/main/docs) del repositorio, así que cambia a la vez que el código.
- **Dos protocolos, por separado.** ActivityPub conecta con el Fediverso. Si la administración lo activa, el servidor también puede alojar cuentas del AT Protocol que llegan a Bluesky y Eurosky. Los dos protocolos mantienen separadas sus identidades y sus datos.

## Cuánto cuesta

La app de servidor es software libre bajo AGPL-3.0-or-later; las apps para Android y Apple y el cliente de línea de comandos tienen licencia MIT, y la app de escritorio está bajo GPL-3.0-or-later. Cualquiera puede ejecutar, examinar, adaptar el software y contribuir a él según los términos de su licencia. Un proveedor de alojamiento puede cobrar por ponerlo en marcha.

## Participa

La [página Colaborar](/es/contribute/) explica paso a paso todas las formas de ayudar.

- ¿Has encontrado un error o echas en falta una función? [Abre una incidencia](https://github.com/AlohaSocial/social/issues).
- ¿Quieres aportar código o traducciones? Empieza por la [guía para colaboradores](https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md).
- ¿Quieres usarlo en tu organización? La [guía de administración](/es/docs/admin/) explica la instalación en Nextcloud 34 a 36 con PHP 8.3 a 8.5.
- ¿Necesitas el logotipo? Los logotipos y los colores están en [AlohaSocial/Logos](https://github.com/AlohaSocial/Logos).

## Aviso legal (Impressum)

{{% impressum level=3 %}}

Encontrarás más información legal, sobre responsabilidad, derechos de autor y marcas, en la página del [aviso legal](/es/imprint/).
