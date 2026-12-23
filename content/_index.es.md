---
title: Aloha Social
layout: home
# "How it works": what the organisation running a server decides.
inside:
  - term: Quién puede unirse
    note: El registro puede estar abierto, necesitar aprobación o funcionar solo por invitación. Socios, clientes o el público pueden recibir una cuenta solo para la red social.
  - term: Moderación
    note: Advertir, marcar como sensible, silenciar, retirar o suspender. Cada acción indica quién la tomó y queda guardada en un registro de auditoría.
  - term: Dónde están los datos
    note: Las publicaciones, los archivos multimedia y las estadísticas se quedan en el servidor de la propia organización, con sus propias reglas de copia de seguridad y conservación.
  - term: Libre para irte
    note: Cualquiera puede exportar todas sus publicaciones y archivos multimedia, o mudar su cuenta a otro servidor y llevarse a sus seguidores.
# Compatible services and networks that work with Aloha Social
compatibleServices:
  - name: ActivityPub
    description: Identidades del Fediverso y contenido federado
  - name: Mastodon
    description: Seguir, responder y usar apps de Mastodon
  - name: Pixelfed
    description: Fotos e historias
  - name: PeerTube
    description: Canales de vídeo en ambas direcciones
  - name: GoToSocial
    description: Interoperabilidad mediante ActivityPub
  - name: Akkoma
    description: Interoperabilidad mediante ActivityPub
  - name: Bluesky
    description: Opcional, si la administración lo configura
  - name: Eurosky
    description: Opcional, si la administración lo configura
# Why-Aloha-Social highlights, linked to their reasons on /why.
highlights:
  - href: /es/why/#big-picture
    preview: /img/readme/profile.jpg
    icon: key-round
    title: Un solo inicio de sesión, nada nuevo que aprender
    body: Todas las personas de tu servidor reciben una dirección social como @tunombre@tu.cloud y entran con el usuario que ya tienen, incluido el inicio de sesión único y la verificación en dos pasos.
  - href: /es/why/#calm-social-media
    preview: /img/readme/notifications.jpg
    icon: bell
    title: Nada que pida atención a gritos
    body: El número de “Me gusta” y de seguidores está oculto, los desconocidos no pueden hacer vibrar tu teléfono y el feed “Para ti” te dice por qué aparece cada publicación.
  - href: /es/why/#hosting
    preview: /img/readme/composer.jpg
    icon: lock
    title: Privado desde el principio
    body: No hay anuncios ni código de seguimiento, y ningún servicio de mapas o de GIF puede ver lo que haces. Los datos de ubicación de tus fotos se eliminan antes de que nadie más las vea.
  - href: /es/why/#big-picture
    preview: /img/readme/admin.jpg
    icon: users
    title: Sirve para organizaciones
    body: Varias personas pueden publicar desde una cuenta de equipo, las personas externas pueden recibir una cuenta solo para la red social y cada paso de moderación queda en un registro de auditoría.
# Where each kind of visitor should go.
pathways:
  - icon: users
    title: Quiero usarlo
    body: Encuentra un servidor amable en el Aloha Directory, o únete a través de tu organización o comunidad.
    href: /es/clients/
    label: Empezar
  - icon: server
    title: Tengo un servidor
    body: Instala la app, conéctala al Fediverso y modérala en el día a día.
    href: /es/docs/admin/
    label: Para administradores
  - icon: code2
    title: Quiero desarrollar con él
    body: La API para clientes, el protocolo de federación, la operación y la arquitectura están documentados en GitHub.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Para desarrolladores
  - icon: shield-check
    title: Quiero los detalles
    body: Cómo viaja una publicación, qué firma el servidor y qué guarda.
    href: https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md
    label: Cómo funciona
hello: Aloha!
postcard:
  title: Una cuenta, muchas islas.
  lede: Tu servidor es tu casa. Las publicaciones zarpan hacia amigos de otras redes, y sus respuestas vuelven navegando.
  note: cada barco lleva una publicación ♡
  center: Tu servidor de Aloha Social
  label: "Una postal: tu servidor de Aloha Social en el centro, conectado con Mastodon, Akkoma, Bluesky, Eurosky, PeerTube, Pixelfed y GoToSocial, con barcos que llevan publicaciones de un lado a otro."
counts_demo:
  eyebrow: Pruébalo
  title: Pulsa el interruptor.
  lede: En la mayoría de las redes, cada publicación viene con un marcador. Prueba la misma publicación con él y sin él.
  note: ¡venga, pulsa!
  switch: Ver número de “Me gusta”
  post_label: Una publicación de ejemplo
  # Jonas Weber from the demo cast (free Unsplash photo by Danielle MacInnes).
  avatar: /img/demo/jonas.jpg
  name: Jonas Weber
  handle: "@jonas@tu.cloud"
  text: Hoy, baño al atardecer con los niños. El agua estaba perfecta.
  thought_on: "Mmm. ¿Son suficientes “Me gusta”? ¿Debería publicar otra vez?"
  thought_off: "Uf. Solo un atardecer, y la gente que lo disfrutó."
---
