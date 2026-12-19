---
layout: markdown-page
title: "DSGVO / GDPR: Datenschutz-Konformität"
description: "Die Rechte, Rechtsgrundlagen und Pflichten des Verantwortlichen nach der DSGVO an einer Stelle — wie die Website und die Software dieses Projekts personenbezogene Daten nach der Verordnung (EU) 2016/679 behandeln."
# Shorter text for search results; the description above is the page's lede.
metaDescription: "Rechte, Rechtsgrundlagen und Pflichten nach der DSGVO an einer Stelle: wie diese Website und die Software dieses Projekts personenbezogene Daten behandeln."
---

Die Datenschutz-Grundverordnung (Verordnung (EU) 2016/679, auf Deutsch „DSGVO“, auf Englisch „GDPR“) regelt, wie personenbezogene Daten in der EU verarbeitet werden dürfen. Diese Seite zeigt, wo die Pflichten liegen: was **diese Website** tut, was **die Software** tut und was **du** tun musst, wenn du einen Server betreibst.

**Diese Website veröffentlicht keine Beiträge und speichert keine Nutzerdaten.** Dein Konto, deine Beiträge und die Verbindung zum Fediverse, zu Bluesky und Eurosky liegen auf dem Aloha-Social-Server, den du wählst, und dessen Betreiber ist für diese Daten verantwortlich. Das Wenige, das diese Website selbst verarbeitet, steht in der [Datenschutzerklärung](/de/privacy).

---

## Wer wofür verantwortlich ist

| Du besuchst aloha.social | Du betreibst deinen eigenen Server | Du nutzt den Server von jemand anderem |
|---|---|---|
| Frank Karlitschek ist der Verantwortliche; die Verarbeitung ist minimal und in der [Datenschutzerklärung](/de/privacy) beschrieben. | **Du bist der Verantwortliche.** Das Projekt liefert die Software; es sieht deine Daten nie. | Der Betreiber dieses Servers ist der Verantwortliche; es gelten seine Bedingungen und Regeln. |
| Anfragen über das [Impressum](/de/imprint). | Erfülle deine Pflichten mit dem [Admin-Handbuch](/docs/admin) (auf Englisch). | Frag dort direkt nach. |

---

## Rechtsgrundlagen (Art. 6 DSGVO)

Diese gelten auf dem Aloha-Social-Server, den du wählst, nicht auf dieser Website. Die Software braucht für jeden Verarbeitungsvorgang eine Rechtsgrundlage. Die häufigsten Fälle:

| Verarbeitung | Rechtsgrundlage | Wo sie stattfindet |
|---|---|---|
| Speichern und Ausliefern von Beiträgen | Art. 6 Abs. 1 lit. a — Einwilligung der Person, die postet, oder Art. 6 Abs. 1 lit. f bei öffentlichen Inhalten | Dein Server |
| Zustellen von Beiträgen an andere Server im Netzwerk | Art. 6 Abs. 1 lit. f — Föderation funktioniert nur, wenn ein Beitrag die Server der Menschen erreicht, an die er sich richtet: öffentliche Beiträge gehen ins Netz, Beiträge nur für Follower und Direktnachrichten nur an ihre Empfänger | Der Server, den du wählst → andere Server |
| Anmeldung und Kontosicherheit | Art. 6 Abs. 1 lit. b — Erfüllung eines Vertrags mit der Kontoinhaberin oder dem Kontoinhaber | Dein Server |
| Logs, Backups, Missbrauchsabwehr | Art. 6 Abs. 1 lit. c / f — rechtliche Verpflichtung und berechtigtes Interesse an einem sicheren Dienst | Dein Server, sein Hosting |
| Benachrichtigungen, die du eingeschaltet hast | Art. 6 Abs. 1 lit. a / b — je nach Art der Benachrichtigung | Dein Server |
| Moderation und Einsprüche | Art. 6 Abs. 1 lit. c / f — wo das Gesetz oder berechtigte Interessen ein Vorgehen gegen Missbrauch erfordern | Dein Server, Audit-Log |
| Server-Logs dieser Website | Art. 6 Abs. 1 lit. f — Betrieb einer sicheren Website | Hosting der Website ([Datenschutzerklärung](/de/privacy)) |

**Besondere Kategorien (Art. 9)** werden konzeptbedingt nicht verarbeitet: Poste keine Gesundheits-, biometrischen oder ähnlichen Daten über andere Menschen.

---

## Deine Rechte in der Praxis (Art. 15–22)

Der Verantwortliche des Servers, auf dem deine Daten liegen, muss diese Anfragen beantworten. Bei Aloha Social unterstützt das Produkt selbst dabei:

| Recht | Artikel | Wie es umgesetzt wird |
|---|---|---|
| Auskunft | Art. 15 | Exportiere deine Daten — der vollständige Export in den Einstellungen |
| Berichtigung | Art. 16 | Bearbeite dein Profil und deine Beiträge selbst |
| Löschung | Art. 17 | Kontolöschung, die die Löschung auch föderiert, soweit technisch möglich |
| Einschränkung | Art. 18 | Gesperrte Konten werden eingefroren statt verarbeitet |
| Datenübertragbarkeit | Art. 20 | Export in maschinenlesbarer Form; Umzug auf einen anderen Server |
| Widerspruch | Art. 21 | Bei einer Verarbeitung auf Grundlage berechtigter Interessen, etwa der Föderation |
| Widerruf der Einwilligung | Art. 7 Abs. 3 | Benachrichtigungen und Ähnliches jederzeit widerrufen |
| Beschwerde | Art. 77 | Bei deiner Aufsichtsbehörde — ohne vorher den Verantwortlichen fragen zu müssen |

