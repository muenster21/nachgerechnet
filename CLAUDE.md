# nachrechner (Ordner nachgerechnet): Kurzregeln für jede Sitzung

**Zuerst `UEBERGABE.md` lesen.** Dort stehen alle Regeln, Stimme, Ablauf, Videoliste und offene Punkte. Vor dem Ende jeder Sitzung `UEBERGABE.md` und `output/<slug>/STATUS.md` aktualisieren, dann committen und pushen.

Das Wichtigste in Kürze:
- Sortiment (seit 07.12.): Serien, Filme und Videospiele, alles, was man in echt nachrechnen kann. Wo unten „Serie“ steht, gilt dasselbe für Film und Spiel.
- Einstieg (seit 10.12., ersetzt die Regel vom 07.12.):
  - Erster Satz = Bild aus dem Leben der Figur in höchstens 8 Wörtern, dann sofort die Frage („Fünfzehn Staffeln Monster jagen. Kein Gehalt. Wie bezahlen Sam und Dean das?“).
  - Kein Etikett vorne („<Serie> in echt:“), keine Zahlenkette, in den ersten 5 s höchstens eine Zahl.
  - Erstes Bild: kurzer Titel (höchstens 5 Wörter) und Figur; eine Zahl frühestens ab 1,5 s.
  - Spruch aus der Serie optional (nur mit belegtem Wortlaut, `SPRUECHE.md`). Keine schockierten Fragen.
- Themen: Leben und Geld einer Figur statt Gegenstände umrechnen. Videospiele vorerst pausiert.
- Mitte: Die Antwort kommt am Ende (Test „Ergebnis vorne“ beendet). Die Rechnung ist eine Kette offener Fragen: Jeder Schritt beantwortet die letzte Frage und wirft eine neue auf, ohne „Stufe eins: …“. Die letzte Stufe holt die Zahl in den Alltag des Zuschauers. Bei Sekunde 20–30 kommt eine Zwischenzahl. Figuren tragen beim ersten Auftritt ein Namensschild.
- Ruhiges Bild (Regel 22): neben den Untertiteln höchstens zwei Textelemente, höchstens eine Zahl gleichzeitig, höchstens ein Chip pro Szene.
- Länge 62–70 s, etwa 140–160 Wörter. Keine Musik.
- Ende in drei Teilen, mit dem Urteil vertont, danach sofort Schluss:
  1. Aufruf direkt vor der Endzahl, mit Nutzen oder Ziel („Folg mir, dann rechne ich als Nächstes <Serie A> oder <Serie B>.“).
  2. Endzahl mit Stempel.
  3. Eine Aufgabe für die Kommentare („Jetzt du: …? 👇“).
- Caption kurz (seit 10.12.): Einstiegsfrage mit 1–2 Emojis, genau 5 Hashtags, „Stimme KI-generiert“. Nichts weiter. Beim Upload den TikTok-Schalter „KI-generierte Inhalte“ setzen. Posten zwischen 17 und 21 Uhr.
- Treffer (ab etwa 3.000 Aufrufen in 48 h): binnen 72 h 2–3 Varianten (Regel 19).
- Jedes Video auch als Kopie auf YouTube Shorts und Instagram Reels (Regel 16). Strategie: `UEBERGABE.md` Abschnitte 6a und 6c (Vorbild-Analyse).
- Thema muss echten Mehrwert haben, also nichts, was die Serie selbst auflöst.
- Text vor dem Vertonen vom Agenten `skript-pruefer` prüfen und vom Nutzer freigeben lassen. Kontaktbogen vor dem Render zeigen, außer der Nutzer sagt „ohne mich zu fragen“.
- Stimme Markus: voice_id `IeQubAjK1ujbppIdhJw4`, Modell `eleven_v4` über den ElevenLabs-Connector.
- Agenten: `rechercheur` (Recherche), `skript-pruefer` (Logik und Regeln), `bild-pruefer` (Kontaktbogen und Stichproben).
- Keine API-Keys, kein Referenzvideo und keine privaten Daten ins Repo (es ist öffentlich). Die private E-Mail-Adresse des Nutzers nie verwenden.
- Antworten auf Deutsch, in einfacher Sprache.
