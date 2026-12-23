---
layout: markdown-page
title: "Cumplimiento del RGPD (GDPR / DSGVO)"
description: "Los derechos, las bases jurídicas y las obligaciones del responsable según el RGPD, en un solo lugar: cómo tratan los datos personales el sitio web y el software de este proyecto conforme al Reglamento (UE) 2016/679."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "Derechos, bases jurídicas y obligaciones según el RGPD en un solo lugar: cómo tratan los datos personales este sitio web y el software del proyecto."
---

El Reglamento General de Protección de Datos (Reglamento (UE) 2016/679, “RGPD” en español, “GDPR” en inglés, “DSGVO” en alemán) regula cómo pueden tratarse los datos personales en la UE. Esta página reúne dónde recae cada obligación: qué hace **este sitio web**, qué hace **el software** y qué tienes que hacer **tú** cuando operas un servidor.

**Este sitio web no difunde publicaciones y no guarda datos de usuarios.** Tu cuenta, tus publicaciones y la conexión con el Fediverso, Bluesky y Eurosky están en el servidor de Aloha Social que elijas, y quien lo opera es responsable de esos datos. Lo poco que trata este sitio web por sí mismo se explica en la [política de privacidad](/es/privacy/).

---

## Quién responde de qué

| Visitas aloha.social | Operas tu propio servidor | Usas el servidor de otra persona |
|---|---|---|
| Frank Karlitschek es el responsable del tratamiento; el tratamiento es mínimo y se describe en la [política de privacidad](/es/privacy/). | **Tú eres el responsable del tratamiento.** El proyecto proporciona el software; nunca ve tus datos. | Quien opera ese servidor es el responsable del tratamiento; se aplican sus condiciones y normas. |
| Consulta a través del [aviso legal](/es/imprint/). | Cumple tus obligaciones con la [guía de administración](/es/docs/admin/). | Pregúntale directamente. |

---

## Bases jurídicas (Art. 6 RGPD)

Se aplican en el servidor de Aloha Social que elijas, no en este sitio web. El software necesita una base jurídica para cada operación de tratamiento. Los casos habituales:

| Tratamiento | Base jurídica | Dónde se produce |
|---|---|---|
| Guardar y entregar publicaciones | Art. 6 (1) (a): consentimiento de la persona que publica, o Art. 6 (1) (f) para contenido público | Tu servidor |
| Entregar publicaciones a otros servidores de la red | Art. 6 (1) (f): la federación solo funciona si una publicación llega a los servidores de las personas a las que va dirigida; las publicaciones públicas salen a la red, las publicaciones solo para seguidores y los mensajes directos, solo a sus destinatarios | El servidor que elijas → otros servidores |
| Inicio de sesión y seguridad de la cuenta | Art. 6 (1) (b): ejecución de un contrato con la persona titular de la cuenta | Tu servidor |
| Registros, copias de seguridad, prevención de abusos | Art. 6 (1) (c) / (f): obligación legal e interés legítimo en un servicio seguro | Tu servidor, su alojamiento |
| Notificaciones que activaste | Art. 6 (1) (a) / (b): según el tipo de notificación | Tu servidor |
| Moderación y recursos | Art. 6 (1) (c) / (f): cuando la ley o los intereses legítimos exigen actuar contra los abusos | Tu servidor, registro de auditoría |
| Registros del servidor de este sitio web | Art. 6 (1) (f): funcionamiento de un sitio web seguro | Alojamiento del sitio web ([política de privacidad](/es/privacy/)) |

**Las categorías especiales (Art. 9)** no se tratan por diseño: no publiques datos de salud, biométricos o similares sobre otras personas.

---

## Tus derechos en la práctica (Arts. 15–22)

El responsable del servidor que guarda tus datos debe responder a estas solicitudes. En Aloha Social, el propio producto ayuda a atenderlas:

| Derecho | Artículo | Cómo se atiende |
|---|---|---|
| Acceso | Art. 15 | Exporta tus datos: la exportación completa desde los ajustes |
| Rectificación | Art. 16 | Edita tú mismo tu perfil y tus publicaciones |
| Supresión | Art. 17 | Borrado de la cuenta que también federa el borrado cuando es técnicamente posible |
| Limitación | Art. 18 | Las cuentas suspendidas quedan congeladas en lugar de tratarse |
| Portabilidad | Art. 20 | Exportación en formato legible por máquina; traslado a otro servidor |
| Oposición | Art. 21 | Para tratamientos basados en el interés legítimo, como la federación |
| Retirada del consentimiento | Art. 7 (3) | Revoca las notificaciones y similares en cualquier momento |
| Reclamación | Art. 77 | Ante tu autoridad de control, sin necesidad de preguntar antes al responsable |

