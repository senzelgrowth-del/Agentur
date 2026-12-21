# Starshine Emotions – Gelerntes aus dem Kunden-Feedback

Verbindlich für alle künftigen Creatives und Posts. Ergänzt `STYLEGUIDE.md`. Stand: 24.11.2026.

## 0. Arbeitsweise (Regel des Kunden, 19.12.2026)
- **Gestaltung nur auf Basis von Daten und Erfahrung.** Grundlage sind die Zahlen der bisherigen Ads (Klickrate, Kosten pro Ergebnis, Werbeanzeigenmanager), die Regeln im Kampagnen-Board und dieses Kunden-Feedback. Nichts frei erfinden.
- **Fehlen die Zahlen, fragen:** Export aus dem Werbeanzeigenmanager oder Screenshots der besten Ads anfordern, bevor gestaltet wird.
- **Pro Creative festhalten,** woraus jede Gestaltungsentscheidung abgeleitet ist (Daten, Board-Regel oder Feedback).
- **Immer zuerst eine Vorschau im Chat** (Kontaktbogen, auch auf 375 px Breite). Erst nach Freigabe fertigstellen und mit Download-Button ins Board. Bis dahin höchstens Status „Entwurf“.
- **Vor jeder Ausgabe die Board-Regeln gegenprüfen:** Preis immer mit „ab“, kein „p. P.“, Text höchstens etwa 20 % der Fläche, 1:1 bevorzugt, in der Preis-Bubble höchstens ein Benefit. Preis-Bubble nie am unteren Rand: etwa 6 bis 8 % der Bildhöhe Abstand nach unten, nicht zu hoch und ohne Motiv, Schiffsspitze oder Gesichter zu verdecken (Regel des Kunden, 19.12.2026).
- **Posting-Takt im Content-Plan:** eigene Reisen (Hamburg Hafengeburtstag, Karl May) je 1 Post pro Woche, alle anderen Reisen (z. B. Spartacus, Schlager-Seereise, Olsenbande) je höchstens 1 Post alle 2 Wochen (Regel des Kunden, 19.12.2026).

## 1. Arbeitsablauf
1. **Landingpage zuerst lesen** (starshine-emotions.com, freigeschaltet in der Umgebung „Agentur“) und jede Aussage im Bild und im Text dagegen prüfen. Nichts erfinden: keine Uhrzeiten, keine Knappheit („Plätze begrenzt“), keine unbestätigten Leistungen (z. B. „Bühnenplätze“ bei Karl May).
2. **Erst das Konzept, dann die Gestaltung:** Pro Post festlegen, welche Idee er hat, welche Handlung er auslöst und warum er auf Instagram und Facebook funktioniert. Nicht einfach ein Banner mit Text belegen.
3. **Vor der Ausgabe jedes Bild ansehen:** keine Überschneidungen, keine abgeschnittenen Wörter, keine verdeckten Hauptmotive (der Bus darf z. B. Winnetou nicht verdecken).
4. **Ausgabe direkt im Chat als PNG**, nicht über Canva. Erst nach Freigabe ins **Starshine Kampagnen-Board** (claude.ai Artifact) unter „Creatives“ eintragen, mit Text und Download-Button.
5. Alles nach `creatives/` committen und pushen. Die Post-Texte stehen in `organische-posts.md`.

