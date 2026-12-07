# Übergabe: nachgerechnet

**Diese Datei ist das Gedächtnis des Projekts.** Jede neue Sitzung liest sie zuerst. Wer etwas entscheidet, ändert oder fertigstellt, trägt es hier ein, bevor die Sitzung endet. So bleiben Regeln, Stimme, Look und Stand gleich, auch wenn eine Sitzung nichts vom Verlauf früherer Sitzungen weiß.

Stand: 07.12.2026

Zusammenspiel der Dateien:
- `CLAUDE.md`: Kurzregeln (werden automatisch geladen)
- `UEBERGABE.md`: alles Wichtige im Detail
- `STYLE_BIBLE.md`: Look
- `output/<slug>/STATUS.md`: Stand und Entscheidungen je Video

---

## 1. Kanal
- TikTok, deutsch, Marke **„nachrechner“**, Konto **@nachrechner** (umbenannt am 01.12.2026; vorher @allwissendde, Marke „nachgerechnet“ war belegt). `config.json` → `channel_name` ist die einzige Quelle für Wasserzeichen und Endcard. Hashtag in neuen Captions: **#nachrechner**. Bereits gepostete Videos bleiben unverändert. Der Projektordner heißt weiter `nachgerechnet`.
- Idee: Ein Video rechnet etwas aus einer Serie nach und prüft, ob es in echt möglich wäre. Zielgruppe 18–34, Serienfans ohne Finanzwissen. Der Ton ist locker, wie ein Kumpel, der zufällig BWL studiert.
- Bio-Vorschlag (flexibel, falls es später über Serien hinausgeht): „Wäre das in echt möglich? Ich rechne es nach 🧮 Schreib mir, was ich prüfen soll!“ Danach kommen Filme, Promis, Alltag.

