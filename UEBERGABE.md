# Übergabe: nachgerechnet

**Diese Datei ist das Gedächtnis des Projekts.** Jede neue Sitzung liest sie zuerst. Wer etwas entscheidet, ändert oder fertigstellt, trägt es hier ein, bevor die Sitzung endet. So bleiben Regeln, Stimme, Look und Stand gleich, auch wenn eine Sitzung nichts vom Verlauf früherer Sitzungen weiß.

Stand: 10.12.2026

Zusammenspiel der Dateien:
- `CLAUDE.md`: Kurzregeln (werden automatisch geladen)
- `UEBERGABE.md`: alles Wichtige im Detail
- `STYLE_BIBLE.md`: Look
- `output/<slug>/STATUS.md`: Stand und Entscheidungen je Video

---

## 1. Kanal
- TikTok, deutsch, Marke **„nachrechner“**, Konto **@nachrechner** (umbenannt am 01.12.2026; vorher @allwissendde, Marke „nachgerechnet“ war belegt). `config.json` → `channel_name` ist die einzige Quelle für Wasserzeichen und Endcard. Hashtag in neuen Captions: **#nachrechner**. Bereits gepostete Videos bleiben unverändert. Der Projektordner heißt weiter `nachgerechnet`.
- Idee: Ein Video rechnet etwas aus einer Serie, einem Film oder einem Videospiel nach und prüft, ob es in echt möglich wäre. **Sortiment seit 07.12. (Nutzer): alles, was man in echt nachrechnen kann**, also Serien, Filme und Games gleichberechtigt. Wo in diesen Regeln „Serie“ steht, gilt dasselbe für Film und Spiel: Titel statt Serienname, Szene oder Minute statt Staffel/Folge, beim Spiel Mission oder Kapitel und der Spielstand (Version/Patch). Zielgruppe 18–34, Serien-, Film- und Gamingfans ohne Finanzwissen. Der Ton ist locker, wie ein Kumpel, der zufällig BWL studiert.
- **Bio (seit 07.12. abends, Claude hat sie auf Wunsch des Nutzers in TikTok unter „Profil bearbeiten“ geändert, höchstens 80 Zeichen, TikTok zählt Emojis doppelt):** „Serien, Filme & Games in echt nachgerechnet 🧮 / Wünsch dir was 👇 / Ziel: 180/500“ (drei Zeilen, 78/80; Zähler am 09.12. von 175 auf 180 gesetzt, etwa wöchentlich anpassen). Davor am selben Tag: „Serien in echt nachgerechnet 🧮 / Schreib mir deine Serie 👇 / Ziel: 174/500“. Die Bio setzen: Textarea fokussieren, Cursor ans Ende, mit echten Tasten löschen und tippen (Backspace/Typing über das Browser-Tool), dann „Speichern“. Achtung (09.12.): Nur per JavaScript gesetzt (nativer `value`-Setter plus `input`-Event) wurde der neue Text beim Speichern NICHT übernommen. Nach dem Speichern zeigt TikTok die neue Bio erst nach einigen Sekunden. Vorheriger Vorschlag: „Serien in echt nachgerechnet: Geld, Physik, Recht 🧮 Schreib mir, was ich prüfen soll!“ Alter Vorschlag: „Wäre das in echt möglich? Ich rechne es nach 🧮 …“. Später evtl. Promis, Alltag.

## 2. Feste Regeln des Nutzers (nicht ohne Rückfrage ändern)
1. **Mehrwert:** Jedes Thema rechnet etwas nach, das die Serie **nicht** selbst auflöst (Realismus-Check, Physik, Recht, echte Preise). Ideen aus Kommentaren aufgreifen und verkomplizierende Teile bewusst weglassen (das im Video sagen).
2. **Einstieg (neu seit 10.12., Nutzer: „alle übernehmen“, ersetzt die Hook-Regel vom 07.12.):** Grund: Seit der Regel vom 07.12. blieben nach 5 s nur noch 28–30 % (vorher ~50 %), Analyse 10.12. in Abschnitt 6.
   - **Erster Satz = ein Bild aus dem Leben der Figur in höchstens 8 Wörtern, dann sofort die Frage.** Vorbilder sind die Treffer: „Fünfzehn Staffeln Monster jagen. Kein Gehalt, keine Krankenversicherung. Wie bezahlen Sam und Dean das eigentlich?“ (60K), „Strandhaus in Malibu, Bourbon am Mittag. Was kostet Charlie Harpers Leben pro Jahr?“ (33K), „Zwei Jahre Knast.“ (4,5K). Die Frage soll ein „Warte, was?“ auslösen.
   - **Kein Etikett vorne:** nicht „<Serie> in echt:“, „Schöne Bescherung: …“ oder „…, in echt gerechnet:“. Der Serienname steht im Bild und in der Caption; gesprochen fällt der Name der Figur, die Serie gern im zweiten Satz.
   - **Keine Zahlenkette am Anfang:** In den ersten 5 s höchstens eine Zahl gesprochen, und nur, wenn sie überrascht (Minecraft: „In echt wiegt jeder Diamant 391 Kilo“). Keine Wenn-dann-Sätze („Ist Ruby Engländerin, kostet sie …“).
   - **„du“ und „in Deutschland“** sind nicht mehr Pflicht im ersten Satz. Den Zuschauer holt die letzte Stufe in seinen Alltag (Regel 17).
   - Ein Serienspruch ist optional: nur wenn er die Serie in unter 1 s verrät und sein deutscher Wortlaut in `SPRUECHE.md` belegt ist; dann 2–3 Vorschläge machen. Markus spricht ihn in seiner normalen Stimme, echte Sprecher werden nicht nachgeahmt; Akzent-Tags wie `[French accent]` funktionieren bei Markus nicht (getestet 01.12.). Keine schockierten Fragen.
   - Aussprache prüfen: Markus liest Fremdwörter oft falsch. Dann im Feld `tts` lautschriftlich schreiben (z. B. „Akkio“ für „Accio“), im Text und Bild bleibt die richtige Schreibweise; im Transkript das Wort vor `prepare` zurück auf die Schreibweise im Text setzen.
3. **Antwort und Urteil am Ende.** Der Test „Ergebnis vorne“ gegen „Frage“ (ab 07.12.) ist **am 10.12. beendet**: Mit der neuen Einstiegsregel gilt „Frage vorne, Antwort am Ende“ (bisher A = 1, B = 2 Videos, beide Gruppen mit dem alten Etikett-Einstieg, also nicht aussagekräftig). Der Hook verrät die Endzahl weder im Text noch auf Chips. **Jedes Video bekommt bei 20–30 s eine Zwischenzahl oder Wendung** („Und wir sind erst bei der Miete“), möglichst mit mitlaufendem Kassenbon oder Zähler.
4. **Länge:** immer über 1 Minute, **Ziel 62–70 s wird streng eingehalten** (Nutzer 07.12.: die letzten Videos hatten 76–82 s; bei 60 s sind nur noch 7–9 % dabei). Text etwa 140–160 Wörter. Mitte straff: jede Szene bringt eine neue Zahl oder Wendung, nicht nur neue Bewegung.
5. **Ende (Nutzer 07.12., ersetzt den festen Schlusssatz; am selben Tag nach der Vorbild-Analyse 6c neu geordnet):** Die Urteils-Szene hat drei kurze Teile, zusammen etwa 8 s, mit dem Urteil zusammen vertont. Danach sofort Schluss, kein Abspann.
   1. **Aufruf direkt vor der Endzahl.** So hören ihn alle, die aufs Ergebnis warten. Vorbild ist @anigents (871.000 Aufrufe): „… also seid so gut und macht die 40K voll. Quagmire ist hiermit verurteilt zu 835 Jahren Haft.“ Der Aufruf nennt einen Nutzen oder ein Ziel. Muster: „Folg mir, dann rechne ich als Nächstes <Serie A> oder <Serie B>.“ (Serien aus Kommentarwünschen oder dem Themenplan) oder ehrlich mit Ziel: „Nur 2 von 1.000 Zuschauern folgen mir. Hilf mir zu den 500.“ Im Bild läuft ab hier die Folgen-Einblendung mit Follower-Ziel (z. B. „🧮 174/500“, Zahl beim Rendern aktuell eintragen).
   2. **Endzahl mit Stempel**, also das Urteil.
   3. **Letzter Satz: eine Aufgabe für die Kommentare**, die man mit einem Wort oder einer Zahl beantwortet. Sie steht groß im Bild („JETZT DU: …? 👇“). Seit 10.12. nicht mehr in der Caption (Caption kurz, Regel 6). Drei Muster:
      - Kleine Rechenaufgabe: „Jetzt du: <Aufgabe>?“. Die Lösung steht in `research.md`. Vorbild Oma-Prozent: 705 Kommentare, 69.000 Mal gespeichert.
      - Entweder-oder: „<A> oder <B>?“. Vorbild BMW: „Upgrade oder Downgrade?“.
      - Wunsch mit Belohnung: „Deine Serie war nicht dabei? Schreib sie in die Kommentare, vielleicht rechne ich sie als Nächstes.“ Vorbild Nachnamen Teil 3: 1.098 Kommentare.
   Eine Entweder-oder-Frage nur einmal pro Schluss verwenden. `output/_snippets/end2.mp3` nur noch für alte Videos. Die kleine Serienmarke am Anfang („Rechnung Nr. 24 · …“) entfällt seit 10.12. (ein Textelement zu viel im Einstieg, Regel 22).
