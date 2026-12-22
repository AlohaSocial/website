---
title: Aloha Social dans le terminal
description: "aloha est le client en ligne de commande d'Aloha Social : lisez, publiez, répondez et modérez depuis votre terminal, automatisez avec du JSON, ou utilisez le client plein écran."
layout: cli
eyebrow: Ligne de commande
hero_title: Aloha Social dans votre terminal.
lede: "aloha lit, publie, répond et modère en ligne de commande. Utilisez-le dans vos scripts comme n'importe quel autre outil, ou ouvrez le client plein écran et gardez les mains sur le clavier."
sticker: Fonctionne via SSH
install_label: Installer aloha
source_label: Code source sur GitHub
hero_alt: "Le client plein écran d'aloha : une barre latérale avec My Feed, For you, Local, Global, Photos, Videos, Activities et Direct messages (l'interface est ici en anglais), et un fil de publications avec leurs descriptions de photos"
hero_caption: "aloha tui, le client plein écran. Vous n'avez jamais besoin de la souris."

benefits_eyebrow: Pourquoi vous allez l'aimer
benefits_title: Pour celles et ceux qui vivent dans un terminal.
benefits:
  - icon: terminal
    tint: coral
    title: Rapide
    body: Une commande affiche votre fil, une autre répond à une publication. Pas d'onglets, pas de pages à attendre.
  - icon: braces
    tint: sea
    title: Fait pour les scripts
    body: "Chaque commande peut répondre en JSON, et son code de sortie indique à un script ce qui s'est passé. Publiez vos notes de version depuis la CI, ou envoyez vos publications enregistrées dans `jq`."
  - icon: layout-list
    tint: sun
    title: Un client plein écran, aussi
    body: "`aloha tui` reprend les raccourcis clavier de l'application web, avec les conversations à côté de votre fil, un éditeur de publication et les mises à jour en direct."
  - icon: key-round
    tint: sea
    title: Connexion depuis n'importe où
    body: "Vous validez un code court sur votre téléphone ou votre ordinateur portable : pas besoin de navigateur sur la machine où vous êtes. Votre connexion reste dans le trousseau de votre système."
  - icon: scan-eye
    tint: sun
    title: Facile à lire
    body: "Les descriptions de photos sont toujours affichées, les images apparaissent directement dans les terminaux capables de les dessiner, et `--plain` fournit aux lecteurs d'écran un texte propre, sans couleurs ni symboles."
  - icon: gavel
    tint: coral
    title: Pour les modérateurs et modératrices
    body: "Signalements, actions sur les comptes et domaines bloqués : tout se gère depuis le terminal."

