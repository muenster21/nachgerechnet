# nachrechner (Ordner nachgerechnet): Kurzregeln für jede Sitzung

**Zuerst `UEBERGABE.md` lesen.** Dort stehen alle Regeln, Stimme, Ablauf, Videoliste und offene Punkte. Vor dem Ende jeder Sitzung `UEBERGABE.md` und `output/<slug>/STATUS.md` aktualisieren, dann committen und pushen.

Das Wichtigste in Kürze:
- Sortiment (seit 07.12.): Serien, Filme und Videospiele, alles, was man in echt nachrechnen kann. Wo unten „Serie“ steht, gilt dasselbe für Film und Spiel.
- Hook (seit 07.12.):
  - Der erste Satz nennt die Serie und spricht den Zuschauer an („du“, „dein“) oder holt die Rechnung nach Deutschland.
  - Das erste Bild zeigt Serie, Figur und eine überraschende Zahl.
  - Ein Spruch aus der Serie ist optional (nur mit belegtem Wortlaut, `SPRUECHE.md`). Keine schockierten Fragen.
  - Derselbe Suchsatz steht im ersten Satz, als Titel im Bild und in Caption-Zeile 2.
- Mitte: Die Antwort kommt am Ende, außer im Test „Ergebnis vorne“ (3 + 3 Videos, Gruppe in `STATUS.md`). Die Rechnung läuft in nummerierten Stufen, die sich steigern; die letzte Stufe holt die Zahl in den Alltag des Zuschauers. Bei Sekunde 20–30 kommt eine Zwischenzahl. Figuren tragen beim ersten Auftritt ein Namensschild.
- Länge 62–70 s, etwa 140–160 Wörter. Keine Musik.
- Ende in drei Teilen, mit dem Urteil vertont, danach sofort Schluss:
  1. Aufruf direkt vor der Endzahl, mit Nutzen oder Ziel („Folg mir, dann rechne ich als Nächstes <Serie A> oder <Serie B>.“).
  2. Endzahl mit Stempel.
  3. Eine Aufgabe für die Kommentare („Jetzt du: …? 👇“).
- Caption: Zeile 1 „Schick das dem, der … 👇“, Zeile 2 der Suchsatz, dann Zahl mit Quelle, „Ehrlich: …“, die Kommentar-Aufgabe, genau 5 Hashtags und „Stimme KI-generiert“. Beim Upload den TikTok-Schalter „KI-generierte Inhalte“ setzen.
- Treffer (ab etwa 3.000 Aufrufen in 48 h): binnen 72 h 2–3 Varianten (Regel 19).
- Jedes Video auch als Kopie auf YouTube Shorts und Instagram Reels (Regel 16). Strategie: `UEBERGABE.md` Abschnitte 6a und 6c (Vorbild-Analyse).
- Thema muss echten Mehrwert haben, also nichts, was die Serie selbst auflöst.
- Text vor dem Vertonen vom Agenten `skript-pruefer` prüfen und vom Nutzer freigeben lassen. Kontaktbogen vor dem Render zeigen, außer der Nutzer sagt „ohne mich zu fragen“.
- Stimme Markus: voice_id `IeQubAjK1ujbppIdhJw4`, Modell `eleven_v4` über den ElevenLabs-Connector.
- Agenten: `rechercheur` (Recherche), `skript-pruefer` (Logik und Regeln), `bild-pruefer` (Kontaktbogen und Stichproben).
- Keine API-Keys, kein Referenzvideo und keine privaten Daten ins Repo (es ist öffentlich). Die private E-Mail-Adresse des Nutzers nie verwenden.
- Antworten auf Deutsch, in einfacher Sprache.
