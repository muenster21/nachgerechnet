---
description: Fertiges Hochkant-Video (62–70 s, Erzählerstimme aus dem Off), das etwas aus einer Serie, einem Film oder einem Videospiel in echt nachrechnet. Aufruf: /video <Serie|Film|Spiel> "<Frage>"
argument-hint: <Serie|Film|Spiel> "<Frage>"
---

Erzeuge ein Video für den Kanal nachrechner. Argumente: `$ARGUMENTS` (erstes Wort = Serie, Film oder Spiel, Rest = Frage). Wo unten „Serie“ steht, gilt dasselbe für Film und Spiel. Lies zuerst `UEBERGABE.md`, dann `STYLE_BIBLE.md` und `README.md`. Starte jedes Video in einer neuen Sitzung. Lege sofort `output/<slug>/STATUS.md` nach `scripts/STATUS.vorlage.md` an und aktualisiere es nach **jedem** Schritt (Stand, Entscheidungen des Nutzers mit Datum, freigegebener Text, Zahlen, IDs). Slug: kurz, klein, Bindestriche (z. B. `himym-wohnung`). Ausgabe in `output/<slug>/`.

Zielgruppe 18–34, Serien-, Film- und Gamingfans ohne Finanzwissen. Ton: locker, witzig, wie ein Kumpel, der zufällig BWL studiert. **Es gibt keine Erzählerfigur:** der Erzähler ist nur die Stimme; die Szene zeigt immer, worüber gerade gesprochen wird, mit den Serienfiguren als Darstellern.

## 1. Recherche → `output/<slug>/research.md`
Übergib die Recherche an den Agenten **`rechercheur`** (Serie, Frage, Slug). Nimm nur seine Zusammenfassung in diese Sitzung und lies `research.md` bei Bedarf gezielt. Die Regeln unten gelten für ihn und für Nachrecherchen.
- Serien-Fakten aus Fandom-Wikis mit Staffel/Folge (Film: Szene oder Minute; Spiel: Mission oder Kapitel und Spielversion). WebFetch auf Fandom liefert oft HTTP 402 → MediaWiki-API: `curl -sS -A "Mozilla/5.0" "https://<wiki>.fandom.com/api.php?action=parse&page=<Seite>&prop=wikitext&format=json&formatversion=2"`.
- Echte Daten: Mieten (Stadtteil + Jahr), Gehälter (BLS OES / Destatis), Inflation (BLS CPI-API), Wechselkurse (EZB-API). Seiten, die automatische Abrufe blocken (z. B. bls.gov), im eingebauten Browser lesen.
- Strikt trennen: **Serien-Fakt / echte Daten / Schätzung (mit Herleitung)**, jeweils mit Link und Stand. Nie Fakten oder Zahlen erfinden.

## 2. Skript → `scenes.json`, `script.md`, `hooks.txt`, `caption.txt` (Entwurf)
- Etwa 140–160 Wörter, gesprochene Sprache, kurze Sätze, Zahlen gerundet, Schätzungen benennen.
- Vorher festlegen und in `STATUS.md` eintragen:
  - die Testgruppe („Test A: Ergebnis vorne“ oder „Test B: Frage“, abwechselnd, bis je 3 Videos fertig sind),
  - den Suchsatz (Regel 15),
  - die Teilen-Zeile (Regel 6),
  - die Kommentar-Aufgabe für den Schluss (Regel 5).
- Aufbau (Regeln 2, 3, 5, 17, 18 in `UEBERGABE.md`):
  1. **Hook (0–2 s):** Der erste Satz nennt die Serie und spricht den Zuschauer an („du“, „dein“) oder holt die Rechnung nach Deutschland. Im Bild stehen Serie, Figur und überraschende Zahl, der Suchsatz als Titel. Optional ein kurzer Spruch mit belegtem Wortlaut (`SPRUECHE.md`). Test A nennt hier schon das Ergebnis, Test B nur Frage und Zahl.
  2. **Was die Serie zeigt.** Figuren tragen beim ersten Auftritt ein Namensschild „NAME · ROLLE“.
  3. **Rechnung in nummerierten Stufen, die sich steigern** („Posten 1 …“, „Tag 1 … ein Jahr“), jede mit einem konkreten, witzigen Bild. Bei 20–30 s kommt eine Zwischenzahl. Annahmen aussprechen. Die letzte Stufe holt die Zahl in den Alltag des Zuschauers.
  4. **Aufruf direkt vor der Endzahl,** mit Nutzen oder Ziel: „Folg mir, dann rechne ich als Nächstes <Serie A> oder <Serie B>.“ (zwei passende Serien aus dem Themenplan, Abschnitt 6a) oder „Nur 2 von 1.000 folgen mir. Hilf mir zu den 500.“
  5. **Endzahl mit Stempel.**
  6. **Kommentar-Aufgabe als letzter Satz:** „Jetzt du: <kleine Rechenaufgabe>?“, „<A> oder <B>?“ oder „Deine Serie war nicht dabei? Schreib sie in die Kommentare …“. Danach sofort Ende. `end2.mp3` nur noch für alte Videos.
- Länge: 62–70 s, sicher über 60 s. Jede Szene bringt eine neue Zahl oder Wendung.
- `caption.txt` gleich mitschreiben (Reihenfolge nach Regel 6), damit `skript-pruefer` sie prüft:
  1. „Schick das dem, der … 👇“
  2. Suchsatz
  3. Zahl mit Quelle
  4. „Ehrlich: <größte Annahme>“
  5. die Kommentar-Aufgabe mit 👇
  6. genau 5 Hashtags
  7. „Stimme KI-generiert“