## 2. Was gut ankommt
- **Kräftige, gut lesbare Schriften** wie in den erfolgreichen Bestandsposts (siehe STYLEGUIDE): Montserrat ExtraBold, Fredoka mit Kontur, Alfa Slab One, DM Serif Display.
- **Reisename sofort sichtbar** in jedem Bild, als Titel, Label oder Unterzeile.
- **Das Foto bekommt viel Platz.** Wenig Text, nichts unter 30 px.
- **Emotion und klare Aussage:** z. B. „Endlich frei. Endlich du.“, „Tagsüber Sonne. Abends Gänsehaut.“, „GEMEINSAM in den Wilden Westen!“.
- **Jeder Post mit eigenem Format,** z. B. Packliste, Save the Date, Route als Fahrplan, Hafen-Steckbrief, Polaroid-Rückblick, „7. Mal“-Fakt, Ablauf in drei Akten, Postkarte, Tagesplan, Termin-Karten.
- **Klassischer Prospekt-Stil auf Weiß** (Karl May, Favorit des Kunden): weißer Hintergrund, die Starshine-Bus-Grafik als Overlay, verspielte Farben (Rost #c8532a, Senf #f2b632, Türkis #2a9d8f, Himmelblau #7cc4e8), bewusst leicht unperfekt: unregelmäßig ausgeschnittenes Foto auf einem farbigen Fleck, gewellte Linie, leicht schiefe Elemente, Preis-Stern mit Zacken, Titel mit Farbversatz. Referenz: `organisch/render-r6.mjs` (Posts 3 und 4).
- **Post-Texte mittellang:** erste Zeile als Aufhänger, dann ein Satz Gefühl, dann die Fakten mit Emojis, am Ende eine klare Aufforderung zur Nachricht. **Ohne Hashtags.** Spartacus wird geduzt, alle anderen Reisen gesiezt.

## 2b. Meta-Ads-Creatives (bewährter Kundenstil)
- Das Foto füllt die ganze Fläche.
- Oben steht ein kurzer, kräftiger Titel in zwei Zeilen, weiß mit dunkler Kontur. Die zweite Zeile steht in der Akzentfarbe der Reise (Spartacus komplett weiß).
- Darunter folgt eine Unterzeile mit Reisename und Datum.
- Unten sitzt eine dunkle, halbtransparente Preis-Pille mit weißem Rand: „ab X € · inkl. …“.
- Kein Button und kein CTA im Bild.
- **Jede Kampagne hat einen eigenen Look (`LOOKS` in `ads/render-preis.mjs`):**
  - Spartacus: Montserrat Black mit Navy-Kontur, Regenbogenlinie, weiße Preis-Pille mit Regenbogenrand
  - Schlager: Fredoka weiß mit Kontur und pinkem Akzent, Preis als pinker Kreis-Sticker
  - Karl May: Lederband oben mit Alfa Slab, Preis als gezackter Rost-Stern
  - Danzig: Nachtblau mit DM Serif und Champagner, Preis als goldenes Siegel
- Referenz: `ads/render-preis.mjs`.

## 2c. Titel-Regel
- Jeder Titel braucht eine klare inhaltliche Aussage, also was man bekommt oder erlebt („8 Tage Sonne, Drinks & Partys.“, „Anstoßen auf eine Woche Mittelmeer.“).
- Keine reinen Floskeln wie „Ankommen. Abschalten.“ oder „Cocktails mit Meerblick.“.
- Design offen und freundlich, aber **seriös**: für Ads bevorzugt **offizielle Fotos** von den Landingpages (Nutzungsrecht vorhanden), keine generischen Stockfotos.

## 3. Was der Kunde abgelehnt hat
- dünne, filigrane oder kursive Schriften (Instrument Serif u. ä.), Schwungschriften für Karl May
- zu billig oder KI-artig: zu viele Elemente, Pillen-Buttons überall, Emojis im Bild, Sprechblasen
- überladene Bilder, Mini-Schriften, schwere Schatten, Farbverläufe über Fotos
- immer derselbe Aufbau bei allen Posts
- **alte Posts nahezu 1:1 kopieren.** Die alten Posts dienen nur als Inspiration.
- **Oder-Fragen bei Karl May** (z. B. „Brice oder Klaws?“, „Tag oder Nacht?“)
- **Buttons/CTA im Bild bei Meta-Ads** („Jetzt anfragen“) – CTA kommt über den Meta-Button
- **Kommentar-Aufrufe im Bild** („kommentiere 1, 2 oder 3“). Wenn überhaupt, gehören sie in den Text.
- unklare Botschaften, bei denen man nicht sofort sieht, worum es geht

## 4. Bilder
- Bevorzugt die Fotos von den Landingpages (`organisch/src/web-*.jpg`).
- Ergänzend lizenzfreie Fotos von **Pexels** (`organisch/src/px-*.jpg`). Freigeschaltet ist nur images.pexels.com; die Suche läuft per Websuche, der Download über `images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg`.
- Fotonachweise in den Post-Text, nicht ins Bild:
  - Karl May: Robin Schart
  - Schlager: Philipp Kumbier
  - Danzig-Feuerwerk: Patryk Kosmider/stock.adobe.com
  - Costa Deliziosa: Costa Crociere
- Den Karl-May-Flyer mit „2026 / Im Tal des Todes“ nicht verwenden.

## 5. Offene Punkte auf den Landingpages (beim Kunden melden)
- **Spartacus:**
  - Der Einleitungstext nennt Málaga, die Tabelle Alicante und Marbella.
  - Die Tabelle ist mit „2026“ überschrieben.
  - Die Frühbucherfrist ist abgelaufen, aktueller Preis ab 1.349 €.
- **Schlager:** In der Kopfzeile steht „02.09.–09.09.2027“, der Rest der Seite nennt Oktober.
- **Karl May:** Bühnenplätze sind noch nicht bestätigt.

## 6. Logo und Grußposts (Stand 21.12.2026)
- **Logo:** `creatives/brand/logo/starshine-logo-transparent.png` (280 × 100, transparent, Original-Blau und goldene Sterne). `…-3x.png` ist die sauber hochgerechnete Fassung für scharfe Exporte. Nie neu zeichnen, nie verzerren. Es gibt keine größere Datei, eine Vektor-Version beim Kunden anfragen (OFFEN).
- **Logo im Bild:** oben mittig, ca. 300 px breit bei 1080 px Breite, ohne Feld, ohne Glow. Auf dunklem Grund das Blau nur minimal aufhellen (CSS `brightness(1.22)`), sonst unverändert. Dezenter dunkler Schatten dahinter, kein heller Hof.
- **Grußposts (Weihnachten, Silvester, Neujahr):** Foto bleibt unverändert, Titel in Great Vibes mit warmem Glow und deutlichem Wortabstand (`word-spacing`), Unterzeile Poppins Bold ca. 56 px mit weichem dunklem Verlauf dahinter, Website `starshine-emotions.com` unten (Poppins SemiBold 42 px, kräftiger Schatten, ca. 72 px über dem unteren Rand).
- **Licht:** Foto nicht nachschärfen und nicht stark abdunkeln. Das wirkt künstlich. Nur oben ein Verlauf für die Lesbarkeit des Titels, sonst minimal.
- **Export:** in doppelter Auflösung rendern und auf 1080 herunterskalieren (scharfe Schrift), JPG Qualität 95 ohne Farbunterabtastung. Nur die 1080er-Datei ausliefern, die 2160er nur auf Wunsch.
- **Vorlage:** `creatives/brand/logo/render-gruss-post-vorlage.mjs`. Hinweis: Die Pfade zu Schrift und Foto zeigen auf den Arbeitsordner der Session und müssen angepasst werden.
- **Wunschtexte** sind freie Formulierungen und vom Kunden gegenzulesen. Bei KI-Bildern die KI-Kennzeichnung in Meta prüfen.