Las solicitudes sobre **este sitio web** se envían a la dirección de correo electrónico del [aviso legal](/es/imprint/).

---

## Privacidad desde el diseño (Art. 25)

El software aplica la minimización de datos en lugar de confiar en promesas escritas en una política:

- **Ningún código publicitario ni de analítica de terceros en la app.** La federación y las integraciones configuradas intercambian datos con servidores remotos; quienes operan servidores deberían documentar esos flujos.
- **Metadatos eliminados.** Los archivos subidos pierden los datos EXIF, GPS y de cámara antes de guardarse; las marcas de tiempo visibles se redondean y los mapas de fotos solo se activan si tú lo eliges.
- **Cuentas mínimas.** Ni número de teléfono, ni subida de la libreta de direcciones, ni campos de cumpleaños o género.
- **Cifrado en reposo.** Las claves privadas y públicas de las cuentas se cifran con el secreto de la instancia; los tokens de entrega se guardan como hash.
- **Interacciones ocultas.** Los recuentos de “Me gusta” e impulsos están ocultos por defecto.
- **Registro de actividades de tratamiento.** Las acciones de moderación se anotan en el registro de auditoría, lo que sirve de apoyo al registro del Art. 30.

La referencia de seguridad: [documento de arquitectura](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security) (en inglés).

---

## Contrato de encargo del tratamiento (Art. 28)

El proyecto **no trata datos personales por cuenta de tu instalación**: tú instalas el software y lo ejecutas en tu propia infraestructura. No existe ninguna relación de encargo del tratamiento entre el proyecto y tú, así que para el software en sí no hace falta ningún contrato de encargo del tratamiento con el proyecto.

El tratamiento por parte de terceros de tu lado (alojamiento, envío de correo, notificaciones push) es asunto tuyo: cada uno de ellos es un encargado del tratamiento o un responsable independiente, y necesita su propio contrato o su propia base jurídica. Consulta en la [guía de administración](/es/docs/admin/) con qué servicios contacta la configuración estándar.

---

## Delegado de protección de datos (Art. 37)

Para este sitio web no se ha designado ningún delegado de protección de datos; las consultas se envían a la dirección de correo electrónico del [aviso legal](/es/imprint/). Si *tu* instalación necesita uno es algo que debes valorar tú: depende de la escala y del tipo de tratamiento que hagas. En cuanto se cumplen las condiciones del Art. 37, designarlo es obligatorio.

---

## Transferencias internacionales (Capítulo V)

- **Este sitio web:** funciona en un servidor de un centro de datos en Alemania (consulta la [política de privacidad](/es/privacy/)); no se transfiere nada fuera de la UE/del EEE.
- **Tu servidor:** la federación es internacional por naturaleza: las publicaciones que haces se entregan a servidores de otros países, cada uno de los cuales es un responsable independiente. La base jurídica de la entrega es tu decisión de publicar para el público que elegiste (Art. 6 (1) (a) / (f)); el servidor que la recibe pasa a ser responsable de su propia copia.

---

## Conservación

- **Este sitio web:** los registros del servidor se borran automáticamente a los 14 días ([política de privacidad](/es/privacy/)).
- **Tu servidor:** guarda solo lo que necesites. El [registro de auditoría](/es/docs/admin/) y los plazos de las copias de seguridad se pueden configurar; todo lo demás forma parte de tu plan de conservación, que debes dejar por escrito en tu registro del Art. 30.

---

## Autoridad de control y contacto

- **Este sitio web:** derecho a reclamar según el Art. 77 ante cualquier autoridad de control; la competente para el responsable en Berlín es la [Berliner Beauftragte für Datenschutz und Informationsfreiheit](https://www.datenschutz-berlin.de/) (la autoridad de protección de datos y libertad de información de Berlín).
- **Tu servidor:** la autoridad del Estado miembro donde tengas tu establecimiento principal; en Alemania, es la autoridad del estado federado (Land) en el que tengas tu sede.

---

## Fuentes oficiales

- [Texto completo del Reglamento (UE) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Directrices y documentos del CEPD](https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en)

*Esta página explica el reglamento y cómo lo apoya el software. No es asesoramiento jurídico para tu instalación concreta.*
