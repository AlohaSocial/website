---
layout: markdown-page
title: "Conformité RGPD / GDPR / DSGVO"
description: "Les droits, les bases légales et les obligations du responsable du traitement selon le RGPD, réunis en un seul endroit — comment le site et le logiciel de ce projet traitent les données personnelles au regard du règlement (UE) 2016/679."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "Droits, bases légales et obligations selon le RGPD en un seul endroit : comment ce site et le logiciel de ce projet traitent les données personnelles."
---

Le règlement général sur la protection des données (règlement (UE) 2016/679, « RGPD » en français, « GDPR » en anglais, « DSGVO » en allemand) encadre la façon dont les données personnelles peuvent être traitées dans l'UE. Cette page montre où se situent les obligations : ce que fait **ce site**, ce que fait **le logiciel** et ce que **vous** devez faire quand vous exploitez un serveur.

**Ce site ne diffuse aucune publication et ne détient aucune donnée d'utilisateur.** Votre compte, vos publications et la connexion au Fédivers, à Bluesky et à Eurosky se trouvent sur le serveur Aloha Social que vous choisissez, et c'est son exploitant qui est responsable de ces données. Pour le peu que ce site traite lui-même, lisez la [politique de confidentialité](/fr/privacy/).

---

## Qui est responsable de quoi