- Anspielung auf die Erzählweise der Serie erlaubt, keine längeren Originalzitate.
- `hooks.txt`: 3 Hook-Varianten (mit oder ohne Spruch, Spruch immer mit Quelle), die vom Nutzer gewählte („GEWÄHLT“) kommt ins Video. Neue belegte Sprüche in `SPRUECHE.md` eintragen.
- `scenes.json`: pro Szene `id`, `text`, `highlights`, `type` (`location|fact|receipt|data|compare|map|verdict|end`) + Props; Vorlage: `src/demo/showcase.ts`. Mind. 5 verschiedene Szenentypen, spätestens alle 2–3 s neue Bewegung (Szene ≈ ein Satz). Figuren, Posen, Requisiten, Chips an Wörter koppeln (`at: "Wort"`).
- `script.md` mit Markierung, welche Szene zu welchem Satz gehört.

## 2b. Skript-Prüfung (Pflicht)
Agent **`skript-pruefer`** mit dem Slug starten. Jeden Fund beheben oder begründet verwerfen und bei größeren Änderungen erneut prüfen lassen. Danach den gesprochenen Text **dem Nutzer zur Freigabe zeigen**, außer er hat „ohne mich zu fragen“ gesagt. Ergebnis und Freigabe in `STATUS.md` eintragen.

## 3. Kontaktbogen (Pflicht, danach STOPP und dem Nutzer Skript + Bogen zeigen)
`node scripts/prepare.mjs <slug> --estimate` → `node scripts/stills.mjs <slug> --at 0.5,0.92`
Agent **`bild-pruefer`** mit dem Slug starten und seine Funde beheben. Zusätzlich selbst ehrlich gegen die Referenz prüfen (B10): bildfüllend? leere Flächen? Clipart-Wirkung? Text in der Sicherheitszone (oben 250, unten 400, rechts 150)? Zeigt jede Szene, wovon gesprochen wird? Jede Zahl gegen research.md. Mängel beheben, neu rendern.

## 4. Stimme (erst nach OK des Nutzers)
Details und IDs: `UEBERGABE.md` Abschnitt 4. Danach Transkript gegen Text abgleichen (Ziel 0 Abweichungen) und Flow-/Node-IDs, Dauer und Credits in `STATUS.md` eintragen.
Stimme: Voice-ID aus `config.json`, Modell `eleven_v4`, lebendig erzählt (Regieanweisungen wie [curious], [pause] im Feld `tts` je Szene; nur Tags und Satzzeichen ergänzen). Ohne API-Key über den verbundenen ElevenLabs-Connector: `creative_generate_speech` → MP3 laden → `creative_transcribe_audio` (eleven_scribe_v1) für Wort-Zeitstempel → `node scripts/prepare.mjs <slug> --words transcript-words.json --audio audio.mp3`.

## 5. Render
`node scripts/render.mjs <slug>`; Stichproben im fertigen Video vom Agenten **`bild-pruefer`** prüfen lassen und selbst Sync und Ton prüfen. `cover.png` erstellen. `caption.txt` aus Schritt 2 an den vertonten Text anpassen (Reihenfolge nach Regel 6; Hashtags: Serie, Figur, Thema, #serientok, #nachrechner). Beim Hochladen auf TikTok den Schalter „KI-generierte Inhalte“ einschalten (Regel 20). Für Shorts und Reels `video.mp4` ohne TikTok-Wasserzeichen nehmen (Regel 16).
Nach 48 h die Aufrufe in `STATUS.md` eintragen. Ab etwa 3.000 Aufrufen dem Nutzer 2–3 Varianten vorschlagen (Regel 19).

## 5b. Werbung prüfen (nur wenn die Affiliate-Pipeline vorhanden ist)
Pfad: `$NACHGERECHNET_AFFILIATE`, sonst `~/Desktop/Claude/Motion/affiliate-strategie/pipeline/affiliate.py`. Fehlt die Datei, diesen Schritt überspringen.
- `python3 <pfad> vorschlag <slug>`. Bei „Kein Programm passt“ oder einem nicht freigeschalteten Programm: Video ohne Werbung, weiter mit `check`.
- Passt ein freigeschaltetes Programm: **erst den Nutzer fragen**, ob das Video Werbung bekommt. Nur nach seinem OK `python3 <pfad> anwenden <slug> <programm>`. Nie von sich aus Werbung einbauen und nie Finanzprodukte (Bank, Depot, Kreditkarte) bewerben.
- Immer `python3 <pfad> check <slug>`. Bei „FEHLER“ beheben oder ohne Werbung posten. Die Upload-Checkliste aus der Ausgabe dem Nutzer zeigen.
- In `STATUS.md` eintragen: Werbung ja/nein, Programm, welche Caption-Datei hochgeladen wird (`caption.txt` oder `caption.werbung.txt`), Ergebnis von `check`.
- Affiliate-Links und Partnerdaten stehen nur in `output/` (nicht versioniert) und nie in Dateien, die committet werden.

## 6. Übergabe (Pflicht, auch wenn die Sitzung abbricht oder nur ein Teil fertig ist)
- `output/<slug>/STATUS.md` vollständig: Stand, alle Nutzerentscheidungen, freigegebener Text, Kernrechnung, Unsicherheiten, Prüfergebnisse, IDs, welche Datei hochgeladen wird, Sicherungen.
- `UEBERGABE.md`: Zeile in der Videotabelle (Abschnitt 7) anlegen oder aktualisieren. Neue Regeln oder Lehren des Nutzers in Abschnitt 2 bzw. 6 eintragen, neue Stolperfallen in Abschnitt 5, offene Punkte in Abschnitt 8. Stand-Datum anpassen.
- Committen und pushen.

## Abschluss
Kurze Liste der Serien-Fakten und Zahlen zum Gegenchecken (mit Quelle).
