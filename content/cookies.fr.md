---
layout: markdown-page
title: "Politique relative aux cookies"
description: "Ce qu'aloha.social enregistre exactement dans votre navigateur (petit spoiler : une préférence de thème), quelles catégories sont entièrement désactivées et comment retirer votre accord à tout moment."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "Ce qu'aloha.social enregistre dans votre navigateur (une seule préférence de thème), ce qui est désactivé et comment l'effacer à tout moment."
---

**Ce site ne dépose aucun cookie.** Il n'y a pas de bandeau de consentement sur aloha.social, parce qu'il n'y a rien à quoi consentir. Cette page fait le compte complet de ce qui est enregistré sur votre appareil — et de ce qui ne l'est pas — et explique comment le supprimer.

*En vigueur à compter du 13 décembre 2026.*

---

## Ce qui est enregistré sur votre appareil

| Catégorie | Technique | Ce qu'elle fait | Consentement |
|---|---|---|---|
| **Strictement nécessaire** | `localStorage`, clé `theme` | Retient si vous avez choisi le mode clair ou le mode sombre. Reste sur votre appareil et n'est jamais envoyée nulle part. | Exemptée (Art. 5 (3) de la directive ePrivacy — le stockage d'informations est strictement nécessaire à un service expressément demandé par l'utilisateur) |
| **Préférences** | — | Rien d'autre que le thème. | — |
| **Statistiques / mesure d'audience** | — | Aucune mesure d'audience d'aucune sorte — pas de comptage, pas de cartes de chaleur, pas de tests A/B. | — |
| **Publicité** | — | Pas de publicité, pas de cookies publicitaires, pas d'identifiants intersites. | — |
| **Tiers** | — | Pas de contenus intégrés de réseaux sociaux, pas de vidéos intégrées, pas de polices externes ni de réseaux de diffusion de contenu (CDN). Tout est servi depuis ce domaine. | — |

Il n'y a sur ce site ni bibliothèque de cookies, ni script de mesure d'audience, ni pixel de suivi.

---

## Pourquoi il n'y a pas de bandeau de consentement

Selon l'Art. 5 (3) de la directive ePrivacy (directive « vie privée et communications électroniques »), enregistrer ou lire des informations sur l'appareil d'un utilisateur exige son consentement, **sauf** si ce stockage est strictement nécessaire à un service que l'utilisateur a expressément demandé. La préférence de thème remplit cette condition : elle n'existe que parce que vous avez cliqué sur le bouton, et elle ne fait rien d'autre.

Un bandeau de consentement pour un seul réglage de thème créerait une interface qui traite plus de données (votre choix de consentement) que ce qu'elle est censée protéger. La version honnête, c'est cette page : voici tout, et voici comment le supprimer.

---

## Comment retirer votre accord

Pour un stockage strictement nécessaire, retirer son accord veut dire le supprimer — vous pouvez le faire à tout moment, de l'une de ces trois façons :

1. **Dans les paramètres du site de votre navigateur :** ouvrez l'icône du cadenas à côté de la barre d'adresse → « Paramètres des sites » → effacez les données / cookies de `aloha.social`. Votre thème revient au réglage par défaut.
2. **Dans la console de développement :**

   ```js
   localStorage.removeItem("theme");
   ```

   puis rechargez la page.
3. **Tout d'un coup :** effacez l'historique du navigateur pour `aloha.social` — cookies, stockage local et cache sont supprimés ensemble.

Il n'y a ni compte, ni enregistrement côté serveur, ni identifiant de cookie : la suppression est donc complète. Rien ne reste de notre côté, parce que rien vous concernant n'a jamais été enregistré de notre côté.

---

## Les cookies sur les autres serveurs Aloha Social

Cette page ne décrit que **aloha.social**. Les serveurs qui font tourner le logiciel Aloha Social sont gérés par leurs exploitants, qui peuvent faire leurs propres choix ; le logiciel du projet ne contient aucun code de suivi ni de publicité. Lorsque vous utilisez un tel serveur, ce sont la politique de confidentialité et les règles de son exploitant qui s'appliquent.

La façon dont le site du projet traite lui-même les données est décrite dans la [politique de confidentialité](/fr/privacy/) ; vos droits selon le RGPD sont rassemblés sur la [page RGPD](/fr/gdpr/).

---

## Modifications

Si ce site ajoute un jour une technique qui exige un consentement, cette page l'indiquera **avant** sa mise en service, et un mécanisme de consentement permettant de le retirer sera ajouté. La date d'entrée en vigueur ci-dessus change à chaque mise à jour.
