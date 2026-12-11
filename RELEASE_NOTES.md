# Release-Notes des Forks

Dies sind die Notizen des Forks [fetredlwl/MuPiBox](https://github.com/fetredlwl/MuPiBox). Das Original mit seinen eigenen
Versionen und Notizen ist [splitti/MuPiBox](https://github.com/splitti/MuPiBox/releases) – dort steht, was am MuPiBox selbst
neu ist. Hier steht nur, was dieser Fork **zusätzlich** ändert. Alles Eigene des Forks sitzt hinter Schaltern; ist ein
Schalter aus, verhält sich die Box wie das Original.

Ein Stand heißt `fork-<Datum>-<Name>` (Tag). Installieren: Eltern-App › Einstellungen › Updates › „Fork · Letzter Tag“
(oder „Fork · Entwicklungsstand“ für den laufenden Zweig `wishes`). Zurück zum Original: „Stabil“. Vor jedem Update legt
die Box ein Backup an.

---

## Seit dem letzten Tag (noch ohne Tag)

**Basis jetzt splitti/MuPiBox 5.0.18** (NAS: `.wma` spielt wieder; Neuinstallation mit DietPi ab 10.8).

**Home Assistant: Wünsche-Erweiterung passt jetzt zu Version 0.5.8 der Integration** (vorher 0.5.4). Nach dem HACS-Update
auf 0.5.8 die drei Dateien aus `homeassistant/wishes-extension/` neu einspielen; die alten Dateien passen nicht zu 0.5.8.

**Neu: Playlists und einzelne Songs in der Suche** (alles hinter drei neuen Schaltern unter *Einstellungen › Display &
Bedienung › Suche am Display*; aus = wie bisher)
- **Playlists in der Suche:** Kachel „Playlists“ mit den Playlists, die die Eltern in „Meine Playlists“ für die Suche
  freigeben; das Kind hört sie an und holt sie auf die Startseite. Die Box merkt sich, ob eine Playlist dem eigenen Konto gehört.
- **Kind darf Playlists anlegen:** „Neue Playlist“ – Name über die Tastatur, Reiter wählen; die Playlist entsteht **privat** im
  Spotify-Konto der Box. Wie viele am Tag, ist in der App einstellbar (Vorgabe 5).
- **Einzelne Songs aus Spotify:** Die Spotify-Suche findet auch Songs (explizite nie). Kann das Kind den Song schon hören (Album
  oder ganzer Künstler auf der Box bzw. freigegeben), legt es ihn sofort in eine **eigene** Playlist auf der Startseite (auch eine, die die Eltern selbst dorthin gelegt haben – die Box fragt Spotify, wem sie gehört; die Auswahl kommt immer, auch bei nur einer Playlist); sonst
  wünscht es ihn sich für eine davon, die Eltern geben ihn unter *Bibliothek › Wünsche* frei. Songs lassen sich unter
  „Einträge verwalten“ wieder aus den eigenen Playlists herausnehmen.
- Songs finden: Die ersten drei Songs eines Suchbegriffs stehen vorn; wie bei Spotify sagt jeder Treffer auf dem Cover, was er ist („Song · Fettes Brot“, „Album · …“), Künstler haben ein rundes Bild; jedes Album der Suche
  (auch eines, das schon auf der Box ist) bietet „Songs“ – so kommt das Kind über Künstler und Album bis zum einzelnen Lied.
- Private Playlists: Ihre Titelliste im Player kommt jetzt über den Spotify-Login der Box (Spotify zeigt private Playlists nicht
  öffentlich an – bisher kam „Spotify antwortet gerade nicht“); nach einem neuen oder herausgenommenen Song sofort aktuell.
- **Eigene Seite „Suche am Display“** (*Einstellungen › Display & Bedienung*) mit allen Schaltern der Suche: Lupe, Spotify
  (Wünsche, Songs, Playlists), Podcasts und Radio – jeder Schalter nur noch an einer Stelle; was die Lupe braucht, ist ohne sie grau.
- Für Anlegen und Songs braucht die Box das Recht, private Playlists zu ändern: Beim Einschalten fragt die App gleich nach der
  Spotify-Anmeldung und kommt danach auf die Seite zurück. Die Spotify-Seite und der Einrichtungs-Assistent kennen das Recht
  (der Assistent sagt nicht mehr „Alles eingerichtet“, solange es fehlt).
- „In welche Playlist?“ zeigt mit ✓, in welcher Playlist der Song schon steckt. Die Box merkt sich die Songs jeder eigenen
  Playlist samt Spotifys Versionskennung (`snapshot_id`) und liest sie nur neu, wenn Spotify eine andere Version meldet –
  der ✓ kostet meist keine Anfrage mehr (die Versionen kommen mit derselben Anfrage wie die Playlist-Bilder).
- Zur Auswahl stehen alle Playlists des eigenen Kontos, die für die Suche freigegeben sind – nicht nur die auf der Startseite.
- Titelliste einer Playlist, die das Kind über die Suche abspielt: kommt jetzt auch, wenn die Box die Playlist noch nicht
  kannte (bisher „Spotify antwortet gerade nicht“).
- Künstler in der Trefferliste (Tastatur zugeklappt) sind jetzt wirklich rund – bisher ein rundes Bild in einem eckigen Rahmen,
  weil die Themes jede Kachel einer Liste eckig erzwingen.
- Die Reiter-Kacheln („Wohin?“) und „Songs“ zeigen die Icons der Startseiten-Reiter (Buch, Noten, Radio); der dritte
  Reiter heißt auf dem Display jetzt wie in der App „Radio & Podcasts“.
- Ein Song, den das Kind aus seiner Playlist genommen hat, verschwindet sofort aus der Titelliste: Playlists, die die Box
  selbst ändert, liest sie über den Spotify-Login statt über Spotifys Einbettungsseite (die zeigte den alten Stand noch eine
  Weile).
- Auch der Zähler auf der Abspielseite („1 / 3“) stimmt danach: Das Display fragt die Songs einer Playlist neu ab, wenn sie
  neu gestartet wird und wenn das Kind einen Song hinein- oder herausnimmt (bisher galt die Zahl vom letzten Abspielen).
- Eine eigene Playlist, die in der Spotify-App gelöscht wurde, verschwindet auch aus der Suche (und von der Startseite, wenn das
  Kind sie dorthin gelegt hat) – geprüft höchstens einmal in der Stunde und mit der 6-Stunden-Routine.
- Suche › Podcasts / Radio: die Zeile „Tipps für Kinder“ ist weg – mit ihr war die Seite in den Kinder-Themes höher als der
  Bildschirm und bekam einen senkrechten Scrollbalken.
- **Startseite selbst sortieren** (neuer Schalter unter *Display & Bedienung › Bedienung am Display*, aus = A bis Z wie
  bisher): Lange auf ein Cover drücken, dann die Cover an ihren Platz ziehen – in der Bühnen-Ansicht mit Pfeilen. „A–Z“
  (einmal nachgefragt) sortiert wieder alphabetisch. Neues kommt nach vorne; ein Album zu einem Künstler, der schon da
  ist, ändert seinen Platz nicht. Je Reiter, auf der Box gespeichert (im Backup). Genauso lassen sich die Kacheln am Start der
  Suche sortieren („A–Z“ bringt dort die übliche Reihenfolge zurück). Im Theme „Cover Flow“ nicht verfügbar.
- **Wünsche in der App:** Suchfeld und Seiten (wie bei „Für die Suche freigegeben“), „Alle freigeben“, „Abgelehnte
  löschen“ und ein **Archiv** für Freigaben (durchsuchbar, dort weiter widerrufbar). Zu Beginn jedes Quartals räumt die
  Box die Liste selbst auf: Freigaben ins Archiv, Abgelehnte und Zurückgenommene werden gelöscht. Das Archiv ist im Backup.
- **Alben mit expliziten Songs:** Spotify markiert nur Songs, nicht Alben. Öffnet das Kind ein Spotify-Album, fragt die Box
  einmal dessen Songs ab (einen Tag gemerkt); ist einer explizit, steht dort grau „Nicht für Kinder“ statt „Wünschen“.
  Zusätzlich empfohlen: im Spotify-Konto des Kindes (Family-Verwaltung) „Explizite Inhalte“ sperren.
- **Kind darf eigene Playlists löschen** (neuer Schalter, aus): Playlists, die das Kind selbst angelegt hat, lassen sich unter
  „Einträge verwalten“ ganz löschen (einmal nachgefragt) – weg von der Startseite, aus der Suche und aus seiner
  Spotify-Bibliothek (Spotify selbst löscht Playlists nie). Braucht das Spotify-Recht `user-library-modify` (die App fragt).
- **Widerrufene Song-Freigabe:** Der Song verschwindet aus den Playlists des Kindes (aus der Ziel-Playlist und seinen eigenen),
  außer sein Album oder der ganze Künstler ist anders freigegeben.
- Titelliste privater Playlists: der Weg über den Spotify-Login greift jetzt bei jedem Fehler der öffentlichen Seite.
- Bild der Playlists des Kindes: Spotify bildet es aus den Covern der ersten vier Songs. Die Box holt es eine Minute nach
  einer Änderung, die es betrifft (ein Song kommt in eine Playlist mit weniger als vier Songs, einer der ersten vier geht), dazu
  alle 6 Stunden für alle auf einmal (auch Änderungen aus der Spotify-App) und für Playlists ohne Bild beim Öffnen der Suche –
  vorher blieb eine am Display angelegte Playlist beim Platzhalterbild.
- Home Assistant: Ereignisse für neue Playlists (`created`) und Songs (`kind: "track"`, mit `playlist`); die Wünsche-Erweiterung
  (`search_events.py`) ist dafür aktualisiert. Backup und Wiederherstellung sichern die neue Datei `search-playlists.json` mit.
- Display-Prüfung: Regeln R14–R16; alle neuen Texte in allen Sprachen.
- **„Kontingente trennen“ jetzt von Anfang an an** (*Bibliothek › Spotify › Sync-Einstellungen › Spotify-Sperren*): Sperrt
  Spotify nur die Kataloganfragen (`QUOTA_EXCEEDED`), spielt die Box weiter ab. Bisher war der Schalter nach der Installation
  aus – eine Box, die neu auf den Fork kam, konnte nach ihrer ersten Sperre einen Tag lang kein Spotify abspielen. Wer ihn
  ausgeschaltet hat, behält „aus“ (wie in der MuPiBox vorgesehen).
- Für Entwickler: Der Code des Forks steht jetzt weitgehend in eigenen Dateien (`fork-routes.ts`, `eltern/fork-updates.ts`,
  `mupi-app/fork.js`, `mupi-app/i18n/fork/`, `display-texts-fork.*`, `swiper.component.fork.scss`); splittis Dateien haben nur
  noch kleine Einhänge-Stellen. Das macht den späteren Merge von splittis 5.1 deutlich leichter. Ohne Änderung der Funktion.

**Anleitungen**
- [docs/INSTALLATION.md](docs/INSTALLATION.md): Erstinstallation des Forks auf einer laufenden Standard-MuPiBox per SSH, Prüfen,
  Einrichten, weitere Boxen, Updates, Fehlersuche.
- [docs/HOME_ASSISTANT.md](docs/HOME_ASSISTANT.md): Home Assistant mit dem Fork – Integration von splitti, Koppeln, die
  Wünsche-Erweiterung (`homeassistant/wishes-extension/`, drei Dateien für Version 0.5.4 der Integration; `v1_api.py` übernimmt splittis neue Favoriten-Funktionen aus 0.5.4), Beispiele für Helfer,
  Automationen und Dashboard.

---

## `fork-2026-11-23-spotify-live-suche` – Spotify-Live-Suche

Basis: splitti/MuPiBox 5.0.17. Version auf der Box: `FORK 5.0.17 fork-2026-11-23-spotify-live-suche 77aa80a`
(Installationsbefehl: [docs/INSTALLATION.md](docs/INSTALLATION.md)).

**Neu**
- **Suche am Display, aufgebaut wie die Startseite.** Beim Öffnen kommen runde Kacheln „Bei Spotify suchen“, „Podcasts“,
  „Radio“ und „Einträge verwalten“ – dieselbe Cover-Liste, dieselben Namensschilder (Tippen liest den Namen vor) und
  derselbe Scrollbalken wie auf der Startseite und bei „Weiterhören“. Die Tastatur erscheint erst nach einem Tipp aufs Suchfeld.
  Auch die Detailseiten sind diese Liste: das Cover, daneben „Abspielen“, „Auf die Startseite“ oder „Wünschen“ als
  Cover; die Reiter zur Auswahl ebenso. Ändert ein Design die Startseite, sehen Suche und Detailseiten genauso aus.
- **Spotify live suchen.** Das Kind sucht Alben und Künstler bei Spotify. Eine Kachel schränkt die Suche auf ihre Quelle
  ein; direkt auf der ersten Seite getippt bleibt es eine lokale Suche, die Spotify-Treffer hängen hinten dran.
- **Wünsche.** Was das Kind sich wünscht, geben die Eltern in der App frei oder lehnen es ab. **Freigaben merkt sich die
  Box**: das Kind kann es danach selbst hinzufügen und wieder entfernen. Eine Freigabe lässt sich widerrufen, die
  Wunschliste lässt sich aufräumen (einzeln oder alles Erledigte). Bei einem neuen Wunsch meldet sich Home Assistant.
- **Podcasts und Radio für Kinder.** Eigene Kacheln mit Tipps für Kinder; das Kind darf sie ohne Freigabe hinzufügen. Radio
  hat einen eigenen Schalter wie die Podcasts. Was die Box schon hat, wird nicht noch einmal angeboten.
- **Schon auf der Box?** Spotify-Treffer, die es schon gibt, werden gefunden, aber markiert (Eckzeichen) und lassen sich
  weder wünschen noch hinzufügen. Eckzeichen: **+** kann das Kind holen, **★** kann es sich wünschen, **✓** ist schon da.
- **Einträge verwalten.** Das Kind kann selbst Geholtes auf eine andere Seite verschieben oder entfernen.
- **App: Bibliothek › „Für die Suche freigegeben“.** Neue Seite neben „Wünsche“ mit allem, was für die Suche freigegeben
  ist, und mit dem, was das Kind selbst geholt hat.
- **Updates: „Fork · Letzter Tag“** neben dem Entwicklungsstand – man kommt jederzeit zum letzten benannten Stand zurück.
- Besserer Suchtext („Was möchtest du hören?“) und ein Spotify-Zeichen im Stil der übrigen Symbole.

**Behoben**
- Alben eines Künstlers erschienen beim ersten Öffnen der Künstlerseite nicht.
- Die Suche merkt sich ihre Treffer und fragt beim Zurückgehen nichts noch einmal.

**Für Entwickler**
- `tools/display-check`: eine Prüfung mit erfundenen Daten klickt die Suche bei 1024×600 und 800×480 (auch in
  Cover-Flow-Designs) durch und läuft in `tools/build-deploy.sh`; bricht eine Regel, wird `deploy.zip` nicht gebaut.
- Das Update-Skript nimmt neben einem Zweig auch ein Tag als Ziel.

---

## `fork-wishes-tipps-2026-11-22` – Tipps für Kinder in der Suche

Der Stand vor den Spotify-Wünschen, falls man dorthin zurück möchte.

- Suche am Display: eigene Künstler- und Albumseite, Hinweise nur bei einem echten Problem.
- Podcasts für Kinder, die das Kind ohne Freigabe auf die Startseite holen darf; Tipps für Kinder bei leerem Suchfeld.
- Suche in der Bibliothek, Vorrat „Nur in der Suche“, vom Kind Geholtes in der App entfernen.
- Spotify schonen: Alben gedrosselt laden, Abstand der Hintergrundanfragen einstellbar, Kontingente trennen (nur mit Schalter).
- Updates: neuer Kanal „Fork“ neben Stabil, Beta und Entwicklung.

---

## Dank

MuPiBox ist das Werk des Teams hinter [mupibox.de](https://mupibox.de), allen voran **splitti** und **nero**, und baut auf
[Sonos Kids Controller](https://github.com/Thyraz/Sonos-Kids-Controller) von Thyraz, DietPi, Librespot und weiteren
Projekten auf – die Liste steht in der [README](README.md) („Based on“) und in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
Dieser Fork ist nur eine Ergänzung und steht unter derselben MIT-Lizenz.
