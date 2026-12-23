---
title: Aloha Social
layout: home
# "How it works": what the organisation running a server decides.
inside:
  - term: Qui peut s'inscrire
    note: L'inscription peut être ouverte, soumise à validation ou réservée aux invitations. Les membres, la clientèle ou le public peuvent recevoir un compte uniquement social.
  - term: Modération
    note: Avertir, marquer comme sensible, limiter, retirer ou suspendre. Chaque action indique qui l'a prise et est conservée dans un journal d'audit.
  - term: Où vivent les données
    note: Les publications, les médias et les statistiques restent sur le serveur de l'organisation, selon ses propres règles de sauvegarde et de conservation.
  - term: Libre de partir
    note: Chacun peut exporter toutes ses publications et tous ses médias, ou déplacer son compte vers un autre serveur en emmenant ses abonnés.
# Compatible services and networks that work with Aloha Social
compatibleServices:
  - name: ActivityPub
    description: Identités du Fédivers et contenus fédérés
  - name: Mastodon
    description: Suivre, répondre et utiliser les applications Mastodon
  - name: Pixelfed
    description: Photos et stories
  - name: PeerTube
    description: Chaînes vidéo dans les deux sens
  - name: GoToSocial
    description: Interopérabilité via ActivityPub
  - name: Akkoma
    description: Interopérabilité via ActivityPub
  - name: Bluesky
    description: En option, si l'administration le met en place
  - name: Eurosky
    description: En option, si l'administration le met en place
# Why-Aloha-Social highlights, linked to their reasons on /fr/why.
highlights:
  - href: /fr/why/#big-picture
    preview: /img/readme/profile.jpg
    icon: key-round
    title: Une seule connexion, rien de nouveau à apprendre
    body: Chaque personne sur votre serveur reçoit une adresse sociale comme @vous@votre.cloud et se connecte avec l'identifiant qu'elle a déjà, authentification unique (SSO) et double authentification comprises.
  - href: /fr/why/#calm-social-media
    preview: /img/readme/notifications.jpg
    icon: bell
    title: Rien qui réclame votre attention
    body: Les compteurs de « J'aime » et d'abonnés sont masqués, des inconnus ne peuvent pas faire vibrer votre téléphone, et le fil « Pour vous » vous dit pourquoi chaque publication s'y trouve.
  - href: /fr/why/#hosting
    preview: /img/readme/composer.jpg
    icon: lock
    title: Privé par défaut
    body: Pas de publicité, pas de code de pistage, et aucun service de cartes ou de GIF ne peut observer ce que vous faites. Les données de localisation de vos photos sont supprimées avant que quiconque d'autre ne les voie.
  - href: /fr/why/#big-picture
    preview: /img/readme/admin.jpg
    icon: users
    title: Adapté aux organisations
    body: Plusieurs personnes peuvent publier depuis un même compte d'équipe, des personnes extérieures peuvent recevoir un compte uniquement social, et chaque étape de modération est consignée dans un journal d'audit.
# Where each kind of visitor should go.
pathways:
  - icon: users
    title: Je veux l'utiliser
    body: Trouvez un serveur accueillant dans l'Aloha Directory, ou rejoignez-en un par votre organisation ou votre communauté.
    href: /fr/clients/
    label: Commencer
  - icon: server
    title: J'administre un serveur
    body: Installez l'application, connectez-la au Fédivers et modérez-la au quotidien.
    href: /fr/docs/admin/
    label: Pour les admins
  - icon: code2
    title: Je développe avec
    body: L'API client, le protocole de fédération, l'exploitation et l'architecture sont tous documentés sur GitHub.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Pour les développeurs
  - icon: shield-check
    title: Je veux les détails
    body: Comment une publication voyage, ce que le serveur signe et ce qu'il conserve.
    href: https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md
    label: Comment ça marche
hello: Aloha!
postcard:
  title: Un compte, de nombreuses îles.
  lede: Votre serveur, c'est chez vous. Les publications voguent vers vos amis sur d'autres réseaux, et leurs réponses reviennent à bon port.
  note: chaque bateau transporte une publication ♡
  center: Votre serveur Aloha Social
  label: "Une carte postale : votre serveur Aloha Social au centre, relié à Mastodon, Akkoma, Bluesky, Eurosky, PeerTube, Pixelfed et GoToSocial, avec des bateaux qui transportent des publications entre eux."
counts_demo:
  eyebrow: Essayez
  title: Basculez l'interrupteur.
  lede: Sur la plupart des réseaux, chaque publication s'accompagne d'un tableau des scores. Essayez la même publication avec et sans.
  note: allez, essayez !
  switch: Afficher les « J'aime »
  post_label: Un exemple de publication
  # Jonas Weber from the demo cast (free Unsplash photo by Danielle MacInnes).
  avatar: /img/demo/jonas.jpg
  name: Jonas Weber
  handle: "@jonas@votre.cloud"
  text: Baignade au coucher du soleil avec les enfants aujourd'hui. L'eau était parfaite.
  thought_on: "Hum. C'est assez de « J'aime », ça ? Je devrais publier encore ?"
  thought_off: "Ouf. Juste un coucher de soleil, et les gens qui l'ont apprécié."
---
