# MPHONE Service

Erstelle eine moderne, mobile-first One-Page-Web-App für meinen Handy-Reparaturservice "MPHONE Service" mit Hauptfokus auf iPhone-Reparaturen. Nutze das hochgeladene Logo im Header, im Hero-Bereich, im Ladebildschirm und als Favicon. Alle Texte auf Deutsch.

## DESIGN (passend zum Logo)

- Hintergrund: tiefes Schwarz (#000000 bis #05050A)

- Hauptfarben: Marineblau/Elektroblau (ca. #0A84FF bis #1E3CFF) und Lila/Violett (ca. #7B2FFF bis #B100FF). Weiß nur für Text.

- Alle wichtigen Elemente (Buttons, Icons, Rahmen, Fortschrittsbalken, Überschriften-Highlights) bekommen einen Blau-zu-Lila-Verlauf wie im Logo. Trennlinien laufen zu den Enden spitz aus.

- Dezenter Neon-Glow (Blau links, Lila rechts) hinter Karten, Buttons und Logo

- Glassmorphism-Karten (halbtransparent, Blur, feiner Verlauf-Rahmen)

- Animierter Hintergrund: weich fließende Blau-Lila-Lichtflächen und feine Partikel auf Schwarz

- Schrift: breite, technische Schrift für Überschriften (z. B. Orbitron, Exo 2 oder Rajdhani) mit großem Buchstabenabstand wie bei "S E R V I C E", Inter für Fließtext

- Stil: futuristisch, hochwertig, clean, wie ein Premium-Tech-Service

## ÜBER MEIN BUSINESS

Ich repariere Handys, vor allem iPhones. Mein Vorteil: faire Preise (günstiger als die Konkurrenz) bei besserem Service, also bestes Preis-Leistungs-Verhältnis. Bei jeder Reparatur ist der Kostenvoranschlag kostenlos und eine Handy-Reinigung verfügbar. Ton der Seite: ehrlich, nahbar, selbstbewusst. Slogan-Idee: "Bessere Qualität. Fairer Preis. Service, der den Unterschied macht."

## LEISTUNGEN (animierte Glas-Karten mit Icons)

- Display-Austausch (Qualitätsstufen: Soft OLED und Beste Qualität)

- Akku-/Batteriewechsel

- Einzelteile (Kamera, Ladebuchse, Lautsprecher, Mikrofon, Tasten usw.)

- Beschädigte Rückseite / Backglass-Austausch

- Professionelle Handy-Reinigung

## SEITENBEREICHE

1. **Hero:** Logo groß mit animiertem Verlauf, der durch das M fließt. Starker Slogan, Buttons "Preis anfragen" und "Direkt per WhatsApp schreiben".

2. **Preisanfrage-Konfigurator (Schritt für Schritt):**

   - iPhone-Modell wählen (iPhone 8 bis neueste Generation, als Karten oder Dropdown)

   - Reparaturart wählen (Display, Akku, Rückseite, Einzelteil, Sonstiges)

   - Bei Display: Qualität wählen (Soft OLED / Beste Qualität)

   - Optional: kurze Problembeschreibung

   - Button "Anfrage per WhatsApp senden": öffnet einen wa.me-Link mit vorausgefüllter Nachricht (Modell, Reparatur, Qualität, Beschreibung)

   - Fortschrittsbalken mit Verlauf und sanfte Übergänge zwischen den Schritten

3. **Vorher/Nachher-Galerie:** Interaktiver Slider (ziehen, um zwischen Vorher und Nachher zu wechseln) mit leuchtendem Verlauf-Griff. Beispiele für Display, Rückseite und Akku, Filter nach Reparaturart, Platzhalterbilder, die ich später austauschen kann.

4. **Warum MPHONE Service?:** Animierte Vorteile mit Zählern und Icons: faire Preise unter Konkurrenzniveau, kostenloser Kostenvoranschlag, Handy-Reinigung, beste Qualität (Soft OLED und Premium-Teile), schneller und persönlicher Service.

5. **Preisübersicht:** Karten oder Tabelle mit "ab-Preisen" je Modell und Reparatur (Platzhalterwerte, leicht anpassbar) und dem Hinweis "Kostenloser Kostenvoranschlag und Handy-Reinigung".

6. **Kundenbewertungen:** Karussell mit Sternen und Beispielrezensionen.

7. **FAQ:** Aufklappbare Fragen (Dauer, Garantie, Datenschutz, Unterschied Soft OLED vs. Beste Qualität).

8. **Kontakt & Standort:** WhatsApp-Button, Telefonnummer, Öffnungszeiten, Adresse mit eingebetteter Karte.

9. **Footer:** Logo, Kurzinfo, Links zu Impressum und Datenschutz und ganz unten, klein und dezent (kleine graue Schrift, eventuell mit Schloss-Symbol), ein Menüpunkt "Admin", der zum PIN-geschützten Admin-Bereich führt.

## COOLE FEATURES UND ANIMATIONEN

- Logo-Intro-Animation beim Laden

- Schwebender WhatsApp-Button mit Puls-Animation, immer sichtbar

- Scroll-Animationen (Fade-in, Slide-in, Parallax)

- Hover-Effekte: Verlauf wechselt von Blau zu Lila, Karten leuchten und heben sich leicht an

- Animierter Reparatur-Status-Tracker (Eingang, In Reparatur, Fertig) als Demo

- Garantie-Badge mit Glow-Effekt

- Cookie-Hinweis, Impressum und Datenschutz als Platzhalterseiten

## ADMIN-BEREICH (PIN-geschützt)

Erstelle einen Admin-Bereich unter /admin, mit dem ich die Seite selbst bearbeiten kann, ohne Code anzufassen. Der Zugang erfolgt über den kleinen "Admin"-Menüpunkt ganz unten im Footer. Das Design bleibt im Stil des Logos (schwarz, Marineblau-Lila-Verläufe, Glassmorphism).

**Zugang:**

- Beim Öffnen von /admin erscheint ein PIN-Screen mit Zifferntastatur (4-6 Stellen), im MPHONE-Stil mit Glow

- Der PIN wird NICHT im Frontend-Code gespeichert, sondern serverseitig geprüft (Lovable Cloud / Supabase Backend, z. B. über eine Edge Function, PIN nur als Hash)

- Nach 5 falschen Eingaben: 15 Minuten Sperre

- Nach erfolgreicher Eingabe bleibt die Sitzung aktiv, es gibt einen "Abmelden"-Button und eine automatische Abmeldung nach Inaktivität

- Im Admin kann ich den PIN ändern

**Was ich im Admin bearbeiten kann:**

1. **Preise:** Tabelle aller iPhone-Modelle und Reparaturarten (Display Soft OLED, Display Beste Qualität, Akku, Rückseite, Einzelteile) mit "ab-Preisen". Preise ändern, Modelle und Reparaturen hinzufügen, löschen oder ausblenden.

2. **Vorher/Nachher-Galerie:** Bilder hochladen, ersetzen und löschen, Reparaturart und Titel zuordnen, Reihenfolge ändern.

3. **Texte:** Slogan, Hero-Text, Vorteile, FAQ-Einträge, Öffnungszeiten, Adresse

4. **Kontakt:** WhatsApp-Nummer, Telefonnummer, Standort

5. **Bewertungen:** Kundenbewertungen hinzufügen, bearbeiten, löschen

6. **Aktionen / Banner:** Optionales Banner oben auf der Seite (z. B. "Diese Woche -10% auf Akkuwechsel")

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/58fe2ada-c7dd-4fae-9080-8ecab460f299).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