## 2. Feste Regeln des Nutzers (nicht ohne Rückfrage ändern)
1. **Mehrwert:** Jedes Thema rechnet etwas nach, das die Serie **nicht** selbst auflöst (Realismus-Check, Physik, Recht, echte Preise). Ideen aus Kommentaren aufgreifen und verkomplizierende Teile bewusst weglassen (das im Video sagen).
2. **Hook = Spruch aus der Serie** (Nutzer 01.12.2026, ersetzt die schockierte Frage): Sekunde 0–1 ein kurzer, passender Spruch, z. B. „Accio Gold!“ (HP) oder „Alles klar, Kinder?“ (SpongeBob). Danach ein ruhiger Satz zum Thema, die überraschende Zahl steht groß im Bild. Vor jeder Folge 2–3 Spruch-Vorschläge machen, deren deutscher Wortlaut belegt ist (Liste mit Quellen: `SPRUECHE.md`). Markus spricht den Spruch in seiner normalen Stimme, echte Sprecher werden nicht nachgeahmt. Akzent-Tags wie `[French accent]` funktionieren bei Markus nicht (getestet 01.12.), also nur Sprüche wählen, die ohne fremde Stimme wirken. Aussprache prüfen: Markus liest Fremdwörter oft falsch. Dann im Feld `tts` lautschriftlich schreiben (z. B. „Akkio“ für „Accio“), im Text und Bild bleibt die richtige Schreibweise; im Transkript das Wort vor `prepare` zurück auf die Schreibweise im Text setzen. Der Hook verrät **keine** Antwort, auch nicht über Chips.
3. **Antwort und Urteil erst am Ende.** Supernatural Teil 2 verriet die Antwort vorne, dadurch gab es keinen Grund dranzubleiben.
4. **Länge:** immer über 1 Minute (Creator Rewards), Mitte straff. Die Mitte verliert laut Analyse am meisten. Ziel sind etwa 62–70 s.
5. **Ende, freundlich betont:** „Folg mir für die nächste Rechnung. Was soll ich als Nächstes durchrechnen?“ Fertige Vertonung: `output/_snippets/end2.mp3` + `end2.json`.
6. **Keine Musik.** Caption mit 3–5 Hashtags und dem Hinweis „Stimme KI-generiert“.
7. **Freigaben:** Den Text vor dem Vertonen freigeben lassen, den Kontaktbogen vor dem finalen Render. Nur wenn der Nutzer ausdrücklich „ohne mich zu fragen“ sagt, autonom arbeiten.
8. **Logik vor dem Vertonen prüfen** (Agent `skript-pruefer`). Grund: Das GoT-Video brauchte drei Fassungen.
9. **Nach jedem Schritt committen und pushen** (Branch `feat/style-bible-und-pipeline`). API-Keys und Referenzvideo kommen nie ins Repo. Die private E-Mail-Adresse des Nutzers wird nie verwendet.
11. **Nur zeitlose Serien** (Entscheidung 26.11.2026): Serien, die bis heute viel geschaut werden, gern passend zur Jahreszeit (Supernatural im Herbst, wenn es draußen dunkler wird; Weihnachtsfolgen im Dezember). Keine Serien, deren Hype vorbei ist. Deshalb wurden Prison Break und Haus des Geldes 2 verworfen.
12. **Überraschende Zahl im Bild** beim Hook (Analyse 26.11.: Hooks mit Zahl hielten nach 5 s besser), z. B. „10 CENT IM JAHR“. Seit 01.12. zusammen mit dem Spruch-Hook (Regel 2). Das eigentliche Ergebnis bzw. Urteil kommt weiterhin erst am Ende.
13. Fremde, unversionierte Ordner im Projekt (`design-lab/`, `fonts/`, `nachgerechnet/`, `previews/`, `render.py`, `serien-video/`, `templates/`, `topics.json`) nicht anfassen.
14. **Rechnungen im Bild müssen wörtlich stimmen** (Nutzer 26.11., nach Fehler „100 × 4.000 $ = 366.000 €“ auf der Karte): Umrechnungen immer mit sichtbarem Dollar-Schritt.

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
- **Posten über TikTok Studio (04.12.):** Claude in Chrome, `tiktok.com/tiktokstudio/upload`. Der Datei-Upload im Browser geht nur bis 10 MB, darum eine Upload-Kopie erzeugen: `ffmpeg -i video.mp4 -c:v libx265 -b:v 850k -maxrate 1200k -bufsize 2400k -tag:v hvc1 -c:a aac -b:a 96k -movflags +faststart upload.mp4` (Qualität praktisch gleich). Sound im Studio-Editor unter „Sounds“ wählen (gespeicherte Sounds unter „Favoriten“), Lautstärke -20 dB, Ein-/Ausblenden 1/4 s. Kommerzielle Sounds sind oft nur 60 s lang und lassen sich nicht doppelt einsetzen (nur Sounds aus „Unbegrenzt“); bei längeren Videos dann am Ende 2 s ausblenden. Cover über „Cover bearbeiten → Cover hochladen“ (`cover.png`). Musik nur, wenn der Nutzer sie ausdrücklich will (Regel 6). **Caption beim Posten (Nutzer 04.12.):** kurz wie die bisherigen Posts, also Hook-Satz plus Frage, Emoji, 5 Hashtags, **ohne Ergebnis** (das verrät sonst das Ende). Die lange Fassung mit Quellen bleibt als `caption.lang.txt` im Ordner. Caption eines geposteten Videos ändern: in TikTok Studio unter Beiträge auf den Stift klicken.
- Bausteine seit 04.12. (Friends): Figuren rachel, ross, joey, chandler, monica, phoebe, gunther; Frisur `spiky`; Feld `apron` (Schürze) in `looks.ts`; Requisiten `mug` und `mugpile`; Orte `centralperk` (Sofa) und `centralperkbar` (Theke, Tafel ohne Preise, Schild nur „CAFÉ“). Compare-Szene kann `chips` haben; Urteil-Unterzeile `sub` darf mit `\n` mehrzeilig sein. Figuren mit `layer: "behind"` stehen hinter Sofa oder Theke.
- Bausteine seit 06.12. (Maxton Hall): Figuren ruby, james (Schuluniform ohne Wappen), angus; Orte `bellhouse` (Flur mit Treppe und Liftschiene) und `maxtonhall` (Schloss-Internat außen, ohne Schild); Requisiten `stairlift` (Prop `broken` = Schild „DEFEKT“), `wheelchair` (Ebene fore) + `wheelchairback` (Ebene mid), gleiche x/y, s = Figurenhöhe/620, Figur-Fußpunkt 30·s über dem Boden; Icon `lift` für Punkte- und Vergleichsszene. Vergleichsszene hat jetzt `xL`, `xR`, `vsY` (Spalten weg vom rechten Rand rücken). Untertitel liegen bei y ≈ 1290–1530: Kinn der Figuren darüber halten (Fußpunkt − 0,68·h·heightScale < 1290).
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
- Danach hat der Nutzer die Hook-Regel festgelegt: Frage statt Antwort (Regel 2/3).
- Videos mit eigener Rechnung (Roadtrip, Fässer) laufen gut. TikTok hat Videos wegen Originalität geboostet.
- **Fehler, die nicht wieder passieren dürfen:**
  - Ersatztier, weil es dafür Daten gab (Schaf statt Ziege).
  - Einen Einzelfall-Fakt aufs Ganze angewendet (dreifacher Schadenersatz).
  - Schlusssatz widerspricht der Rechnung.
  - Annahme nicht ausgesprochen.
  - Schildrechnung mit gerundeten Werten geht nicht auf.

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