| Vous visitez aloha.social | Vous exploitez votre propre serveur | Vous utilisez le serveur de quelqu'un d'autre |
|---|---|---|
| Frank Karlitschek est le responsable du traitement ; le traitement est minimal et décrit dans la [politique de confidentialité](/fr/privacy/). | **C'est vous le responsable du traitement.** Le projet fournit le logiciel ; il ne voit jamais vos données. | C'est l'exploitant de ce serveur qui est le responsable du traitement ; ses conditions et ses règles s'appliquent. |
| Écrivez via les [mentions légales](/fr/imprint/). | Remplissez vos obligations avec le [guide d'administration](/fr/docs/admin/). | Adressez-vous directement à l'exploitant. |

---

## Bases légales (Art. 6 RGPD)

Elles s'appliquent sur le serveur Aloha Social que vous choisissez, pas sur ce site. Le logiciel a besoin d'une base légale pour chaque opération de traitement. Les cas courants :

| Traitement | Base légale | Où il a lieu |
|---|---|---|
| Enregistrer et distribuer des publications | Art. 6 (1) (a) — consentement de la personne qui publie, ou Art. 6 (1) (f) pour les contenus publics | Votre serveur |
| Distribuer des publications aux autres serveurs du réseau | Art. 6 (1) (f) — la fédération ne fonctionne que si une publication atteint les serveurs des personnes à qui elle s'adresse : les publications publiques partent sur le réseau, celles réservées aux abonnés et les messages directs uniquement vers leurs destinataires | Le serveur que vous choisissez → les autres serveurs |
| Connexion et sécurité du compte | Art. 6 (1) (b) — exécution d'un contrat avec le titulaire du compte | Votre serveur |
| Journaux, sauvegardes, prévention des abus | Art. 6 (1) (c) / (f) — obligation légale et intérêt légitime à un service sûr | Votre serveur, son hébergement |
| Notifications que vous avez activées | Art. 6 (1) (a) / (b) — selon le type de notification | Votre serveur |
| Modération et recours | Art. 6 (1) (c) / (f) — lorsque la loi ou des intérêts légitimes exigent d'agir contre les abus | Votre serveur, journal d'audit |
| Journaux du serveur de ce site | Art. 6 (1) (f) — exploitation d'un site sûr | Hébergement du site ([politique de confidentialité](/fr/privacy/)) |

**Les catégories particulières (Art. 9)** ne sont pas traitées, par conception : ne publiez pas de données de santé, biométriques ou similaires sur d'autres personnes.

---

## Vos droits en pratique (Art. 15–22)

Le responsable du traitement du serveur qui détient vos données doit répondre à ces demandes. Avec Aloha Social, le produit lui-même vous y aide :

| Droit | Article | Comment il est assuré |
|---|---|---|
| Accès | Art. 15 | Exportez vos données — l'export complet depuis les paramètres |
| Rectification | Art. 16 | Modifiez vous-même votre profil et vos publications |
| Effacement | Art. 17 | Suppression du compte, qui propage aussi la suppression par la fédération quand c'est techniquement possible |
| Limitation | Art. 18 | Les comptes suspendus sont gelés plutôt que traités |
| Portabilité | Art. 20 | Export dans un format lisible par machine ; déménagement vers un autre serveur |
| Opposition | Art. 21 | Pour les traitements fondés sur l'intérêt légitime, comme la fédération |
| Retrait du consentement | Art. 7 (3) | Révoquez à tout moment les notifications et autres autorisations similaires |
| Réclamation | Art. 77 | Auprès de votre autorité de contrôle — sans devoir d'abord vous adresser au responsable du traitement |

Les demandes concernant **ce site** sont à envoyer à l'adresse e-mail indiquée dans les [mentions légales](/fr/imprint/).

---

## Protection des données dès la conception (Art. 25)

Le logiciel met en œuvre la minimisation des données au lieu de s'en remettre à des promesses écrites :

- **Aucun code publicitaire ni de mesure d'audience de tiers dans l'application.** La fédération et les intégrations configurées échangent des données avec des serveurs distants ; les exploitants devraient documenter ces flux.
- **Métadonnées supprimées.** Les fichiers envoyés perdent leurs données EXIF, GPS et d'appareil photo avant d'être enregistrés ; les horodatages visibles sont arrondis et les cartes de photos ne sont activées que si vous le choisissez.
- **Comptes minimaux.** Pas de numéro de téléphone, pas d'envoi du carnet d'adresses, pas de champ date de naissance ni genre.
- **Chiffrement au repos.** Les clés privées et publiques des comptes sont chiffrées avec le secret de l'instance ; les jetons de distribution sont enregistrés sous forme hachée.
- **Interactions masquées.** Le nombre de « J'aime » et de boosts est masqué par défaut.
- **Registre des activités de traitement.** Les actions de modération sont inscrites dans le journal d'audit, ce qui alimente le registre de l'Art. 30.

La référence en matière de sécurité : le [document d'architecture](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security) (en anglais).

---

## Contrat de sous-traitance (Art. 28)

Le projet **ne traite pas de données personnelles pour le compte de votre installation** — vous installez le logiciel et le faites tourner sur votre propre infrastructure. Il n'y a pas de relation de sous-traitance entre le projet et vous ; aucun contrat de sous-traitance (DPA) avec le projet n'est donc nécessaire pour le logiciel lui-même.

Les traitements effectués par des tiers de votre côté (hébergement, envoi d'e-mails, notifications push) relèvent de votre responsabilité : chacun de ces services est un sous-traitant ou un responsable du traitement distinct, et nécessite son propre contrat ou sa propre base légale. Le [guide d'administration](/fr/docs/admin/) indique quels services la configuration standard contacte.

---

## Délégué à la protection des données (Art. 37)

Aucun délégué à la protection des données (DPO) n'est désigné pour ce site ; les demandes sont à envoyer à l'adresse e-mail indiquée dans les [mentions légales](/fr/imprint/). C'est à vous d'évaluer si *votre* installation en a besoin — cela dépend de l'ampleur et de la nature de vos traitements. Dès que les conditions de l'Art. 37 sont remplies, la désignation est obligatoire.

---

## Transferts internationaux (chapitre V)

- **Ce site :** il tourne sur un serveur situé dans un centre de données en Allemagne (voir la [politique de confidentialité](/fr/privacy/)) ; rien n'est transféré hors de l'UE/EEE.
- **Votre serveur :** la fédération est internationale par nature — les publications que vous diffusez sont distribuées à des serveurs dans d'autres pays, chacun étant un responsable du traitement indépendant. La base légale de la distribution est votre décision de publier pour le public que vous avez choisi (Art. 6 (1) (a) / (f)) ; le serveur destinataire devient responsable de sa propre copie.

---

## Conservation

- **Ce site :** les journaux du serveur sont supprimés automatiquement au bout de 14 jours ([politique de confidentialité](/fr/privacy/)).
- **Votre serveur :** ne conservez que ce dont vous avez besoin. Le [journal d'audit](/fr/docs/admin/) et les durées de conservation des sauvegardes sont configurables ; pour tout le reste, c'est à vous de fixer vos durées de conservation et de les consigner dans votre registre de l'Art. 30.

---

## Autorité de contrôle et contact

- **Ce site :** droit d'introduire une réclamation selon l'Art. 77 auprès de n'importe quelle autorité de contrôle ; celle qui est compétente pour le responsable du traitement, à Berlin, est la [Berliner Beauftragte für Datenschutz und Informationsfreiheit](https://www.datenschutz-berlin.de/) (commissaire à la protection des données et à la liberté d'information de Berlin).
- **Votre serveur :** l'autorité de l'État membre où se trouve votre établissement principal — en Allemagne, c'est l'autorité du Land où vous avez votre siège.

---

## Sources officielles

- [Texte intégral du règlement (UE) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Lignes directrices et documents du CEPD (Comité européen de la protection des données)](https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en)

*Cette page explique le règlement et la manière dont le logiciel aide à le respecter. Elle ne constitue pas un conseil juridique pour votre installation particulière.*
