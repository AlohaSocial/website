---
layout: markdown-page
title: "GDPR / DSGVO compliance"
description: "The GDPR rights, legal bases and controller duties in one place — how this project's website and software handle personal data under Regulation (EU) 2016/679."
---

The General Data Protection Regulation (Regulation (EU) 2016/679, "GDPR" in English, "DSGVO" in German) governs how personal data may be processed in the EU. This page collects where the obligations fall: what **this website** does, what **the software** does, and what **you** have to do when you operate a server.

**This website does not publish posts and holds no user data.** Your account, your posts and the connection to the Fediverse, Bluesky and Eurosky are on the Aloha Social server you choose, and its operator is responsible for that data. For the little this website itself processes, read the [privacy policy](/privacy/).

---

## Who is accountable for what

| You visit aloha.social | You run your own server | You use someone else's server |
|---|---|---|
| Frank Karlitschek is the controller; processing is minimal and described in the [privacy policy](/privacy/). | **You are the controller.** The project ships the software; it never sees your data. | That server's operator is the controller; their terms and rules apply. |
| Ask via the [legal notice](/imprint/). | Fulfil duties with the [admin guide](/docs/admin/). | Ask them directly. |

---

## Legal bases (Art. 6 GDPR)

These apply on the Aloha Social server you choose, not on this website. The software needs a legal basis for each processing operation. The common cases:

| Processing | Legal basis | Where it happens |
|---|---|---|
| Storing and delivering posts | Art. 6 (1) (a) — consent of the person who posts, or Art. 6 (1) (f) for public content | Your server |
| Delivering posts to other servers in the network | Art. 6 (1) (f) — federation works only if a post reaches the servers of the people it is addressed to: public posts go out to the network, followers-only and direct posts only to their recipients | The server you choose → other servers |
| Login and account security | Art. 6 (1) (b) — performance of a contract with the account holder | Your server |
| Logs, backups, abuse prevention | Art. 6 (1) (c) / (f) — legal obligation and legitimate interest in a secure service | Your server, its hosting |
| Notifications you switched on | Art. 6 (1) (a) / (b) — depending on the type of notification | Your server |
| Moderation and appeals | Art. 6 (1) (c) / (f) — where the law or legitimate interests require action against abuse | Your server, audit log |
| This website's server logs | Art. 6 (1) (f) — operating a secure website | Website hosting ([privacy policy](/privacy/)) |

**Special categories (Art. 9)** are not processed by design: do not post health, biometric or similar data about other people.

---

## Your rights in practice (Arts. 15–22)

The controller of the server holding your data must answer these requests. With Aloha Social they are supported by the product itself:

| Right | Article | How it is served |
|---|---|---|
| Access | Art. 15 | Export your data — the full export from the settings |
| Rectification | Art. 16 | Edit your profile and posts yourself |
| Erasure | Art. 17 | Account deletion that also federates deletion where technically possible |
| Restriction | Art. 18 | Suspended accounts are frozen rather than processed |
| Portability | Art. 20 | Export in machine-readable form; move to another server |
| Objection | Art. 21 | For legitimate-interest processing such as federation |
| Withdraw consent | Art. 7 (3) | Revoke notifications and similar at any time |
| Complaint | Art. 77 | To your supervisory authority — no need to ask the controller first |

Requests about **this website** go to the email address in the [legal notice](/imprint/).

---

## Privacy by design (Art. 25)

The software implements data minimisation instead of relying on policy promises:

- **No advertising or third-party analytics code in the app.** Federation and configured integrations exchange data with remote servers; operators should document those flows.
- **Metadata stripped.** Uploads lose EXIF, GPS and camera data before they are stored; visible timestamps are rounded and photo maps are opt-in.
- **Minimal accounts.** No phone number, no address book upload, no birthday or gender fields.
- **Encryption at rest.** Private/public account keys are encrypted with the instance secret; delivery tokens are stored hashed.
- **Hidden engagement.** Like and boost counts are hidden by default.
- **Records of processing.** Moderator actions are written to the audit log, supporting the Art. 30 record.

The security reference: [architecture document](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security).

---

## Data Processing Agreement (Art. 28)

The project **does not process personal data on behalf of your deployment** — you install the software and run it on your infrastructure. There is no processor relationship between the project and you, so no DPA with the project is needed for the software itself.

Processing by third parties on your side (hosting, mail delivery, push notifications) is your affair: each of those is a processor or a separate controller and needs its own contract or legal basis. Check the [admin guide](/docs/admin/) for which services the standard configuration contacts.

---

## Data Protection Officer (Art. 37)

No Data Protection Officer is appointed for this website; enquiries go to the email address in the [legal notice](/imprint/). Whether *your* deployment needs one is your assessment — it depends on scale and the kind of processing you do. Once the conditions in Art. 37 are met, appointing one is mandatory.

---

## International transfers (Chapter V)

- **This website:** it runs on a server in a data centre in Germany (see the [privacy policy](/privacy/)); nothing is transferred outside the EU/EEA.
- **Your server:** federation is international by nature — posts you publish are delivered to servers in other countries, each of which is an independent controller. The legal basis for delivery is your decision to publish to the audience you chose (Art. 6 (1) (a) / (f)); the receiving server becomes responsible for its own copy.

---

## Retention

- **This website:** server logs are deleted automatically after 14 days ([privacy policy](/privacy/)).
- **Your server:** keep only what you need. The [audit log](/docs/admin/) and backup windows are configurable; anything else is your retention schedule to write down in your Art. 30 record.

---

## Supervisory authority and contact

- **This website:** complaint right under Art. 77 with any supervisory authority; the one responsible for the controller in Berlin is the [Berliner Beauftragte für Datenschutz und Informationsfreiheit](https://www.datenschutz-berlin.de/).
- **Your server:** the authority of the Member State where your main establishment is — in Germany, that is the state authority where you are based.

---

## Official sources

- [Full text of Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [EDPB guidelines and documents](https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en)

*This page explains the regulation and the software's support for it. It is not legal advice for your specific deployment.*