Bei tbbt-penny, sg-leben, mh-druck und pb-tattoo wurde der Hook nachträglich per Audio-Splice durch eine Frage ersetzt. Ihre `hooks.txt` zeigt noch den alten Hook.

**got-drache** ist die dritte Fassung (`*.v1.*` = Schafe, `*.v2.*` = falsche Logik; nur `video.mp4` hochladen). Die Rechnung:
- Elefantengroßer Drogon: rund 5,8 Ziegen pro Tag, 2.111 im Jahr.
- Bei 3 Drachen rund 6.300 Ziegen, bei 200 € je Ziege rund 1,3 Mio. € pro Jahr.
- Nur bei ständiger Selbstbedienung mit dreifacher Entschädigung: rund 3,8 Mio. €.

Unsicher bleibt der Ziegenpreis (Hofladenpreis eines einzelnen Hofs) und der Kalorienwert (nur über eine Zweitquelle belegt). Optional: Den Wal-Teil (etwa 67–73 s) per Schnitt entfernen.

Ältere Ordner im **Slide-Format** (`air-berlin`, `check24`, `discounter`, `doener`, `kinoticket`, `lego-*`, `netflix-*`, `ryanair`, `schlecker`, `vinted`) gehören zu einem früheren Erklär-Format (Übersicht in `output/GEGENCHECK.md`).

## 8. Offen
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
- Themenvorschläge 07.12. (nach Analyse, noch nicht entschieden):
  - Maxton Hall: Was kostet Rubys Oxford-Traum wirklich? Zum Start von Staffel 3 am 09.12., Zahlen schon in `output/maxton-treppenlift/research.md` (A6), nur Staffel 1/2.
  - Supernatural als Kommentar-Antwort: Wie viele Billard-Spiele müsste Dean für ein Jahr Roadtrip gewinnen? (S1E8 „Bugs“), dabei den Einwand „nicht jede Nacht Motel“ aufgreifen.
  - Modern Family als Kommentar-Antwort (@mr._nice_guy98): Wie viele Häuser müsste Phil als Makler verkaufen, um sein eigenes zu bezahlen?
  - Gilmore Girls: Lorelais Kaffeekonsum (passt zum Winter).
