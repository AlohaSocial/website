---
title: Applications et téléchargements
description: "Obtenez Aloha Social : faites tourner votre propre serveur ou rejoignez-en un qui propose des comptes gratuits, puis téléchargez les applications pour appareils Apple, Android, Windows, Linux et pour le terminal."
layout: clients
# The old Get started page now leads here.
aliases: [get-started]
hero:
  title: Aloha Social en deux étapes.
  lede: Il vous faut d'abord un compte sur un serveur, le vôtre ou celui que gère quelqu'un d'autre. Ensuite, vous choisissez les applications pour vos appareils.
account:
  eyebrow: Étape 1
  title: Obtenez votre compte.
  lede: Aloha Social vit sur des serveurs. Faites-en tourner un pour vous, votre famille ou votre organisation, ou rejoignez-en un que gère quelqu'un d'autre.
  paths:
    - label: Votre propre serveur
      icon: server
      title: Faites tourner votre propre serveur Aloha Social
      summary: Aloha Social est une application pour Nextcloud. Si vous avez un serveur Nextcloud, vous êtes à deux clics de votre propre réseau social. Il faut Nextcloud 34 à 36 avec PHP 8.3 à 8.5.
      steps:
        - "Procurez-vous Nextcloud : [installez-le vous-même](https://nextcloud.com/install/) sur votre ordinateur ou votre serveur, ou confiez-le à un [fournisseur Nextcloud](https://nextcloud.com/providers/)."
        - "Ouvrez **Applications** dans Nextcloud, cherchez **Aloha Social** et cliquez sur **Télécharger et activer**. L'application se trouve aussi dans le [Nextcloud App Store](https://apps.nextcloud.com/apps/social)."
        - Effectuez les vérifications du guide d'administration, puis invitez vos proches. Chacun se connecte avec le compte qu'il a déjà et reçoit une adresse comme @vous@votre.cloud.
      links:
        - { label: Lire le guide d'administration, href: /fr/docs/admin/ }
        - { label: Obtenir Nextcloud, href: "https://nextcloud.com/install/" }
    - label: Le serveur de quelqu'un d'autre
      icon: users
      title: Rejoignez un serveur qui propose des comptes gratuits
      summary: De nombreux serveurs Aloha Social accueillent les nouveaux venus et proposent des comptes gratuits. Vous n'avez rien à faire tourner vous-même.
      steps:
        - "Trouvez un serveur accueillant dans l'[Aloha Directory](https://directory.aloha.social/), ou demandez à vos amis, à votre famille ou à votre organisation s'ils en gèrent un."
        - Lisez les règles du serveur, puis créez votre compte.
        - Téléchargez les applications ci-dessous et connectez-vous. Votre compte fonctionne sur tous vos appareils.
      links:
        - { label: Trouver un serveur, href: "https://directory.aloha.social/" }
        - { label: Lire le guide d'utilisation, href: /fr/docs/user/ }
# "Find your way" quiz above the two paths. The order of the questions and answers
# and the decision rules live in layouts/clients.html; this block is only the copy.
quiz:
  title: Trouvez votre voie
  intro: Vous ne savez pas quelle voie est la vôtre ? Trois petites questions.
  questions:
    who:
      text: Pour qui est-ce ?
      answers: { me: Juste pour moi, people: Ma famille et mes amis, org: Mon organisation ou ma communauté }
    nextcloud:
      text: Utilisez-vous déjà Nextcloud ?
      answers: { have: "Oui", none: "Non", unsure: "Je ne sais pas ce que c'est" }
    self:
      text: Aimeriez-vous gérer un serveur vous-même ?
      answers: { diy: "Oui, j'aime ça", simple: "Non, restons simple" }
  result_eyebrow: Votre voie
  restart: Recommencer
  results:
    switch:
      title: Activez Aloha Social
      text: Vous y êtes presque. Ajoutez Aloha Social à votre Nextcloud depuis l'App Store, et votre propre réseau social est prêt en quelques minutes.
      links:
        - { label: Nextcloud App Store, href: "https://apps.nextcloud.com/apps/social" }
        - { label: Lire le guide d'administration, href: /fr/docs/admin/ }
    install:
      title: Installez Nextcloud vous-même
      text: Vous aimez bricoler ? Parfait. Installez Nextcloud sur votre ordinateur ou votre serveur, puis ajoutez Aloha Social depuis l'App Store.
      links:
        - { label: Obtenir Nextcloud, href: "https://nextcloud.com/install/" }
        - { label: Puis ajouter Aloha Social, href: "https://apps.nextcloud.com/apps/social" }
    provider:
      title: Confiez-le à un fournisseur
      text: Un fournisseur Nextcloud s'occupe du serveur et des mises à jour, pour que vous n'ayez pas à le faire. Ajoutez ensuite Aloha Social depuis l'App Store.
      links:
        - { label: Trouver un fournisseur, href: "https://nextcloud.com/providers/" }
        - { label: Puis ajouter Aloha Social, href: "https://apps.nextcloud.com/apps/social" }
    join:
      title: Rejoignez un serveur accueillant
      text: Vous n'avez rien à gérer ni à installer. Choisissez un serveur accueillant dans l'Aloha Directory, créez votre compte et téléchargez les applications ci-dessous.
      links:
        - { label: Trouver un serveur, href: "https://directory.aloha.social/" }
        - { label: Voir les applications, href: "#downloads" }
apps_note: Pas encore d'application ? Votre navigateur fait aussi l'affaire ♡
apps:
  eyebrow: Étape 2
  title: Téléchargez les applications.
  lede: Choisissez celles dont vous avez besoin. Vous vous connectez à toutes avec le même compte.
  soon: Bientôt disponible
  footnote: "Pas besoin d'application pour commencer. L'application web est fournie avec chaque serveur et fonctionne dans tout navigateur moderne, y compris sur téléphone. Les applications Mastodon et Pixelfed peuvent aussi s'y connecter."
  platforms:
    - name: Web
      group: web
      system: Tout navigateur moderne
      icon: globe2
      note: Fournie avec chaque serveur Aloha Social. Ouvrez simplement l'adresse de votre serveur et connectez-vous.
      badge: Aucun téléchargement
    - name: Android
      group: android
      system: Téléphones, tablettes et appareils pliables
      icon: smartphone
      note: Une application native conçue avec Material Design, avec widgets et lecture hors ligne.
      stores: [{ label: Google Play, key: android_play }, { label: F-Droid, key: android_fdroid }]
    - name: Linux
      group: desktop
      system: Ordinateurs sous Linux
      icon: terminal
      note: La même application de bureau, qui suit l'apparence de votre système.
      stores: [{ label: Télécharger, key: desktop_linux }]
    - name: iPhone
      group: apple
      system: iOS
      icon: smartphone
      note: L'application complète, avec widgets, partage et notifications.
      stores: [{ label: App Store, key: apple }]
    - name: iPad
      group: apple
      system: iPadOS
      icon: tablet
      note: La même application, pensée pour un plus grand écran.
      stores: [{ label: App Store, key: apple }]
    - name: Mac
      group: apple
      system: macOS
      icon: laptop
      note: Une application Mac native, avec de vraies fenêtres, des menus et des raccourcis clavier.
      stores: [{ label: Mac App Store, key: apple_mac }]
    - name: Apple Watch
      group: apple
      system: watchOS
      icon: watch
      note: Fil, notifications et réponses rapides à votre poignet. Fournie avec l'application iPhone.
      stores: [{ label: App Store, key: apple }]
    - name: Apple TV
      group: apple
      system: tvOS
      icon: tv
      note: Vidéos et Shorts sur grand écran.
      stores: [{ label: App Store, key: apple }]
    - name: Windows
      group: desktop
      system: Windows 11
      icon: monitor
      note: L'application de bureau, avec une icône dans la zone de notification.
      stores: [{ label: Télécharger, key: desktop_windows }]
    - name: Apple Vision Pro
      group: apple
      system: visionOS
      icon: glasses
      note: Votre fil, vos photos et vos vidéos, en suspension dans votre pièce.
      stores: [{ label: App Store, key: apple }]
    - name: Terminal
      group: terminal
      system: macOS, Linux et Windows
      icon: terminal
      note: "aloha lit, publie et modère en ligne de commande, ou en plein écran dans votre terminal. Fonctionne aussi via SSH."
      stores: [{ label: Télécharger, key: cli }]
      more: { label: Découvrir aloha, href: /fr/cli/ }
compare_columns: [Application web, Android, Apple, Ordinateur, Terminal]
compare:
  - row: Fonctionne sur
    values:
      - Tout navigateur moderne, sur téléphone, tablette ou ordinateur
      - Téléphones, tablettes et appareils pliables Android
      - iPhone, iPad, Mac, Vision Pro, Apple Watch et Apple TV
      - Mac, Windows et Linux
      - Tout terminal sur Mac, Windows et Linux, y compris via SSH
  - row: Se connecte à
    values:
      - Votre propre serveur
      - D'abord Aloha Social ; aussi les serveurs compatibles Mastodon
      - D'abord Aloha Social ; aussi les serveurs compatibles Mastodon
      - D'abord Aloha Social ; aussi les serveurs compatibles Mastodon
      - D'abord Aloha Social ; aussi les serveurs compatibles Mastodon
  - row: Licence
    values: ["AGPL-3.0-or-later, avec le serveur", MIT, MIT, GPL-3.0-or-later, MIT]
---
