---
layout: markdown-page
sticker: Salut, c'est nous
tint: sea
title: "À propos"
description: "Qui développe Aloha Social, comment fonctionne le projet, comment y participer, et les mentions légales."
---

Aloha Social est un réseau social open source que vous faites tourner sur votre propre serveur. L'application serveur est publiée sous AGPL-3.0-or-later ; les clients natifs ont leurs propres licences. Le projet est développé de manière ouverte sur [github.com/AlohaSocial](https://github.com/AlohaSocial).

## L'équipe

Aloha Social est développé par une petite équipe principale, avec des contributeurs et contributrices venus de toute la communauté du Fédivers.

### Équipe principale

- Andy Scherzinger
- Benedikt Schächner
- Frank Karlitschek
- Jan C. Borchardt
- Jos Poortvliet

Toutes les personnes qui ont contribué sont listées sur [GitHub](https://github.com/AlohaSocial/social/graphs/contributors).

Il n'y a derrière ni cœur fermé ni service cloud propriétaire. Le code du serveur, le client web, les traductions, les tests et la documentation se trouvent tous dans le dépôt.

## Comment fonctionne le projet

- **Développé de manière ouverte.** Les tickets, les pull requests et les décisions de conception sont discutés sur GitHub. Les changements importants sont décrits dans le dossier `docs/` du dépôt avant d'être développés.
- **Testé.** La CI exécute les tests unitaires et les vérifications de build. Des tâches séparées vérifient que l'application fonctionne avec Nextcloud et communique correctement avec les autres services.
- **Documenté à côté du code.** La documentation de référence est faite de fichiers Markdown dans le [dossier docs/](https://github.com/AlohaSocial/social/tree/main/docs) du dépôt ; elle évolue donc en même temps que le code.
- **Deux protocoles, bien séparés.** ActivityPub relie au Fédivers. Si l'administration l'active, le serveur peut aussi héberger des comptes AT Protocol qui atteignent Bluesky et Eurosky. Les deux protocoles gardent leurs identités et leurs données séparées.

## Combien ça coûte

L'application serveur est un logiciel libre sous AGPL-3.0-or-later ; les clients Android et Apple ainsi que le client en ligne de commande sont sous licence MIT, et le client de bureau est sous GPL-3.0-or-later. Chacun peut utiliser, examiner, adapter le logiciel et y contribuer selon les termes de sa licence. Un hébergeur peut faire payer son exploitation.

## Participer

La [page Contribuer](/fr/contribute/) explique pas à pas toutes les façons d'aider.

- Vous avez trouvé un bug ou il vous manque une fonctionnalité ? [Ouvrez un ticket](https://github.com/AlohaSocial/social/issues).
- Vous voulez proposer du code ou des traductions ? Commencez par le [guide de contribution](https://github.com/AlohaSocial/social/blob/main/CONTRIBUTING.md).
- Vous voulez le faire tourner pour votre organisation ? Le [guide d'administration](/fr/docs/admin/) couvre l'installation sur Nextcloud 34 à 36 avec PHP 8.3 à 8.5.
- Besoin du logo ? Les logos et les couleurs se trouvent dans [AlohaSocial/Logos](https://github.com/AlohaSocial/Logos).

## Mentions légales (Impressum)

{{% impressum level=3 %}}

D'autres informations juridiques, sur la responsabilité, le droit d'auteur et les marques, figurent sur la page [Mentions légales](/fr/imprint/).