tour_eyebrow: Petite visite
tour_title: Tout ce que vous faites dans les applications, une ligne à la fois.
tour_lede: "Chaque liste numérote ce qu'elle affiche : @1, @2 et @3 désignent donc ce que vous venez de voir. `aloha like @2` aime la deuxième publication."
tour:
  - title: Lisez votre fil
    body: "« Mon fil », « Pour vous », « Local » et « Global », un hashtag, une liste ou vos publications enregistrées. Les photos arrivent avec leurs descriptions."
    commands: ["aloha feed -n 3", "aloha feed local", "aloha feed tag photography"]
    src: /img/cli/feed.png
    width: 1200
    height: 560
    alt: "aloha feed affiche trois publications avec leurs auteurs, heures, textes, descriptions de photos et compteurs"
  - title: Suivez une conversation
    body: Une publication et toutes ses réponses, sous forme d'arbre. Répondez à n'importe laquelle par son numéro.
    commands: ["aloha show @4", "aloha reply @4 \"Je suis partant !\""]
    src: /img/cli/thread.png
    width: 1200
    height: 680
    alt: "aloha show affiche une publication et ses réponses sous forme d'arbre indenté"
  - title: Publiez, aimez et enregistrez
    body: Tapez votre publication directement sur la ligne, envoyez-la par un pipe, ou rédigez-la dans votre éditeur. Les photos reçoivent leur description, et les brouillons et publications programmées fonctionnent comme dans les applications.
    commands: ["aloha post --media sea.jpg --alt \"Une mer violette et calme\" \"Dernière lumière 🌅\"", "aloha like @1 && aloha save @1"]
    src: /img/cli/post.mp4
    poster: /img/cli/post-poster.jpg
    width: 1200
    height: 640
    alt: "Publier une photo avec sa description, la voir en haut du fil, puis l'aimer et l'enregistrer"
  - title: Gardez un œil sur vos Activités
    body: "Mentions, boosts et nouveaux abonnés dans une seule liste. Répondez aux demandes d'abonnement et aux messages directs, ou laissez `aloha watch` afficher les nouveautés au fur et à mesure."
    commands: ["aloha activities --unread", "aloha messages send @ben \"Déjeuner demain ?\"", "aloha watch activities"]
    src: /img/cli/activities.png
    width: 1200
    height: 540
    alt: "aloha activities liste les mentions avec leur texte, et les boosts de vos publications"
  - title: Automatisez
    body: "`--json` vous donne la réponse brute du serveur, prête pour `jq`. Un jeton dans une variable d'environnement, c'est tout ce dont un bot a besoin."
    commands: ["aloha feed global --json | jq -r '.[].url'", "ALOHA_TOKEN=… aloha post \"La v2.1 est sortie\""]
    src: /img/cli/json.png
    width: 1200
    height: 470
    alt: "aloha feed avec --json envoyé dans jq, qui affiche des comptes et des liens"
  - title: Le client plein écran
    body: "Déplacez-vous avec j et k, ouvrez une conversation avec Entrée, aimez avec l, répondez avec r. Dans un terminal large, la conversation s'ouvre à côté de votre fil."
    commands: ["aloha tui"]
    src: /img/cli/tui-thread.png
    width: 1640
    height: 900
    alt: "Le client plein écran avec la barre latérale, My Feed au milieu et une conversation ouverte à droite"
  - title: Connectez-vous depuis n'importe où
    body: aloha affiche un code court et un QR code. Validez-le sur n'importe quel appareil où vous êtes connecté, et c'est tout. Cela fonctionne même sur un serveur auquel vous accédez via SSH.
    commands: ["aloha login votre.serveur"]
    src: /img/cli/login.png
    width: 1200
    height: 760
    alt: "aloha login affiche un code court, un lien et un QR code pour valider la connexion"

install:
  eyebrow: Installation
  title: Installez aloha.
  lede: Un petit programme pour macOS, Linux et Windows, sur Intel et ARM. La première version arrive bientôt ; en attendant, compilez-le avec Go et connectez-vous.
  now:
    - go install github.com/alohasocial/cli/cmd/aloha@latest
    - aloha login votre.serveur
  requirements: "La compilation nécessite Go 1.26 ou plus récent. aloha fonctionne avec tous les serveurs Aloha Social, et aussi avec d'autres serveurs compatibles Mastodon, sans les extras d'Aloha Social. Le [README](https://github.com/AlohaSocial/cli#readme) (en anglais) présente toutes les commandes."
  soon_title: Avec la première version
  soon:
    - { label: "macOS et Linux (Homebrew)", command: "brew install alohasocial/tap/aloha" }
    - { label: Windows, command: "winget install AlohaSocial.CLI" }
    - { label: "Windows (Scoop)", command: "scoop install aloha" }
    - { label: "Debian, Ubuntu, Fedora", command: "paquets .deb et .rpm" }
  soon_note: Bientôt disponible

cta:
  title: Un seul compte, dans toutes les applications.
  body: aloha se connecte au même compte que l'application web et les applications pour votre téléphone, votre tablette et votre ordinateur.
  primary: Voir toutes les applications
---
