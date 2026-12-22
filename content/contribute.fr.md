---
title: Contribuer
description: "Aidez à construire Aloha Social : signalez des bugs, proposez des idées, traduisez, dessinez, écrivez du code ou améliorez la documentation. Tout se passe ouvertement sur GitHub."
layout: contribute
ways:
  - icon: bug
    tint: coral
    title: Signaler un bug
    body: Vous avez remarqué quelque chose de bizarre ? Dites-nous ce que vous avez fait, ce que vous attendiez et ce qui s'est passé à la place. Le modèle de ticket vous guide pas à pas.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Ouvrir un ticket
  - icon: lightbulb
    tint: sun
    title: Proposer une idée
    body: Il vous manque quelque chose ? Dites-nous ce que vous aimeriez et pourquoi. Pour un changement plus important, ouvrez d'abord un ticket, afin d'en discuter avant que quiconque écrive du code.
    href: https://github.com/AlohaSocial/social/issues/new/choose
    label: Partager une idée
  - icon: languages
    tint: sea
    title: Traduire
    body: Les traductions se font sur Transifex, où de nombreux bénévoles travaillent déjà. Choisissez votre langue et commencez par quelques textes.
    href: https://app.transifex.com/nextcloud/
    label: Rejoindre Transifex
  - icon: code2
    tint: coral
    title: Écrire du code
    body: L'application serveur et web, l'application Android et l'application Apple acceptent toutes les pull requests. Les tickets étiquetés « good first issue » sont un bon point de départ.
    href: https://github.com/AlohaSocial/social/labels/good%20first%20issue
    label: Trouver un premier ticket
  - icon: palette
    tint: sun
    title: Design
    body: Esquissez un écran plus calme, peaufinez une icône, ou testez un parcours et dites-nous où il vous a semblé maladroit. Les questions de design portent l'étiquette « design ».
    href: https://github.com/AlohaSocial/social/labels/design
    label: Voir les tickets de design
  - icon: book-open
    tint: sea
    title: Améliorer la documentation
    body: Les guides se trouvent dans le dépôt, à côté du code. Une phrase plus claire ou une coquille corrigée, c'est une pull request comme une autre.
    href: https://github.com/AlohaSocial/social/tree/main/docs
    label: Parcourir la documentation
steps:
  - title: Trouvez quoi faire
    body: Choisissez un ticket étiqueté « good first issue » ou « help wanted », ou ouvrez-en un pour votre propre idée. Dites bonjour dans le ticket, pour que personne ne fasse le même travail deux fois.
  - title: Forkez et créez une branche
    body: Forkez le dépôt sur GitHub, clonez votre fork et créez une branche pour votre modification.
  - title: Réalisez-le, avec un test
    body: Un correctif s'accompagne d'un test qui échoue sans lui. Si vous ajoutez une commande, un réglage ou une route, mettez à jour la documentation dans la même pull request.
  - title: Signez et committez
    body: "Signez chaque commit avec `git commit -s`. Cette ligne certifie que vous avez le droit de contribuer cette modification. Les messages de commit indiquent une portée : `fix(timeline): …`."
  - title: Ouvrez une pull request
    body: Un seul sujet par pull request. Les vérifications automatiques s'exécutent, une personne de l'équipe relit, et ensemble vous la préparez pour la fusion.
repos:
  - name: Serveur et application web
    repo: AlohaSocial/social
    body: L'application elle-même, avec le client web qui l'accompagne. La fédération, l'API client, la modération et tout ce que vous voyez dans le navigateur.
    chips: [PHP, Vue, JavaScript, AGPL-3.0]
    check: composer run test:unit
    guide: https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md
  - name: Aloha for Android
    repo: AlohaSocial/Android
    body: Une application native pour téléphones, tablettes et appareils pliables, qui continue de fonctionner hors ligne. Elle utilise Material Design.
    chips: [Kotlin, Jetpack Compose, MIT]
    check: ./gradlew alohaUnitTests
    guide: https://github.com/AlohaSocial/Android/blob/main/CONTRIBUTING.md
  - name: Aloha for Apple platforms
    repo: AlohaSocial/Apple
    body: Une seule application pour iPhone, iPad, Mac, Vision Pro, Apple Watch et Apple TV, sans aucun code tiers.
    chips: [Swift 6, SwiftUI, MIT]
    check: swift test
    guide: https://github.com/AlohaSocial/Apple/blob/main/CONTRIBUTING.md
rules:
  - title: Signez chaque commit
    body: "`git commit -s` ajoute la ligne du Developer Certificate of Origin. Personne d'autre que vous ne peut l'ajouter."
  - title: Un seul sujet par pull request
    body: Les changements petits et ciblés sont relus plus vite et fusionnés plus tôt.
  - title: Les tests font partie du changement
    body: "Les vérifications que vous lancez en local sont celles de la CI : pas de mauvaise surprise ensuite."
  - title: Vous avez utilisé un outil d'IA ? Dites-le.
    body: "Ajoutez une ligne `Assisted-by:` à la fin du message de commit et mentionnez-le dans la pull request. Une personne reste responsable de chaque ligne."
  - title: Bienveillance et patience
    body: Il y a une personne de l'autre côté de chaque relecture. Les dépôts des applications ont un code de conduite, et il s'applique partout dans le projet.
---
