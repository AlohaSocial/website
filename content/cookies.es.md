---
layout: markdown-page
title: "Política de cookies"
description: "Exactamente qué guarda aloha.social en tu navegador (pequeño spoiler: una preferencia de tema), qué categorías están totalmente desactivadas y cómo retirarlo en cualquier momento."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "Qué guarda aloha.social en tu navegador (solo una preferencia de tema), qué está desactivado y cómo retirarlo en cualquier momento."
---

**Este sitio web no usa cookies.** En aloha.social no hay ningún banner de consentimiento porque no hay nada que consentir. Esta página es la relación completa de lo que se guarda en tu dispositivo, y de lo que no, y de cómo eliminarlo.

*Vigente desde el 13 de diciembre de 2026.*

---

## Qué se guarda en tu dispositivo

| Categoría | Tecnología | Qué hace | Consentimiento |
|---|---|---|---|
| **Estrictamente necesarias** | `localStorage`, clave `theme` | Recuerda si elegiste el modo claro o el oscuro. Se queda en tu dispositivo y nunca se envía a ningún sitio. | No requerido (Art. 5 (3) de la Directiva sobre la privacidad y las comunicaciones electrónicas (ePrivacy): el almacenamiento de información es estrictamente necesario para un servicio solicitado expresamente por el usuario) |
| **Preferencias** | — | Nada aparte del tema. | — |
| **Estadísticas / analítica** | — | Ningún tipo de analítica: ni recuentos, ni mapas de calor, ni pruebas A/B. | — |
| **Publicidad** | — | Ni anuncios, ni cookies publicitarias, ni identificadores entre sitios. | — |
| **Terceros** | — | Ni contenido incrustado de redes sociales, ni vídeos incrustados, ni fuentes externas o redes de distribución de contenidos. Todo se sirve desde este dominio. | — |

En este sitio web no hay ninguna biblioteca de cookies, ningún script de analítica ni ningún píxel de seguimiento.

---

## Por qué no hay banner de consentimiento

Según el Art. 5 (3) de la Directiva ePrivacy, guardar o leer información en el dispositivo de un usuario requiere su consentimiento, **salvo que** el almacenamiento sea estrictamente necesario para un servicio que el usuario haya solicitado expresamente. La preferencia de tema cumple esta condición: solo existe porque hiciste clic en el interruptor, y no hace nada más.

Un banner de consentimiento para un único indicador de tema crearía una interfaz que trata más datos (tu decisión sobre el consentimiento) que aquello que pretende proteger. La versión honesta es esta página: aquí está todo, y aquí se explica cómo eliminarlo.

---

## Cómo retirarlo

En el caso de un almacenamiento estrictamente necesario, retirarlo significa eliminarlo, y puedes hacerlo en cualquier momento, de una de estas tres formas:

1. **En la configuración del sitio del navegador:** abre el icono del candado junto a la barra de direcciones → “Configuración del sitio” → borra los datos / las cookies de `aloha.social`. Tu tema vuelve al predeterminado.
2. **En la consola de desarrollo:**

   ```js
   localStorage.removeItem("theme");
   ```

   y después vuelve a cargar la página.
3. **Todo a la vez:** borra el historial del navegador para `aloha.social`; las cookies, el almacenamiento local y la caché se eliminan juntos.

No hay ninguna cuenta, ningún registro en el servidor ni ningún identificador de cookie, así que la eliminación es completa: no queda nada de nuestro lado, porque de nuestro lado nunca se guardó nada sobre ti.

---

## Cookies en otros servidores de Aloha Social

Esta página describe solo **aloha.social**. Los servidores que ejecutan el software Aloha Social los operan sus propios responsables, que pueden tomar sus propias decisiones; el software del proyecto no incluye ningún código de seguimiento ni de publicidad. Cuando usas uno de esos servidores, se aplican la política de privacidad y las normas de quien lo opera.

Cómo trata los datos el propio sitio web del proyecto se describe en la [política de privacidad](/es/privacy/); tus derechos según el RGPD se reúnen en la [página sobre el RGPD](/es/gdpr/).

---

## Cambios

Si algún día este sitio incorpora una tecnología que requiera consentimiento, esta página la incluirá **antes** de que se ponga en marcha, y se añadirá un mecanismo de consentimiento con una forma de retirarlo. La fecha de entrada en vigor de arriba cambia con cada actualización.