Anfragen zu **dieser Website** gehen an die E-Mail-Adresse im [Impressum](/de/imprint).

---

## Datenschutz durch Technikgestaltung (Art. 25)

Die Software setzt Datenminimierung um, statt sich auf Versprechen in Richtlinien zu verlassen:

- **Kein Werbe- oder Analyse-Code von Dritten in der App.** Föderation und eingerichtete Integrationen tauschen Daten mit externen Servern aus; Betreiber sollten diese Datenflüsse dokumentieren.
- **Metadaten entfernt.** Uploads verlieren ihre EXIF-, GPS- und Kameradaten, bevor sie gespeichert werden; sichtbare Zeitstempel werden gerundet, und Fotokarten gibt es nur auf Wunsch.
- **Minimale Konten.** Keine Telefonnummer, kein Hochladen des Adressbuchs, keine Felder für Geburtstag oder Geschlecht.
- **Verschlüsselung im Ruhezustand.** Private und öffentliche Kontoschlüssel werden mit dem Instanzgeheimnis verschlüsselt; Zustellungstokens werden gehasht gespeichert.
- **Verborgene Interaktionen.** Die Zahlen von Likes und Boosts sind standardmäßig verborgen.
- **Verzeichnis der Verarbeitung.** Aktionen der Moderation werden ins Audit-Log geschrieben und unterstützen das Verzeichnis nach Art. 30.

Die Sicherheitsreferenz: [Architekturdokument](https://github.com/AlohaSocial/social/blob/main/docs/Architecture.md#security) (auf Englisch).

---

## Auftragsverarbeitungsvertrag (Art. 28)

Das Projekt **verarbeitet keine personenbezogenen Daten im Auftrag deiner Installation** — du installierst die Software und betreibst sie auf deiner Infrastruktur. Zwischen dem Projekt und dir besteht kein Auftragsverarbeitungsverhältnis, daher ist für die Software selbst kein Auftragsverarbeitungsvertrag mit dem Projekt nötig.

Verarbeitungen durch Dritte auf deiner Seite (Hosting, E-Mail-Zustellung, Push-Benachrichtigungen) sind deine Sache: Jeder dieser Dienste ist ein Auftragsverarbeiter oder ein eigener Verantwortlicher und braucht einen eigenen Vertrag oder eine eigene Rechtsgrundlage. Im [Admin-Handbuch](/docs/admin) (auf Englisch) steht, welche Dienste die Standardkonfiguration kontaktiert.

---

## Datenschutzbeauftragter (Art. 37)

Für diese Website ist kein Datenschutzbeauftragter benannt; Anfragen gehen an die E-Mail-Adresse im [Impressum](/de/imprint). Ob *deine* Installation einen braucht, musst du selbst beurteilen — das hängt vom Umfang und von der Art deiner Verarbeitung ab. Sobald die Voraussetzungen des Art. 37 erfüllt sind, ist die Benennung Pflicht.

---

## Internationale Übermittlungen (Kapitel V)

- **Diese Website:** Sie läuft auf einem Server in einem Rechenzentrum in Deutschland (siehe die [Datenschutzerklärung](/de/privacy)); nichts wird außerhalb der EU/des EWR übermittelt.
- **Dein Server:** Föderation ist von Natur aus international — Beiträge, die du veröffentlichst, werden an Server in anderen Ländern zugestellt, die jeweils eigenständige Verantwortliche sind. Rechtsgrundlage für die Zustellung ist deine Entscheidung, für das gewählte Publikum zu veröffentlichen (Art. 6 Abs. 1 lit. a / f); der empfangende Server wird für seine eigene Kopie verantwortlich.

---

## Aufbewahrung

- **Diese Website:** Server-Logs werden nach 14 Tagen automatisch gelöscht ([Datenschutzerklärung](/de/privacy)).
- **Dein Server:** Bewahre nur auf, was du brauchst. Das [Audit-Log](/docs/admin) (auf Englisch) und die Zeiträume für Backups sind einstellbar; alles andere ist dein Aufbewahrungsplan, den du in deinem Verzeichnis nach Art. 30 festhältst.

---

## Aufsichtsbehörde und Kontakt

- **Diese Website:** Beschwerderecht nach Art. 77 bei jeder Aufsichtsbehörde; für den Verantwortlichen in Berlin ist die [Berliner Beauftragte für Datenschutz und Informationsfreiheit](https://www.datenschutz-berlin.de/) zuständig.
- **Dein Server:** die Behörde des Mitgliedstaats, in dem deine Hauptniederlassung liegt — in Deutschland ist das die Landesbehörde des Bundeslands, in dem du deinen Sitz hast.

---

## Offizielle Quellen

- [Volltext der Verordnung (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Leitlinien und Dokumente des EDSA](https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en)

*Diese Seite erklärt die Verordnung und wie die Software sie unterstützt. Sie ist keine Rechtsberatung für deine konkrete Installation.*