6. **Keine Musik** (außer auf Wunsch, dann in der App, −6 dB seit 16.12., unter 60 s). **Caption kurz wie früher (Nutzer 10.12.: „wieder so kurz wie vorher“, ersetzt die lange Caption vom 07.12.):**
   1. Der Einstiegssatz mit der Frage und 1–2 Emojis, z. B. „Wie bezahlen Sam und Dean den Roadtrip? 🚗“ oder „Strandhaus in Malibu? Was kostet eigentlich Charlie Harpers Leben? 💸“. Die Frage enthält den Suchsatz (Regel 15). Kein Ergebnis, keine Quellen, kein „Schick das dem …“, kein „Ehrlich: …“.
   2. **Genau 5 spezifische Hashtags** (Serie, Figur, Thema, #serientok, #nachrechner; bei Filmen #filmtok; TikTok erlaubt höchstens 5).
   3. „Stimme KI-generiert“.
   Quellen und Annahmen stehen in `research.md`; wer in den Kommentaren nachfragt, bekommt sie als Antwort. Für YouTube und Instagram dieselbe kurze Caption.
7. **Freigaben:** Den Text vor dem Vertonen freigeben lassen, den Kontaktbogen vor dem finalen Render. Nur wenn der Nutzer ausdrücklich „ohne mich zu fragen“ sagt, autonom arbeiten.
8. **Logik vor dem Vertonen prüfen** (Agent `skript-pruefer`). Grund: Das GoT-Video brauchte drei Fassungen.
9. **Nach jedem Schritt committen und pushen** (Branch `feat/style-bible-und-pipeline`). API-Keys und Referenzvideo kommen nie ins Repo. Die private E-Mail-Adresse des Nutzers wird nie verwendet.
11. **Zeitlos plus Anlass** (Entscheidung 26.11.2026, erweitert 07.12.): Serien, die bis heute viel geschaut werden, bevorzugt mit Anlass (neue Staffel, Finale, TV-Ausstrahlung, Jahreszeit, Weihnachten). Keine Serien, deren Hype vorbei ist (deshalb wurden Prison Break und Haus des Geldes 2 verworfen), und keine reinen Hype-Serien ohne Geldfrage. Seit 07.12. abends gehören **Filme und Videospiele gleichberechtigt** dazu (Nutzer: „alles, was man so in echt rechnen kann“). Auch hier gilt: bekannt und bis heute gespielt oder geschaut, am besten mit Anlass (TV-Ausstrahlung, Release, Update, Jahreszeit). **Seit 10.12. (Analyse):** Am besten laufen Fragen nach dem **Leben und Geld einer Figur** („Wie bezahlen sie das?“, „Was kostet sein Leben?“, „Reicht sein Gehalt?“, „Wie lange in den Knast?“). Gegenstände umrechnen (Lichter, Tassen, Diamanten, Ziegen, Galeonen, Tasche) lief schwach. **Videospiele sind vorerst pausiert** (Minecraft 257, GTA 707 Aufrufe).
12. **Eine überraschende Zahl, nicht mehrere** (geändert 10.12.): Im ersten Bild stehen anfangs nur der kurze Titel (höchstens 5 Wörter, z. B. „WER ZAHLT DEN ROADTRIP?“) und die Figur. Eine Zahl kommt frühestens nach 1,5 s dazu, und nur eine. Sie muss überraschen oder einen Vergleich andeuten, ein reiner Preis reicht nicht.
13. Fremde, unversionierte Ordner im Projekt (`design-lab/`, `fonts/`, `nachgerechnet/`, `previews/`, `render.py`, `serien-video/`, `templates/`, `topics.json`) nicht anfassen.
14. **Rechnungen im Bild müssen wörtlich stimmen** (Nutzer 26.11., nach Fehler „100 × 4.000 $ = 366.000 €“ auf der Karte): Umrechnungen immer mit sichtbarem Dollar-Schritt.
15. **Suchsatz** (geändert 10.12.): Der Satz, den Leute suchen (Autovervollständigung der TikTok-Suche, z. B. „Was verdient Charlie Harper“), steckt in der gesprochenen Frage und in der Caption-Frage. Der Titel im Bild ist eine Kurzform mit höchstens 5 Wörtern („WAS KOSTET CHARLIES LEBEN?“).
16. **Auch auf YouTube Shorts und Instagram Reels** (Nutzer 07.12.): jedes Video zusätzlich als Originaldatei `video.mp4` (ohne TikTok-Wasserzeichen) mit eigener Caption, auf Instagram höchstens 5 Hashtags. Aufwand höchstens etwa 10 Minuten pro Video. TikTok bleibt Hauptkanal. Nach 4–6 Wochen Follower pro 1.000 Aufrufe je Plattform vergleichen.

Regeln 17–21 kamen am 07.12. dazu. Der Nutzer wollte beim Rechnen bleiben und alles übernehmen, was die erfolgreichen Kanäle machen (Belege in 6c).

17. **Mittelteil als Kette offener Fragen** (geändert 10.12., Vorbild vom Nutzer gespeichert: @theseomethod „Open and close loops“, https://www.tiktok.com/@theseomethod/video/7717472526707838221): Jeder Satz beantwortet die letzte Frage und wirft sofort eine neue auf („Mein Bruder war zwei Tage verschwunden.“ → „Wir fanden sein Auto am Flughafen.“ → „Er hatte ein One-Way-Ticket nach Vegas.“). Die Rechnung steigert sich weiter in Schritten, aber **ohne „Stufe eins: … Stufe zwei: …“**. Jeder Schritt endet mit einem Haken: „Und das ist noch der billige Teil.“, „Aber da gibt es ein Problem.“, „Nur: Woher kommt das Geld?“. Jeder Schritt bekommt ein konkretes, witziges Bild. Der letzte Schritt holt die Zahl in den Alltag des Zuschauers, z. B. „Das sind 37 Jahre deiner Miete.“ Die Zwischenzahl bei 20–30 s (Regel 3) ist einer dieser Schritte.
18. **Namensschild für Figuren:** Jede Figur bekommt beim ersten Auftritt ein Schild „NAME · ROLLE“ (z. B. „CHARLIE · JINGLE-AUTOR“). Seit 10.12.: nie gleichzeitig mit einem Zahlen-Chip neu ins Bild; in der ersten Szene erst ab etwa 1,5 s oder erst in der zweiten Szene.
19. **Treffer sofort ausbauen:** Holt ein Video innerhalb von 48 h mehr als etwa 3.000 Aufrufe (das Dreifache unseres Durchschnitts), dann folgen binnen 72 h 2–3 Varianten derselben Frage, mit anderen Serien oder als „Teil 2“. Jede Variante ist ein vollständiges Video, die Auflösung kommt nie erst im nächsten Teil.
   - So machen es die Vorbilder: BMW → Audi 229.000, Mercedes 116.000, Porsche 53.000; Oma-Prozent → Rabatt, Großpackung, Wechselgeld; Nachnamen Teil 2–4.
   - Teile ohne vorherigen Treffer bringen wenig (Puzzle-Reihe: 2.000–3.000).
   - Diese Regel ergänzt das Folgevideo zur häufigsten Kommentarfrage (6a).
20. **KI-Kennzeichnung beim Hochladen:** In TikTok den Schalter „KI-generierte Inhalte“ einschalten, der Hinweis in der Caption bleibt. Der BMW-Hit (855.000 Aufrufe) trägt dieses Label, ein Reichweitennachteil ist also nicht zu sehen.
21. **Bio mit Versprechen, Aufforderung und Follower-Ziel:** Vorbilder sind „Schneller als jeder Rechner? Antwort → Kommis 👇“ (Oma), „Folgen nicht vergessen!“ (alltagsbauplan) und ein Zähler „1552/2000“ (snifftory). Die Bio steht in Abschnitt 1; Claude darf sie in TikTok Studio selbst ändern (Nutzer 07.12.). Den Zähler etwa einmal pro Woche anpassen, passend zum Ziel im Aufruf (Regel 5).
22. **Ruhiges Bild: man weiß immer, wo man hinschauen soll** (Nutzer 10.12.: „zu viele Zahlen auf einmal, zu viele Textboxen“):
    - Neben den Untertiteln höchstens **zwei** Textelemente gleichzeitig (z. B. Titel und ein Chip, oder Chip und Namensschild).
    - Höchstens **eine Zahl** gleichzeitig im Bild. Ausnahme: Kassenbon, der Zeile für Zeile wächst, höchstens 3 Zeilen plus Summe.
    - Höchstens **ein Chip pro Szene** (Chips haben kein `until` und würden sich stapeln). Rechnungen wie „3 × 20.620 £ = 61.860 £“ als eigene Fakt-Szene statt als Unterzeile unter einer anderen Zahl.
    - Die Zahl im Bild ist die, die gerade gesprochen wird. Nebenrechnungen und Quellen gehören nicht ins Bild.
    - `bild-pruefer` zählt das in jedem Standbild nach.

## 3. Ablauf eines Videos (`/video <Serie> "<Frage>"`)
Jedes Video in einer **neuen Sitzung** starten. Das spart Kontext, und die Sitzung liest nur diese Datei.

1. **Recherche**: Agent `rechercheur` schreibt `output/<slug>/research.md`.
2. **Skript**: `scenes.json`, `script.md`, `hooks.txt` → Agent `skript-pruefer` → Fehler beheben → **Text dem Nutzer zur Freigabe zeigen**.
3. **Kontaktbogen**: `node scripts/prepare.mjs <slug> --estimate` → `node scripts/stills.mjs <slug> --at 0.5,0.92` → Agent `bild-pruefer` → beheben → Bogen zeigen.
4. **Stimme** (erst nach OK) über den ElevenLabs-Connector, siehe Abschnitt 4.
5. **Render**: `node scripts/prepare.mjs <slug> --words transcript-words.json --audio audio.mp3` → `node scripts/render.mjs <slug>` → `bild-pruefer` mit Stichproben → `cover.png` und `caption.txt` erstellen.
6. **Übergabe**: `output/<slug>/STATUS.md` fertig ausfüllen und die Videotabelle unten (Abschnitt 7) ergänzen. Danach committen und pushen.

## 4. Stimme (ElevenLabs-Connector, kein API-Key nötig)
- Sprecher **Markus**, `voice_id IeQubAjK1ujbppIdhJw4`, Modell **`eleven_v4`**, `generations_count 1`. Die Werte stehen auch in `config.json`.
- Werkzeuge per ToolSearch laden: `creative_generate_speech` (gibt `flow_id` und Node-ID zurück) → `creative_get_flow_run_status` (liefert `content_url`; zum Warten `sleep 60` im Hintergrund) → MP3 per curl als `audio.mp3` speichern → `creative_transcribe_audio` (Modell `eleven_scribe_v1`, `connect_from` = Speech-Node-ID) → `words_download_url` per curl als `transcript-words.json` speichern.
- Regieanweisungen im Text: Tonfall-Tags wie `[excited]` vor dem Spruch, `[curious]`, `[pause]`. Sonst nur Satzzeichen ergänzen, keine Wörter ändern.
- Kosten: etwa 1.450 Credits für 83 s. Neue Vertonung nur nach Textfreigabe.
- **Teile austauschen ohne komplette Neuvertonung:** Den neuen Satz einzeln vertonen (Snippets liegen in `output/_snippets/`: `hook-*`, `q-*`, `end2`), mit ffmpeg einsetzen und die Zeitstempel in `transcript-words.json` verschieben. Alte Dateien als `*.v1.*`, `*.v2.*` usw. sichern.
- Nach der Transkription: Wörter mit dem Text abgleichen (Ziel 0 Abweichungen). `at`-Wörter in `scenes.json` müssen genau einem gesprochenen Wort entsprechen.

## 5. Technik (Kurzfassung, Details in README.md)
- **Proportionen (Nutzer 26.11.):** Figuren nie größer als Bett, Schrank, Auto, Haus. Wohnung: Figur h ≈ 680–720, Bett s ≈ 1,45, Anzugschrank s ≈ 1,0. Häuser nie auf die Straße stellen; Straßenszenen mit großen Figuren vermeiden.
- Remotion (React), 1080×1920, 30 fps. Sicherheitszone: oben 250, unten 400, rechts 150 px.
- Szenentypen: location, fact, receipt, data, compare, map, verdict, end. Mindestens 5 verschiedene pro Video, etwa alle 2–3 s eine neue Bewegung.
- Stage: `actors` (who, x, y, h, enter, keys[at, pose, expr], flip) und `items` (asset, x, y, s, at, anim, props, move{to, at, dur}). Chips: {text, at, top, left, size, color, fg}.
- Figuren: `src/characters/looks.ts`. Requisiten: `src/assets/*.tsx` und `registry.ts`. Orte: `src/scenes/locations.tsx`. Serienfarben: `styles/<serie>.json`.
- **Posten über TikTok Studio (04.12.):** Claude in Chrome, `tiktok.com/tiktokstudio/upload`. Der Datei-Upload im Browser geht nur bis 10 MB, darum eine Upload-Kopie erzeugen: `ffmpeg -i video.mp4 -c:v libx265 -b:v 850k -maxrate 1200k -bufsize 2400k -tag:v hvc1 -c:a aac -b:a 96k -movflags +faststart upload.mp4` (Qualität praktisch gleich). Sound im Studio-Editor unter „Sounds“ wählen (gespeicherte Sounds unter „Favoriten“), Lautstärke **−6 dB** (Nutzer 16.12.: −20 dB „viel zu leise“), Ein-/Ausblenden 0/2 s. **Beschreibung nur per Tastatur tippen** (nicht per Skript einsetzen: dann zählt TikTok die Zeichen nicht und das Feld gerät durcheinander; am Ende hilft nur Seite neu laden und „Verwerfen“). Bei offener Hashtag-Liste den Vorschlag anklicken, dann erst Enter. Der Schalter „KI-generierter Inhalt“ steht unter „Mehr anzeigen“; beim Einschalten kommt ein Hinweisfenster, dort „Aktivieren“ klicken. In der Vorschau steht danach weiter „Original-Sound“, das ist normal. Kommerzielle Sounds sind oft nur 60 s lang und lassen sich nicht doppelt einsetzen (nur Sounds aus „Unbegrenzt“); bei längeren Videos dann am Ende 2 s ausblenden. Cover über „Cover bearbeiten → Cover hochladen“ (`cover.png`). Musik nur, wenn der Nutzer sie ausdrücklich will (Regel 6). Bisher wollte er bei Film- und Spielvideos jeweils den passenden Sound (Friends, Maxton Hall, Bescherung, Minecraft): vor dem Posten fragen, ob ein Sound dazu soll. Nach dem Posten lässt sich kein Sound mehr hinzufügen, nur löschen und neu hochladen. **Caption beim Posten (Nutzer 04.12., seit 07.12. ersetzt durch die Reihenfolge in Regel 6):** kurz wie die bisherigen Posts, also Hook-Satz plus Frage, Emoji, 5 Hashtags, **ohne Ergebnis** (das verrät sonst das Ende). Die lange Fassung mit Quellen bleibt als `caption.lang.txt` im Ordner. Caption eines geposteten Videos ändern: in TikTok Studio unter Beiträge auf den Stift klicken (geht nur einmal am Tag und nur in den ersten 7 Tagen; danach steht das Video kurz auf „Wird überprüft“). Am 10.12. so die Captions von Bescherung, Minecraft und Oxford gekürzt (lange Fassung als `caption.lang.txt` im Ordner). **Uhrzeit (seit 10.12.):** zwischen 17 und 21 Uhr posten (Treffer kamen 11:42, 20:17, 20:55; Bescherung 22:39 und Minecraft 22:15 liefen schwach). Ist ein Video später fertig, in TikTok Studio planen (Zeitplan → Datum/Uhrzeit). Ablauf 11.12.: Beim ersten Klick auf „Zeitplan“ fragt TikTok einmal „Erlauben, dass dein Video für eine geplante Veröffentlichung gespeichert wird?“ (Zustimmung des Nutzers nötig, am 11.12. erteilt). Erst „Planen“ klicken, wenn die „Kurze Inhaltsprüfung“ fertig ist; vorher kommt ein Fenster mit „Jetzt veröffentlichen“, dort abbrechen. Die Prüfung kann mit „Es ist etwas schiefgelaufen“ abbrechen, dann „Erneut versuchen“ (dauert etwa 10 Minuten). In der Beitragsliste steht danach erst „Verarbeitung läuft“, nach 2–3 Minuten das geplante Datum. **Song ab Sekunde X im Studio-Editor:** Sound hinzufügen, Abspielkopf auf X stellen, den linken Rand des Sound-Clips (`BaseClip__leftTrimHandler`, ganz links am Clip) bis zum Abspielkopf ziehen (rastet ein), den Clip an den Anfang schieben, rechten Rand bis Videoende ziehen.
- Bausteine seit 04.12. (Friends): Figuren rachel, ross, joey, chandler, monica, phoebe, gunther; Frisur `spiky`; Feld `apron` (Schürze) in `looks.ts`; Requisiten `mug` und `mugpile`; Orte `centralperk` (Sofa) und `centralperkbar` (Theke, Tafel ohne Preise, Schild nur „CAFÉ“). Compare-Szene kann `chips` haben; Urteil-Unterzeile `sub` darf mit `\n` mehrzeilig sein. Figuren mit `layer: "behind"` stehen hinter Sofa oder Theke.
- Bausteine seit 06.12. (Maxton Hall): Figuren ruby, james (Schuluniform ohne Wappen), angus; Orte `bellhouse` (Flur mit Treppe und Liftschiene) und `maxtonhall` (Schloss-Internat außen, ohne Schild); Requisiten `stairlift` (Prop `broken` = Schild „DEFEKT“), `wheelchair` (Ebene fore) + `wheelchairback` (Ebene mid), gleiche x/y, s = Figurenhöhe/620, Figur-Fußpunkt 30·s über dem Boden; Icon `lift` für Punkte- und Vergleichsszene. Vergleichsszene hat jetzt `xL`, `xR`, `vsY` (Spalten weg vom rechten Rand rücken). Untertitel liegen bei y ≈ 1290–1530: Kinn der Figuren darüber halten (Fußpunkt − 0,68·h·heightScale < 1290).
- Bausteine seit 07.12. (Schöne Bescherung): Figuren clark, ellen; Ort `griswold` (Haus mit 25.000-Lämpchen-Optik, Schnee) mit Szenenfeldern `lightsOn`/`lightsOff` (Stichwort, Lichter flackern an bzw. gehen aus); Requisit `fusebox` (Prop `tripAt` = Stichwort, ein B16-Schalter fliegt raus); Icon `bulb` für Punkte- und Vergleichsszene. **Neue Regel-Bausteine:** Namensschild über `tags` [{name, role, at, top, left}] in location- und data-Szenen (Regel 18); data-Szenen können eine `stage` als Hintergrund haben; Punkte `dots.cell`/`dots.y0`; Balken `barsTop`/`barH`; Urteil mit `follow` {at, text, goal} (große Folgen-Karte mit Ziel-Balken, nach dem Stempel kleines Abzeichen) und `task` {at, text, top} (Karte „JETZT DU“ mit 👇); Serienmarke über `mark` {text, until, top} oben in scenes.json (Nutzer 07.12.: vorerst **keine** Marke verwenden).
- **Stimme zu lang (07.12.):** Markus sprach bei Bescherung nur 2,07 Wörter/s (74,8 s statt geschätzt 66,8 s). Lösung ohne Neuvertonung: `ffmpeg -i audio.raw.mp3 -af atempo=1.10 audio.mp3` und alle Zeitstempel in `transcript-words.json` durch 1,10 teilen. Zahlen, die in `tts` ausgeschrieben sind („null Komma 34“), im Transkript zu einem Wort zusammenfassen („0,34“), sonst verschiebt `prepare.mjs` den Abgleich (106 statt 0 Abweichungen).
- Ein Kassenbon mit Zeilen und Summenstrich sieht wie eine Addition aus. Stufen, die sich nicht addieren (Abend, Woche, Saison), als Balken zeigen.
- Bekannte Stolperfallen: Unterzeile des Urteils bei `top: 890` (sonst überdeckt sie den Stempel); Startnummern mit dem Prop `flip` gegen Spiegelung schützen; lange Kassenbonzeilen laufen über; in zsh Globs quotieren (`--include='*.ts'`).
- `output/` ist per `.gitignore` ausgeschlossen (große Videos, Audio). **Darum stehen Stand und Entscheidungen jedes Videos in `output/<slug>/STATUS.md` und zusätzlich kurz in Abschnitt 7.** Das Repo ist öffentlich: keine privaten Daten in versionierte Dateien.

## 6. Was wir gelernt haben
- **Analyse 19.11.:** Etwa 50 % springen in den ersten 5 s ab, kaum Follower.
- **Analyse 23.11.:**
  - Mit Ergebnis-Hook blieben nach 5 s noch 59–63 %.
  - Supernatural 1 hatte 52K Aufrufe, Charlie 30K, Breaking Bad 4,1K, Supernatural 2 3,1K.
  - Kanal: 134 Follower, 98,8K Aufrufe in 7 Tagen, 735 Profilaufrufe.
  - Die Mitte verliert stark (bei 30 s sind noch 30–35 % dabei), nur 3 % sehen bis zum Ende.
- **Analyse 26.11.** (7 Tage: 108K Aufrufe, davon ~66K allein am 19.11.; 149 Follower, seit 23.11. nur +15):

  | Video | Aufrufe | nach 2 s | nach 5 s | nach 30 s | Ø Sehdauer | ganz gesehen | neue Follower |
  |---|---|---|---|---|---|---|---|
  | Roadtrip (Referenz) | 53K | – | ~50 % | – | 32,4 s | 6,5 % | 107 |
  | SN Knast | 3,9K | – | 63 % (23.11.) | – | 24,0 s | 2,8 % | 6 |
  | Penny | 1,3K | 68 % | 47 % | 28 % | 21,8 s | 3,6 % | 2 |
  | Professor | 1,3K | 60 % | 44 % | 26 % | 19,2 s | 3,1 % | 2 |
  | Squid Game | 0,7K | 67 % | 53 % | 26 % | 19,3 s | 2,5 % | 1 |
  | GoT | 0,7K | 62 % | **31 %** | 12 % | 11,7 s | 1,7 % | 1 |

  Folgerungen:
  - Der 19.11. war ein Ausreißer; 1K Aufrufe sind der normale Sockel.
  - Neue Videos werden kürzer angesehen (19–22 s statt 32 s).
  - Frage-Hooks ohne sichtbare Zahl halten nach 5 s schlechter als die Ergebnis-Hooks vom 23.11. (44–53 % statt 59–63 %).
  - Beim GoT-Video brach der Einstieg ein: „So viele Ziegen?!“ ohne Zahl im Bild, Tippfehler „Ziehen“ in der Caption, Thema ohne Fanbase-Bezug für Nicht-Kenner.
  - Vier Videos in drei Tagen.
- **Analyse 01.12.** (7 Tage: 11,2K Aufrufe, 68 Profilaufrufe; seit 26.11. nichts Neues gepostet):
  - Barney (Suit up): 1,3K Aufrufe, Ø 16,7 s, 2,8 % ganz gesehen, 1 Follower. Suchanfrage „how i met your mother suits“.
  - GTA VI: 674 Aufrufe, Ø 15,4 s, 2,4 % ganz gesehen, 0 Follower. Spiele ziehen beim Publikum weniger als Serien.
  - Kommentar-Antworten laufen besser: Knast (Antwort auf @olli) 4,1K, Penny (Antwort auf @bjoernroggenkamp) 1,8K und wächst weiter. Suchanfragen „tbbt penny“, „haus des geldes professor“.
  - Wünsche in Kommentaren: „rosenheimcops“, „TBBT bitte“ (erledigt), Roadtrip: „Kreditkartenbetrug“, „vom Billard spielen“, „Lotto gewonnen“. Charlie: „danach macht er Kindermusik“.
- **Analyse 07.12.** (7 Tage: 12,1K Aufrufe (−24 %), 59 Profilaufrufe, 174 Follower (+21); 96 % „Für dich“; Publikum 25–44 J. = 70 %, DE 67 %, AT 12 %):

  | Video | Aufrufe | Likes | nach 2 s | nach 5 s | nach 30 s | nach 60 s | Ø Sehdauer | ganz gesehen | neue Follower |
  |---|---|---|---|---|---|---|---|---|---|
  | Maxton Hall (1 Tag) | 2.454 | 226 (9 %) | 59 % | 48 % | 21 % | 9 % | 19,0 s | 1,2 % | 4 |
  | Friends | 278 | 7 | 68 % | 50 % | 21 % | 7 % | 22,9 s | 2,7 % | 0 |
  | Harry Potter | 951 | 70 | – | – | – | – | 19,2 s | 2,7 % | 4 |
  | SpongeBob | 550 | 37 | – | – | – | – | 22,7 s | 2,9 % | 0 |

  Folgerungen:
  - Das Halten ist bei allen fast gleich (Ø 19–23 s). Ob ein Video Reichweite bekommt, hängt am Thema und an Likes/Speichern in den ersten Stunden: Maxton Hall (aktueller Hype, Staffel 3 ab 09.12., Seriennamen zuerst) bekam 9 % Likes und 30 Speicherungen, Friends hielt sogar besser, wurde aber kaum ausgespielt.
  - Die alten Videos tragen den Kanal weiter: Roadtrip 4,6K und Charlie 1,6K der 12,1K Aufrufe in 7 Tagen.
  - Bei 60 s sind nur noch 7–9 % dabei, ganz gesehen 1–3 %. Die letzten Videos waren 76–82 s lang, also über dem Ziel von 62–70 s (Regel 4).
  - Kommentar-Wünsche: „Modern Family“ (Friends-Video), Roadtrip: „Kreditkartenbetrug und Billard“ (steht im Video, aber nur in einem Satz) und „sie schlafen nicht jede Nacht im Motel“.
- **Analyse 10.12.** (Nutzer: „die letzten drei Videos haben absolut gar nicht funktioniert“). Werte aus TikTok Studio (Bindungskurve über `aweme/v2/data/insight`, Typ `video_retention_rate_realtime`), 96–99 % „Für dich“ bei allen:

  | Video | Aufrufe | nach 2 s | nach 5 s | nach 30 s | nach 60 s | Ø Sehdauer |
  |---|---|---|---|---|---|---|
  | Supernatural Roadtrip (Treffer) | 60K | 73 % | 54 % | 37 % | 24 % | – |
  | Knast (Treffer) | 4,5K | 71 % | 59 % | 29 % | 16 % | – |
  | Charlie Harper (Treffer) | 33K | 65 % | 49 % | 35 % | 23 % | – |
  | Maxton Treppenlift (06.12.) | 3,3K | 59 % | 48 % | 20 % | 9 % | 18,4 s |
  | Bescherung (07.12.) | 286 | **49 %** | **28 %** | 10 % | 2 % | **8,9 s** |
  | Minecraft (09.12.) | 257 | 69 % | 48 % | 34 % | 15 % | 24,2 s |
  | Maxton Oxford (10.12., erste Stunden) | 224 | 58 % | **30 %** | 7 % | 2 % | **8,1 s** |

  Befunde:
  - **Bescherung und Oxford verlieren die Leute in den ersten 5 s** (nur 28–30 % bleiben, vorher ~50 %). Ø Sehdauer halbiert (8 s statt 18–24 s). TikTok testet jedes Video mit ~250 Leuten; bei so einem Einstieg geht es nicht weiter.
  - **Was sich am 07.12. geändert hat, steckt genau im Einstieg:** Gesprochener erster Satz ist jetzt ein Etikett („Schöne Bescherung: Clarks Lichter in Deutschland.“, „Maxton Hall in echt: Was kostet …“), danach sofort zwei bis drei Zahlen. Im ersten Bild stehen vier Textblöcke (3-zeiliger Titel, Zahlen-Chip, Namensschild, Untertitel). Die Treffer starten mit einem Bild aus dem Leben der Figur in 4–6 Wörtern („Fünfzehn Staffeln Monster jagen. Kein Gehalt, keine Krankenversicherung. Wie bezahlen Sam und Dean das?“, „Strandhaus in Malibu, Bourbon am Mittag.“, „Zwei Jahre Knast.“) und haben im Bild nur einen kurzen Titel (4–5 Wörter).
  - **Minecraft hielt gut** (48 % nach 5 s, 24 s Ø, bester Wert seit Wochen): Sein Hook öffnet eine echte „Warte, was?“-Frage („Im Spiel nur 24 Diamanten. In echt wiegt jeder 391 Kilo.“). Trotzdem nur 257 Aufrufe: Spiele ziehen bei diesem Publikum nicht (GTA 707), dazu gepostet um 22:15.
  - **Themen:** Treffer fragen nach dem Leben und Geld der Figur (Roadtrip, Charlie, Dexters Gehalt, Knast, Professor, Barney). Flops rechnen einen Gegenstand um (Lichter, Tassen, Diamanten, Ziegen, Galeonen, Tasche).
  - Alle drei Flops haben die neue Caption „Schick das dem …“. Nicht belegbar, ob das schadet; die Treffer hatten eine Frage als Caption.
  - Posting-Zeit: Bescherung 22:39 und Minecraft 22:15 waren spät; Treffer kamen 11:42, 20:17, 20:55.
  - **Vorbild vom Nutzer (gespeichert 10.12.):** https://www.tiktok.com/@theseomethod/video/7717472526707838221 – „Open and close loops“: Jeder Satz beantwortet die letzte Frage und wirft sofort eine neue auf („Mein Bruder war zwei Tage verschwunden.“ → „Wir fanden sein Auto am Flughafen.“ → „Er hatte ein One-Way-Ticket nach Vegas.“). Unsere Stufen („Stufe eins: … Stufe zwei: …“) zählen dagegen nur auf; die einzige offene Frage ist die Endzahl.
  - **Vorschläge (vom Nutzer am 10.12. alle übernommen, dazu: weniger Zahlen und Textboxen gleichzeitig, Caption wieder kurz → Regeln 2, 3, 6, 11, 12, 15, 17, 18, 22 und Posten-Uhrzeit):** (1) Erster Satz wieder wie bei den Treffern: Leben der Figur in ≤ 8 Wörtern plus Frage, kein „<Serie> in echt:“-Etikett vorne (Serienname ins Bild und in die Caption). (2) Erstes Bild: nur Titel mit ≤ 5 Wörtern und Figur, Chip und Namensschild erst ab 1,5 s. (3) Skript als Kette offener Schleifen: jede Stufe endet mit einer neuen Frage oder Wendung statt „Stufe drei:“. (4) Themen: Leben/Geld der Figur statt Gegenstand umrechnen, Spiele erst mal pausieren. (5) Posten zwischen 17 und 21 Uhr. (6) Caption wieder mit der Frage beginnen.
- **Analyse 14.12.** (Nutzer: „das lief ebenfalls schlecht“). Phil-Makler (11.12., 17:00, erstes Video nach den Regeln vom 10.12.): 250 Aufrufe, 11 Likes, 0 Follower, Ø 10,4 s, 1,4 % ganz gesehen. Bindung 1 s 74 %, **2 s 54 %**, 5 s 40 %, 30 s 11 %. Zum Vergleich Minecraft 2 s 69 % / 5 s 47 %, Oxford 57 % / 29 %.
  - Der Einstieg nach den neuen Regeln war etwas besser als Oxford (5 s: 40 statt 29 %), erreicht aber die Treffer (49–59 %) nicht. Der Verlust passiert schon in den ersten 2 s.
  - Erster Satz „Phil zeigt jeden Tag fremden Leuten Traumhäuser.“ beschreibt einen Beruf, kein Problem. Die Treffer nennen sofort etwas, das nicht aufgeht („Kein Gehalt“, „Zwei Jahre Knast.“).
  - Thema „Was kostet sein Haus?“ ist wieder eher ein Gegenstand; Modern Family hat beim Publikum (25–44 J.) offenbar weniger Zug als Supernatural und Two and a Half Men.
  - Folgerung: Seit dem 19.11. lief nur Supernatural und Charlie wirklich. Nächstes Video bewusst nah am Treffer: Supernatural als Antwort auf den Roadtrip-Kommentarwunsch (Billard).
  - **Nutzer 15.12.:** Das Billard-Video (fertiges Skript in `output/spn-billard/`) „wird auch floppen“: Es liegt am Thema, und der Billard-Kommentar war kein Videowunsch. Billard pausiert. Lehre: Zweite Auflagen eines Treffers bringen höchstens 3–4K; ein Thema braucht einen Anlass (Hype, Termin) oder ein Ergebnis zum Kopfschütteln, nicht nur eine nette Rechnung. Nächstes Video: Kevin – Allein zu Haus vor dem 24.12.
- Danach hat der Nutzer die Hook-Regel festgelegt: Frage statt Antwort (Regel 2/3).
- Videos mit eigener Rechnung (Roadtrip, Fässer) laufen gut. TikTok hat Videos wegen Originalität geboostet.
- **Fehler, die nicht wieder passieren dürfen:**
  - Ersatztier, weil es dafür Daten gab (Schaf statt Ziege).
  - Einen Einzelfall-Fakt aufs Ganze angewendet (dreifacher Schadenersatz).
  - Schlusssatz widerspricht der Rechnung.
  - Annahme nicht ausgesprochen.
  - Schildrechnung mit gerundeten Werten geht nicht auf.

## 6a. Wachstumsstrategie (Recherche 07.12.2026)
Vollständiger Bericht mit Quellen: `reports/Wachstumsstrategie für nachrechner.md`. Kernaussage: Der Kanal hat kein Reichweitenproblem, sondern zwei Engpässe: Die Hälfte ist nach 5 s weg, und nur etwa 2 von 1.000 Zuschauern folgen. Ob ein Video abhebt, entscheidet vor allem das Thema; wie viele bleiben und folgen, entscheiden Einstieg und Ende. Format, Zeichenstil und Stimme bleiben (kein Beleg, dass ein Stilwechsel, Musik oder Memes helfen).

**Entscheidungen des Nutzers am 07.12.:** Schlusssatz kürzen und über das Urteil legen (Regel 5), Spruch nur optional (Regel 2), Test Ergebnis vorne 3 + 3 (Regel 3), Videos auch auf Shorts und Reels (Regel 16), Filme mit Anlass erlaubt (Regel 11). **Nicht gewählt:** Markus als sichtbare Figur und Profilbild, Promote-Test mit 10–20 €. Offen (nur auf Wunsch testen): Sprechtempo 1,05–1,10 statt 1,0, zweite erfundene Stimme als skeptischer Kumpel (nie echte Synchronstimmen nachahmen: LG Berlin II, 20.08.2025).

**Takt und Pflege:**
- 5–7 Videos pro Woche, wochentags etwa 17–20 Uhr posten. Schwache Videos nicht löschen und neu hochladen.
- 1–2 Antwortvideos pro Woche auf echte Kommentare (Antwort-Sticker). Nach jedem Video über 5.000 Aufrufe binnen 48 h ein Folgevideo zur häufigsten Kommentarfrage.
- Die beiden Hits (Roadtrip, Charlie) und das stärkste Antwortvideo angepinnt lassen. Cover einheitlich: Figur, Frage, Nummer.
- Kontotyp muss **persönlich** bleiben (Business-Konten sind von Creator Rewards ausgeschlossen und haben nur kommerzielle Sounds).

**Themenplan Dezember/Januar** (Serienfakten vor dem Skript vom `rechercheur` belegen lassen):
- bis 22.12.: Maxton Hall vor dem Finale am 23.12. (Oxford-Kosten, Zahlen in `output/maxton-treppenlift/research.md` A6), Supernatural als Antwortvideo (Billard, „nicht jede Nacht Motel“), Stolz und Vorurteil (Darcys 10.000 £ im Jahr heute)
- 21.–24.12.: Kevin – Allein zu Haus (Film, Sat.1 24.12.: Wären die Fallen Notwehr? Strafmündig erst ab 14), Harry Potter zum Start der HBO-Serie am 25.12. (Schrank unter der Treppe als Kinderzimmer in Deutschland erlaubt?)
- zwischen den Jahren: Two and a Half Men (Platz 1 HBO Max, Platz 3 Prime Video am 07.12.), Stranger Things (Strom für Joyces Lichterwand)
- Januar bis März: Dauerbrenner aus den deutschen Streaming-Charts (Grey's Anatomy: Schichten nach Arbeitszeitgesetz; Modern Family als Antwort auf Kommentarwunsch; Rosenheim-Cops: Serien-Leichen gegen echte Kriminalstatistik, Spruch „Es gabat a Leich“ in Medien belegt; Vampire Diaries: Zinseszins seit 1864; The Rookie), dazu ein zweites Harry-Potter-Video. Friends und HIMYM nur mit starkem Anlass.

**Geld:** Jetzt nichts monetarisieren. Amazon-Links für Fernseher/Beamer brächten grob 0–20 € im Monat (1 % Provision auf TVs, Bio-Link erst ab 1.000 Followern), TikTok Shop passt nicht (KI-Videos teils ausgeschlossen). Schon ein Affiliate-Link heißt: Gewerbe anmelden, Impressum mit voller Anschrift, Kennzeichnung. Ab 1.000 Followern prüfen, ob sich 1–2 Streaming-Links (Joyn, WOW über Awin) lohnen; ab 10.000 Followern und 100.000 Aufrufen in 30 Tagen Creator Rewards (nur Deutschland, Videos über 1 min, grob 0,60–0,90 € pro 1.000 qualifizierte Aufrufe) und TikTok One.

**Realistisch:** 1.000 Follower in 3–6 Monaten sind plausibel, wenn die Follow-Quote steigt oder ein weiterer Hit kommt. 10.000 in einem Jahr brauchen mehrere Videos mit sechsstelligen Aufrufen und 4–6 Follower pro 1.000 Aufrufe (heute etwa 2).

**Messgrößen je Video** (in TikTok Studio, in `STATUS.md` eintragen): Anteil nach 5 s (Ziel 60 %), nach 30 s (Ziel 30 %), ganz gesehen, Follower pro 1.000 Aufrufe, Speichern und Teilen pro 1.000 Aufrufe.

**Lassen:** TikTok Shop, Amazon-Links für Technik, Broker-Links, Business-Konto, echte Serienclips, Brainrot-Splitscreens, nachgeahmte Synchronstimmen, gekaufte Follower, „Teil 1/2“ mit Auflösung erst in Teil 2, Karussells als Wachstumsformat, Meme-Sounds über der KI-Stimme, „Like für Like“-Aufrufe.

### 6b. Plattform-Analyse direkt auf TikTok (07.12.2026, TikTok Studio → Inspiration, Suche, Profile)
Anlass: Der Nutzer fand die Web-Recherche (6a) zu allgemein. Hier stehen Beobachtungen aus TikTok selbst (Zahlen vom 07.12.).

**1. Ein fertiges deutsches Vorbild für ein neues Format: „Wie lange müsste <Figur> ins Gefängnis?“**
- Kanal @anigents („Gen I Film & Serien“, 108.000 Follower): Wiedergabeliste „Wie lange 🚓?“ mit 10 Videos zu Cartoon-Figuren (Peter Griffin, Cartman, Mr. Krabs, Rick). Fast jedes holt 415.000–870.000 Aufrufe. Bild: Figur hinter Gittern, riesige rote Zahl „2.935 JAHRE“, ein Zähler läuft mit.
- Die Suchvorschläge in Deutschland enthalten „wie lange müsste eric cartman ins gefängnis“ und „wenn kevin allein zuhause realistisch werde“. Danach wird also gesucht.
- Lücke für uns: Dort werden US-artig Jahre addiert. Die Kommentare korrigieren selbst („In Deutschland würde er Bewährung bekommen“, „Cartman ist nicht strafmündig“). In Deutschland ist bei mehreren Taten die Gesamtstrafe höchstens 15 Jahre (§ 54 Abs. 2, § 38 Abs. 2 StGB), sonst lebenslang. Unter 14 Jahren ist man nicht strafmündig (§ 19 StGB). Das ist eine überraschende Zahl mit echtem Mehrwert und passt zu „nachrechner“: Wir rechnen die Strafe nach deutschem Recht nach.

**2. In Deutschland laufen gerade „Darf der das?“-Videos zum Recht im Alltag am stärksten (Kategorien Unterhaltung und Bildung)**
- @pflegematch24, Pflege-Szene „Bitte kein Mann.“: 1,2 Mio. Aufrufe. @alltagsbauplan, Zaun im Nachbarrecht NRW: 1,1 Mio.; Doppelhaus: 631.000. @wiefunktioniertdas2 („Fix erklärt“, 11.600 Follower), § 985 BGB: 1,9 Mio. Familien-Rechtsfragen („Mama lässt die Tür offen“, „Krank, aber Mama sagt …“): 445.000 und 647.000.
- Fast alle sind KI-gemacht (3D- oder flache Animation, KI-Stimme, Quellen in der Caption, teils „Stimme: KI“). KI ist also kein Hindernis.
- Gemeinsam haben sie: eine kurze Szene mit benannten Figuren (Namensschild „NIKLAS · PFLEGER“), eine Ja-/Nein-Frage, die jeder beantworten will, dann das Gesetz mit Paragraf, dazu ein ehrlicher Satz zur Grenze.

**3. Teilen und Kommentieren werden direkt angestoßen**
- Caption-Zeile 1 lautet oft „Schick das dem, der …“ (Nachbar 1,1 Mio., Doppelhaus 631.000, Mütterrente „Schick das an deine Eltern!“, Gruselgeschichte 1,9 Mio. „Schick das jemandem, der immer die Tür aufmacht“).
- Fragen, die jeder in einem Wort beantworten kann, bringen viele Kommentare. Beispiele: der Kopfrechen-Trick „Wie viel sind 16 % von 25? Antwort in die Kommentare“ (@gerd.und.monika, 1,1 Mio. Aufrufe, 68.700 Mal gespeichert, 704 Kommentare) und die Nachnamen-Reihe (@wieueberlebtman8, 976.000 Aufrufe, 1.098 Kommentare, die Leute schreiben ihren Nachnamen).
- Feste Figuren in Dialogen (Oma erklärt Max) und Reihen mit Nummer („Teil 3“, „Ep. 701“) wiederholen sich bei den Gewinnern.

**4. Zahlen werden groß bebildert:** „Was wenn jedes Auto in Deutschland ein BMW wäre?“ (@snifftorydeutschland, 854.000) zeigt 49 Mio. Autos als endlose Kolonne, mit Quelle (KBA) im Bild.

**5. Trends mit „in echt“-Suchen:** GTA 6 (erschienen am 19.11.2026) belegt mehrere Plätze der Top-Themen. Gesucht wird „gta 6 in echt“, „michael haus gta und in echt“, „rolex gta6 in echt“, „wie viel kostet gta 6“. Weitere Suchvorschläge: „wie reich ist bruce wayne“, „simpsons in echt“, „spongebob in echt“, „vice city in echt“.

**6. Instagram:** Bei @anigents kommt ein Hit dort genauso an („Der Film ist gegen KI“: 1,1 Mio. auf Instagram, 893.000 auf TikTok). Follower gibt es dort aber nur etwa ein Sechstel (17.800 statt 108.000). Cross-Posting lohnt sich als Gratis-Kopie, ist aber kein Ersatz.

**7. Was in TikTok Studio für uns noch fehlt:** „Von Follower*innen angesehen“ gibt es erst ab 1.000 Followern. „Ähnliche Creator*innen“ zeigt nur fremde KI-Kanäle ohne Bezug.

**Entscheidung des Nutzers am 07.12.: kein eigenes Recht-Format.** Der Kanal bleibt bei Rechenthemen und übernimmt die Taktiken der erfolgreichen Kanäle (Abschnitt 6c, Regeln 5, 6, 17–21). Eine Strafe nach deutschem Recht bleibt als einzelnes Thema möglich, wenn dabei wirklich gerechnet wird (wie bei spn-knast). Der folgende Vorschlag ist damit abgelehnt und steht nur noch zur Nachverfolgung hier.

**Abgelehnter Vorschlag:** Neue Reihe „Vor Gericht“ neben „Was kostet …“: Serien- und Filmfiguren nach deutschem Recht nachgerechnet. Der Strafzähler läuft mit, die Wendung ist § 54 StGB oder die Strafmündigkeit. Als Kommentarfrage vorher: „Schätz mal: wie viele Jahre?“. Caption-Zeile 1 mit „Schick das dem, der …“. Erste Kandidaten: Kevin – Allein zu Haus zum 24.12. (Kevin ist 8, also 0 Jahre; was droht Harry und Marv, und haftet die Mutter?), Jason und Lucia aus GTA 6 (Trend jetzt), Walter White (Dauerbrenner). Jede Strafe vom `rechercheur` mit Paragraf belegen lassen. Immer „keine Rechtsberatung“ in die Caption.

### 6c. Vorbild-Analyse: Anfang, Mitte, Schluss (07.12.2026)
**Quelle:** Der gesprochene Text stammt aus TikToks eigenen Untertiteln (automatische Spracherkennung), die Zahlen von den Videoseiten am 07.12. Die Auswertung mit Gemini scheiterte an Überlastung.

Likes, Kommentare, Speichern und Teilen jeweils pro 1.000 Aufrufe:

| Video | Aufrufe | Länge | Likes | Kommentare | Speichern | Teilen |
|---|---|---|---|---|---|---|
| @gerd.und.monika „Prozent im Kopf“ | 1,1 Mio. | 119 s | 84 | 0,6 | 63 | 26 |
| @snifftorydeutschland „Jedes Auto ein BMW“ | 856.000 | 63 s | 82 | 0,5 | 7 | 27 |
| @wieueberlebtman8 „Vorfahr Teil 3“ | 976.000 | 92 s | 48 | 1,1 | 5 | 18 |
| @alltagsbauplan „Zaun“ | 1,1 Mio. | 79 s | 66 | 0,5 | 5 | 4 |
| @anigents „Quagmire im Gefängnis“ | 871.000 | 146 s | 116 | 0,5 | 10 | 3 |
| @verborgenewahrheit12 (AkteErde, KI-Stimme) „Reichste Kleinstadt“ | 313.000 | 74 s | 16 | 0,3 | 2 | 0,7 |
| **wir: Maxton Hall** | 2.562 | 82 s | 92 | 0,4 | 12 | 4 |

**Wichtigste Erkenntnis:** Pro Zuschauer schneidet unser Maxton-Video ähnlich gut ab wie die Hits, bei den Likes und beim Speichern sogar besser als die meisten. Es fehlt Reichweite, und beim Teilen liegen drei Vorbilder bei 18–27 pro 1.000, wir bei 4. Geteilt wird, was persönlich ist (dein Nachname, deine Automarke) oder nützt (Kopfrechen-Trick). Daraus folgen „du/dein/in Deutschland“ im ersten Satz (Regel 2), die Teilen-Zeile (Regel 6) und die letzte Stufe im Alltag des Zuschauers (Regel 17).

**Anfang (gesprochen):**
- Oma: „Wie alt warst du, als du gemerkt hast, das Prozentzeichen heißt einfach nur zwei Nullen streichen?“ Danach sofort das erste Beispiel.
- BMW: „Wenn jedes Auto in Deutschland ein BMW wird, hast du BMW-Deutschland.“
- Vorfahr: „Vogt. Dein Vorfahr war vielleicht der meistgehasste Mann im Dorf.“ Das Stichwort steht als Schild im ersten Bild.
- Zaun: „Du hast dir ein Haus mit Garten gekauft.“
- Quagmire: „Für wie lange müsste diese kranke Sau hier ins Gefängnis, wenn er das in Deutschland begangen hätte?“
- AkteErde: „Die angeblich reichste Kleinstadt Deutschlands.“

Alle sechs sprechen im ersten Satz den Zuschauer an oder nennen Deutschland.

**Mitte** (seit 10.12. ersetzt durch die Fragen-Kette in Regel 17): Nummerierte Stufen, die sich steigern („Stunde 1 … Tag 3 … 1 Jahr“, „2. Runde … letzte Runde, aus dem echten Leben“). Jede Stufe hat ein konkretes, witziges Bild. Riesige Ein-Wort-Untertitel und Quellen im Bild haben alle; beides machen wir schon (STYLE_BIBLE B7 und Fakt-Karte).

**Schluss (gesprochen):**
- Quagmire: „Mir folgen immer nur noch 2 Prozent der Leute, die meine Videos schauen. Also seid so gut und macht die 40K voll. Quagmire ist hiermit verurteilt zu 835 Jahren Haft.“ Der Aufruf kommt vor der Endzahl und nennt Mühe, ehrliche Quote und Ziel.
- Oma: „Folg mir, dann bist du schneller als jeder Taschenrechner. Jetzt du: 16 Prozent von 25?“ Der Aufruf nennt einen Nutzen, danach folgt eine Aufgabe; in der Caption steht „Antwort in die Kommentare! 👇“.
- Vorfahr: „Er war nicht dabei? Schreib ihn in die Kommentare, vielleicht kommt er in Teil 4.“
- BMW: „BMW-Deutschland: Upgrade oder Downgrade?“
- Zaun: Pointe „Herzlichen Glückwunsch, du bist in Deutschland.“
- AkteErde: Rätsel, der Ortsname ist das letzte Wort.

Kein Hit endet mit einem bloßen „Folgt mir“. Daraus folgt Regel 5.

**Takt:** Die Vorbilder posten 2–3 Videos am Tag und bauen Treffer sofort zu Reihen aus (Regel 19). Unser Ziel bleibt erst einmal 5–7 pro Woche (6a). Täglich wird realistisch, sobald die Vorlagen für Stufen, Namensschild und Schluss gebaut sind.

**Bewusst nicht übernommen:**
- Länge: Die Vorbilder laufen 63–146 s. Wir bleiben bei 62–70 s (Regel 4), weil unsere eigenen Videos über 70 s stark verloren haben. Längere Videos nur nach Rückfrage testen.
- Feste Moderatorfigur oder Gesicht (Oma, @anigents mit Kamera): Der Nutzer hat am 07.12. gegen Markus als sichtbare Figur entschieden.
- Ein reines Recht-Format (siehe 6b).

## 7. Videos (Serien-Format)
Spalte „Gepostet“: Datum und Aufrufe laut TikTok Studio (Stand 26.11.2026). Zusätzlich gepostet: ein HIMYM-Video „Ted, Marshall & Co. sitzen fast jeden Abend …“ (17./18.11.). Die privaten „Folge 1–7 Die Reise“ (Weltall) stammen vom alten Konto.

| Slug | Serie | Thema / Hook | Länge | Gepostet |
|---|---|---|---|---|
| spn-roadtrip | Supernatural | Wer zahlt Sam und Deans Roadtrip? | 81,1 s | ja 19.11. (53K) |
| taahm-charlie | Two and a Half Men | Was kostet Charlies Leben pro Jahr? | 76,2 s | ja 18.11. (30K) |
| bb-faesser | Breaking Bad | Passen 11 Mio. $ in ein Fass? Welche Scheine bräuchte Walt? | 83,7 s | ja 20.11. (4,1K) |
| spn-knast | Supernatural 2 | Wie lange müssten Sam und Dean in den Knast? | 71,8 s | ja 22.11. (3,9K) |
| dexter-boot | Dexter | Reicht das Gehalt für Wohnung am Wasser und Boot? | 75,9 s | ja 19.11. (5,8K) |
| himym-vodka | HIMYM | Was kostet Barneys Drink-Plan? | 79,4 s | ja 17.11. (2,1K) |
| himym-wohnung | HIMYM | Ted und Marshalls Wohnung | – (nur Kontaktbogen) | nein |
| tbbt-penny | The Big Bang Theory | Kann Penny sich Pasadena leisten? (Frage-Hook per Snippet q-tbbt) | 68,2 s | ja 23.11. (1,3K) |
| sg-leben | Squid Game | Was ist ein Leben wert? (Frage-Hook q-sg) | 62,7 s | ja 24.11. (0,7K) |
| mh-druck | Haus des Geldes 1 | Geht der Plan des Professors auf? (q-mh) | 66,2 s | ja 23.11. (1,3K) |
| pb-tattoo | Prison Break | Tattoo in 3 Wochen weglasern? (q-pb) | 61,2 s | verworfen 26.11. (nicht zeitlos) |
| mh-gold | Haus des Geldes 2 | 90 Tonnen Gold: Wie viel ist das? | 65,4 s | verworfen 26.11. (nicht zeitlos) |
| got-drache | Game of Thrones | So viele Ziegen frisst ein Drache?! Kosten pro Jahr | 84,7 s | ja 25.11. (0,7K) |
| himym-anzuege | How I Met Your Mother | Ein ganzes Zimmer nur für Anzüge?! Was kosten Barneys Anzüge? | 75,8 s | fertig 26.11., noch nicht gepostet |
| gta6-kap1 | GTA VI | 10.000 Dollar für eine einzige Tasche?! Lohnt sich dieser Job in GTA 6 wirklich? | 77,6 s | fertig 26.11., gepostet (674 Aufrufe am 01.12.) |
| hp-galleone | Harry Potter | Spruch-Hook „Accio Gold!“ (gesprochen „Akkio“): Was ist eine Galleone aus Harry Potter in echt wert? | 79,2 s | fertig 01.12. (Spruch-Hook eingesetzt, alte Fassung `*.v1.*`), gepostet 02.12. (920 Aufrufe am 04.12.) |
| spongebob-lohn | SpongeBob | Spruch-Hook „Alles klar, Kinder?“: Wie viel müsste Mr. Krabs SpongeBob in echt zahlen? | 78,4 s | fertig 01.12. (Spruch-Hook eingesetzt, alte Fassung `*.v1.*`), gepostet 01.12. (530 Aufrufe am 04.12.) |
| friends-gunther | Friends | Hook ohne Spruch (Nutzer 04.12.): „Zehn Staffeln, ein Sofa und 1.154 Tassen.“ Was wäre das Kaffeegeld heute wert? Mit „Scheiß Gunther“ (Trend) in Szene 5 | 76,5 s | gepostet 04.12. von Claude über TikTok Studio, mit TikTok-Sound „Friends Theme“ (The Rembrandts) bei -20 dB auf Nutzerwunsch |
| maxton-treppenlift | Maxton Hall | Hook ohne Spruch, Seriennamen zuerst (Nutzer 06.12.): „Maxton Hall, in echt gerechnet: Ein Jahr auf einem englischen Elite-Internat kostet 64.035 Pfund.“ Wie viele Treppenlifte wäre das wert? (Urteil: gut 21 Lifte, Stipendium fast 43) | 82,5 s | gepostet 06.12. von Claude über TikTok Studio, mit TikTok-Sound „Moth To A Flame“ (The Weeknd & Swedish House Mafia) bei −20 dB auf Nutzerwunsch; Sound nur 60 s, darum ab 1:00 ohne Musik (Ausblenden 2 s). Nur Staffel 1/2 verwendet (Staffel 3 ab 09.12.) |
| bescherung-lichter | Schöne Bescherung (Film) | Test A Ergebnis vorne: „Schöne Bescherung: Clarks Lichter in Deutschland. Sie kosten dich 742 Euro pro Saison …“ 25.000 Lämpchen, 8.500 W, Stromkreis voll bei 10.800, Saison 742 €, LED 76 € | 69,4 s | gepostet 07.12. von Claude über TikTok Studio, Sound „Christmas Vacation“ bei −20 dB auf Nutzerwunsch, ab 1:00 ohne Musik (Ausblenden 2 s), KI-Schalter an, keine Serienmarke |
| minecraft-diamant | Minecraft (Spiel) | Test B Frage plus Zahl: „Minecraft in echt: Was kostet dich die Diamantrüstung? Im Spiel nur 24 Diamanten. In echt wiegt jeder 391 Kilo.“ Annahme Diamantblock = 1 m³ (offen gesagt), 9,4 t, 47 Mio. ct (43 % der Weltförderung 2024), 88,35 $/ct, 3,8 Mrd. €, 70.000 Medianjahre | 69,4 s | gepostet 09.12. von Claude über TikTok Studio (https://www.tiktok.com/@nachrechner/video/7717415254426258710), eigenes Titelbild, KI-Schalter an, TikTok-Sound „Minecraft“ (C418) bei −20 dB auf Nutzerwunsch, ab 1:00 ohne Musik (Ausblenden 2 s). Erster Upload ohne Musik gelöscht und neu hochgeladen |
| maxton-oxford | Maxton Hall | Test B Frage plus Zahl: „Maxton Hall in echt: Was kostet Rubys Oxford-Traum in Euro? Ist Ruby Engländerin, kostet sie allein die Gebühr 11.740 Euro im Jahr. In Hamburg zahlst du 804 Euro im Jahr.“ Stufen Gebühr + Leben 34.459 €/Jahr, 3 Jahre bis 103.000 € (= Wert des Campbell-Stipendiums aus S2, falls es alles deckt), Kredit 24.700 €/Jahr, Vergleich BAföG-Deckel 10.010 €; Urteil 74.000 € Schulden ohne Zinsen | 69,6 s | gepostet 10.12. von Claude über TikTok Studio (https://www.tiktok.com/@nachrechner/video/7717621905783524630), eigenes Titelbild, KI-Schalter an, Sound „Moth To A Flame“ −20 dB, Einblenden 0,2 s, Ausblenden 2 s, ab 1:00 ohne Musik. **Nur Staffel 1/2 auf Nutzerwunsch (keine Spoiler aus Staffel 3)**; erste Fassung mit der Oxford-Zusage aus S3 F2 verworfen |
| phil-makler | Modern Family | Antwortvideo auf @mr._nice_guy98 („Als Nächstes Modern Family bitte“, unter friends-gunther). Erstes Video nach den Regeln vom 10.12.: „Phil zeigt jeden Tag fremden Leuten Traumhäuser. Wie lange müsste er arbeiten, um sein eigenes zu bezahlen?“ Drehhaus 2,15 Mio. $ (Verkauf 2014), 2,5 % Provision, Büro 30 % (Annahme), 37.625 $ je Verkauf, gut 57 Häuser, Makler-Median 58.000 $/Jahr = anderthalb Provisionen; Urteil 37 Jahre ohne Ausgaben und Steuern | 69,8 s | fertig 11.12., auf Nutzerwunsch normal über TikTok Studio **geplant für 11.12., 17:00** (kein Antwort-Sticker), eigenes Titelbild, KI-Schalter an, Sound „original sound · best sitcom clips“ (zuletzt gespeicherter Favorit) ab Song-Sekunde 7, −20 dB, Ausblenden 2 s |
| spn-billard | Supernatural | „Monster jagen bringt keinen Cent. Also spielt Dean Billard um Geld. Wie oft muss er dafür spielen?“ 24.000 $/Jahr, 20 $ pro Spiel, jedes vierte absichtlich verloren, 2.400 Spiele, fast 7 pro Abend | ~67 s (geschätzt) | **pausiert 15.12.** (Nutzer: „wird auch floppen“, Thema zu schwach), Skript und Kontaktbogen geprüft in `output/spn-billard/`, nicht vertont |
| kevin-fallen | Kevin – Allein zu Haus (Film) | Anlass Sat.1 24.12. 20:15. „Acht Jahre alt, ganz allein zu Haus. Dann kommen Einbrecher. Müsste Kevin für seine Fallen in den Knast?“ Kette: Erwachsener bis 10 Jahre pro Tat (§ 224) → Kevin 8, strafbar ab 14 (§ 19) → haftet ab 7 (§ 828 Abs. 3) → Schmerzensgeld nur ohne Notwehr, die wackelt (Missverhältnis) → Einbrechern droht mind. 1 Jahr pro Einbruch (§ 244 Abs. 4), Einbruch alle 6 Minuten (PKS 2025); Urteil „NULL TAGE“. Neue Figuren kevin/hbandit/marv, Orte mchouse/mchall | 66,3 s | gepostet 16.12. 17:31 über Studio, https://www.tiktok.com/@nachrechner/video/7719940502119845142 (Sound „Home Alone – Main Theme“, John Williams, **−6 dB**, 2 s Ausblenden; KI-Schalter an; Cover hochgeladen). Erster Post 17:20 mit −20 dB war laut Nutzer viel zu leise, darum gelöscht (30 Tage wiederherstellbar) und neu hochgeladen |

Bei tbbt-penny, sg-leben, mh-druck und pb-tattoo wurde der Hook nachträglich per Audio-Splice durch eine Frage ersetzt. Ihre `hooks.txt` zeigt noch den alten Hook.

**got-drache** ist die dritte Fassung (`*.v1.*` = Schafe, `*.v2.*` = falsche Logik; nur `video.mp4` hochladen). Die Rechnung:
- Elefantengroßer Drogon: rund 5,8 Ziegen pro Tag, 2.111 im Jahr.
- Bei 3 Drachen rund 6.300 Ziegen, bei 200 € je Ziege rund 1,3 Mio. € pro Jahr.
- Nur bei ständiger Selbstbedienung mit dreifacher Entschädigung: rund 3,8 Mio. €.

Unsicher bleibt der Ziegenpreis (Hofladenpreis eines einzelnen Hofs) und der Kalorienwert (nur über eine Zweitquelle belegt). Optional: Den Wal-Teil (etwa 67–73 s) per Schnitt entfernen.

Ältere Ordner im **Slide-Format** (`air-berlin`, `check24`, `discounter`, `doener`, `kinoticket`, `lego-*`, `netflix-*`, `ryanair`, `schlecker`, `vinted`) gehören zu einem früheren Erklär-Format (Übersicht in `output/GEGENCHECK.md`).

## 8. Offen
- Technik für die neuen Regeln: am 07.12. gebaut (Urteil in drei Teilen, Namensschild, Stufen-Labels, Serienmarke), siehe Abschnitt 5. Offen: Untertitel liegen oft auf Clarks Körper oder Gesicht (bild-pruefer 07.12.); Figuren in Szenen mit Untertiteln höher oder seitlich stellen.
- Bio ist geändert (07.12. abends: Serien, Filme & Games, siehe Abschnitt 1). Zähler am 09.12. auf „Ziel: 180/500“ (180 Follower). Etwa wöchentlich anpassen.
- Neue Technik 09.12. (Minecraft): Figuren `steve`/`stevearmor` (Feld `armor` in `looks.ts`), Orte `blockworld` und `mine`, Requisit `diamondblock`, Icon `diamond`, CompareScene-Feld `base` (Grundlinie der Balken, Standard 1200), Fakt-Szenen zeigen jetzt `chips` (vorher stillschweigend ignoriert; ältere Videos mit Chips in Fakt-Szenen zeigen sie erst nach einem neuen Render). Testgruppe: B hat jetzt 1 Video (minecraft-diamant), A hat 1 (bescherung-lichter).
- Neue Technik 10.12. (Maxton Oxford): Ort `oxford` (honigfarbene Colleges, Kuppel, Türme, Rasen-Quad, ohne Wappen/Namen), Requisit `letter` (Umschlag mit Siegel und Brief, Aufschrift per `props.text`, Schrift passt sich der Länge an). Testgruppe: **B hat jetzt 2 Videos** (minecraft-diamant, maxton-oxford), A hat 1 (Test am 10.12. beendet, Regel 3). **Spoiler-Regel (Nutzer 10.12.):** Bei laufenden Staffeln nichts aus der neuen Staffel verwenden, auch nicht im Bild (Requisiten-Aufschriften!) oder in der Caption.
- Neue Technik 11.12. (Modern Family, `styles/mf.json`): Figuren `phil` und `claire` (eigene Karikaturen), Ort `dunphy` (sonniges Haus in L.A., Palme, Makler-Schild ohne Schrift oder Firmennamen), Punkte-Grafik mit `icon: "house"`, Kassenbon mit `left`/`width`, Folgen-Karte mit `badge: false` (kein „+ FOLGEN“-Abzeichen nach dem Stempel). Figuren über den Untertiteln: Phil mit `h` 620 und `y` 1700, dann bleibt das Gesicht über y ≈ 1290. Kein Zähler „180/500“ mehr am Ende, weil er auf YouTube und Instagram nicht stimmt.
- Neue Technik 15.12. (Kevin, `styles/kevin.json`): Figuren `kevin` (blond, roter Pullover), `hbandit` (Harry, kahl, grauer Mantel, im Film eigentlich mit Mütze) und `marv` (Locken, Olivmantel, groß), Orte `mchouse` (rotes Backsteinhaus, Schneenacht, Kranz) und `mchall` (grüne Tapete, Treppe rechts, Haustür links). Pro Video lassen sich Farben und Schalter der Serie in `scenes.json` per `"palette": {...}` überschreiben (z. B. `"poolSigns": "off"` blendet die Neonschilder im Billard-Ort aus). Kevin mit `heightScale` 0,9: `h` 900 nehmen, dann bleibt das Gesicht über den Untertiteln. Fakt-Szenen zeigen Figuren, wenn `stage.actors` gesetzt ist.
- **Antwortvideos (Nutzer 11.12.):** Ein Antwortvideo wird als „Mit Video antworten“ auf den Kommentar gepostet, den Kommentar-Sticker setzt TikTok selbst. Keine eigene Kommentar-Einblendung bauen. Das geht nur in der TikTok-App (Kommentar → Antworten → rotes Video-Symbol → Hochladen), TikTok Studio im Browser bietet bei Kommentaren nur Text-Antworten. Darum legt Claude `upload.mp4` und `caption.txt` bereit und der Nutzer postet in der App, oder (wie bei `phil-makler`) Claude postet normal über Studio ohne Sticker. Wichtiges im Bild nicht oben links (y 250–550), dort sitzt der Sticker.
- **Adventskalender-Idee des Nutzers (07.12.):** Weihnachtsvideos bis 24.12. als „Türchen“. Eine Marke im Bild wollte der Nutzer beim Bescherung-Video nicht; die Idee bleibt offen (z. B. nur in der Caption oder als eigene Reihe).
- **Shorts und Reels, Vorschlag für den 08.12. (Nutzer: „machen wir morgen“, Vorgehen noch nicht entschieden):**
  - Der Nutzer legt die Konten an (Name „nachrechner“), Passwörter und Bestätigungscodes macht er selbst. Instagram als Creator-Konto, damit man Reels planen kann.
  - Alle 19 fertigen Videos (mit `minecraft-diamant` und `maxton-oxford`) in einer Sitzung hochladen, aber nicht alle sofort veröffentlichen: zum Start 3 live, damit das Profil nicht leer ist (Supernatural Roadtrip, Charlie Harper, Schöne Bescherung wegen Weihnachten). Den Rest planen, eins pro Tag gegen 18 Uhr, die stärksten TikTok-Videos zuerst. Weihnachts- und Maxton-Hall-Videos vor dem 24.12.
  - Immer `video.mp4` (ohne Wasserzeichen) hochladen, nicht `upload.mp4`. Nicht hochladen: `pb-tattoo`, `mh-gold`, `showcase`.
  - Eigene Caption je Plattform: YouTube mit dem Suchsatz als Titel und #shorts, Instagram mit höchstens 5 Hashtags. Den Hinweis „Stimme KI-generiert“ behalten, auf beiden Plattformen das KI-Label setzen, falls angeboten.
  - Achtung: `bescherung-lichter` zeigt am Ende „🧮 174/500“ und `minecraft-diamant` „175/500“, das ist die TikTok-Follower-Zahl. Auf YouTube und Instagram stimmt sie nicht. Entweder hinnehmen oder dieses Video ohne Zähler neu rendern (nur Render, keine neue Vertonung).
  - Danach den Upload-Ablauf hier eintragen.
- Neuer Kanalname (siehe Abschnitt 1).
- Kooperations-Mediamappe: bauen, sobald neuer Name, Kooperations-E-Mail (nicht die private) sowie Follower- und Aufrufzahlen da sind. Werbung muss gekennzeichnet werden. Preise nicht öffentlich nennen (interne Orientierung: Integration etwa 10–25 € pro 1.000 erwartete Aufrufe, eigenes Erklärvideo ab etwa 400–1.000 €).
- Monetarisierung: Creator Rewards ab 10.000 Follower. Finanzguru-Partnerprogramm erst mit mehr Reichweite.
- Themenideen (Vorschläge 26.11., noch nicht entschieden):
  - HIMYM: Wie lange dauert Teds Geschichte wirklich?
  - HIMYM: Marshalls Jura-Kredit
  - HIMYM: Barneys Anzüge (ERLEDIGT 26.11., himym-anzuege)
  - Gilmore Girls: Kaffeekonsum
  - Stranger Things: Joyces Lichterketten
  - Friends: Rechnung im Central Perk (ERLEDIGT 04.12., friends-gunther)
  - Grey's Anatomy: Katastrophen-Schadenersatz
  - The Office: Kosten von Jims Streichen
  - Suits: Strafe für Mike Ross in Deutschland
  - Bereits gemacht bei HIMYM: Barneys Drink-Plan, Abende in der Bar, Wohnung (nur Kontaktbogen).
- Themenvorschläge Filme und Games (07.12. abends, nach der Erweiterung des Sortiments, noch nicht entschieden; alle Zahlen vorher vom `rechercheur` belegen lassen):
  - ~~Minecraft: Was wäre Steves Diamantrüstung in echt wert?~~ gemacht 09.12. (`minecraft-diamant`)
  - Animal Crossing: Tom Nooks Hauskredit gegen einen echten Bankkredit
  - GTA VI: Was kostet das Leben in Vice City gegen echte Mieten in Miami? (zweites Video nach `gta6-kap1`)
  - EA FC Ultimate Team: Was kostet ein Top-Team, wenn man es aus Packs zieht? (mit den offiziellen Pack-Wahrscheinlichkeiten)
  - Herr der Ringe: Wie weit laufen Frodo und Sam, und wie viel Proviant bräuchten sie?
  - Avengers: Was kostet der Schaden der Schlacht um New York in Euro?
  - Titanic: Was kosten Jacks Ticket und Roses Kabine heute?
- Themenvorschläge 07.12. (nach Analyse, noch nicht entschieden):
  - ~~Maxton Hall: Was kostet Rubys Oxford-Traum wirklich?~~ gemacht 10.12. (`maxton-oxford`) Zum Start von Staffel 3 am 09.12., Zahlen schon in `output/maxton-treppenlift/research.md` (A6), nur Staffel 1/2.
  - Supernatural als Kommentar-Antwort: Wie viele Billard-Spiele müsste Dean für ein Jahr Roadtrip gewinnen? (S1E8 „Bugs“), dabei den Einwand „nicht jede Nacht Motel“ aufgreifen.
  - ~~Modern Family als Kommentar-Antwort (@mr._nice_guy98): Wie viele Häuser müsste Phil als Makler verkaufen, um sein eigenes zu bezahlen?~~ gemacht 11.12. (`phil-makler`)
  - Gilmore Girls: Lorelais Kaffeekonsum (passt zum Winter).
