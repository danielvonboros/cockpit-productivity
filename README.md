# Cockpit

Persönliches Dashboard als Startseite für jeden neuen Tab: Uhr mit Tagesfokus, Pomodoro, Tagesübersicht,
Aufgaben, Notizen und Lesezeichen. Die Kacheln verteilen sich je nach Fensterbreite auf 1 bis 4 Spalten.
React, TypeScript und Vite – derselbe Stack wie die To-do-App.

## Starten

```bash
yarn
yarn dev        # http://localhost:5173
yarn build      # fertige Version in dist/
yarn lint       # Code prüfen
yarn test       # Tests der Tagesübersicht (läuft mit Node, ohne Zusatzpaket)
```

## Als neuen Tab einrichten

Chrome, Edge, Brave, Arc (alles mit Chromium):

1. `yarn build`
2. `chrome://extensions` öffnen (Edge: `edge://extensions`), **Entwicklermodus** einschalten
3. **Entpackte Erweiterung laden** → den Ordner `dist` wählen

Ab jetzt zeigt jeder neue Tab das Cockpit. Nach Änderungen am Code: `yarn build` und in der
Erweiterungsliste auf „Neu laden“ klicken. `public/manifest.json` ist die Erweiterungs-Beschreibung.

Firefox: `about:debugging` → „Temporäres Add-on laden“ → `dist/manifest.json` (bleibt nur bis zum
Neustart, dauerhaft braucht Firefox eine Signatur).

## Als Website (Vercel)

Jeder Push auf `main` geht automatisch auf https://cockpit-productivity.vercel.app online, andere
Branches bekommen eine eigene Vorschau-Adresse. Einstellungen: Vercel-Projekt `cockpit-productivity`,
Preset Vite, Ausgabe `dist`.

Safari: Einstellungen › Allgemein › „Neue Fenster/Tabs öffnen mit: Homepage“ und als Homepage die
Adresse oben eintragen. Eine Safari-Erweiterung bräuchte einen Apple-Developer-Account.

Bis zum Login liegen die Daten auch auf der Website nur im jeweiligen Browser – Safari, Chrome-Erweiterung
und Website haben also getrennte Daten (Umzug per Export/Import).

## Bedienung

- **Uhr**: Flip-Uhr ohne Sekunden. Unter Einstellungen › Persönlich › Uhr stehen zwei Einzeigeruhren mit
  schwarzem Blatt zur Wahl: **Nova** (kurzer grüner Zeiger am Rand, zwölf Striche) und **Uno** (ein Zeiger,
  Skala auf 5 Minuten genau). Bei beiden braucht der Zeiger 12 Stunden für eine Umdrehung.
- **Fokus**: eine Sache für jetzt. Aus „Heute“ wählen oder frei eintippen. Hat die Aufgabe Schritte,
  zeigt die Karte nur den nächsten.
- **Aufgaben**: Heute, Später, Erledigt. Klick auf den Titel öffnet Schritte und Umbenennen.
  ◎ setzt den Fokus, ◷ / ☀ schiebt zwischen Heute und Später. Löschen und Erledigen lassen sich
  rückgängig machen.
- **Pomodoro**: Mitte startet und pausiert, + / − ändern die Zeit um eine Minute, ↺ setzt zurück,
  ⏭ springt zur nächsten Phase. Läuft über alle offenen Tabs hinweg und klingelt nur einmal.
- **Notizen**: Schnellerfassung unten (Enter), ausführlich über +. Speichert beim Tippen.
- **Lesezeichen**: Die Kachel zeigt das Wabenraster als Vorschau. Ein Klick ins leere Feld (oder ⤢)
  öffnet den Lesezeichen-Raum: dort per Ziehen auf dem Hexagon-Raster anordnen, ein Lesezeichen auf
  ein anderes ziehen ergibt einen Ordner, auf einen Ordner ziehen legt es hinein. Ordner öffnen sich
  wie auf dem iPhone und haben ihr eigenes Raster; über den Rand ziehen nimmt etwas heraus.
  Ein Klick auf ein Lesezeichen öffnet die Seite in einem neuen Tab.
  Neu anlegen: das Symbol links in der Adressleiste (oder einen Link) auf die Kachel, in den Raum oder
  in einen Ordner ziehen, eine Adresse mit ⌘V einfügen oder über +. Tabs direkt aus der Tab-Leiste
  lassen die Browser nicht in Webseiten fallen.
- **Heute**: die Tagesübersicht des Assistenten. Sie sagt, wie viele Aufgaben heute offen sind, nennt die
  nächste (den Fokus zuerst, mit dem nächsten Schritt) und listet den Rest. Sie zeigt nur an; abgehakt
  wird in der Aufgaben-Kachel. Mails, Asana und Erinnerungen kommen mit dem Login dazu.
- **Fokusmodus** (oben rechts) blendet alles außer Uhr, Fokus und Pomodoro aus.
- **Kacheln**: am Griff (erscheint beim Darüberfahren) verschieben. Größe über das Feld-Symbol
  daneben oder in den Einstellungen: 1 Feld, 2 nebeneinander, 4 als Quadrat, 8 so breit wie möglich
  und zwei hoch. Große Kacheln nutzen den Platz: Aufgaben als Board (Heute | Später | Erledigt),
  Notizen als Karten, Lesezeichen als große Schnellwahl. Auf dem Handy stehen alle untereinander.

## Daten

Alles liegt im `localStorage` des jeweiligen Browsers (Schlüssel `cockpit:data`). Die Erweiterung und
`yarn dev` haben getrennte Speicher. Umziehen und sichern: Einstellungen › Daten › Exportieren / Importieren.

Icons der Lesezeichen: Der Browser fragt zuerst die Seite selbst (`/favicon.ico`). Liegt dort keins, fragt er
den Icon-Dienst von Google (`gstatic.com`); der erfährt dabei nur Protokoll und Hostnamen des Lesezeichens
(z. B. `https://www.notion.so`), nie den Pfad. Lokale Adressen (`localhost`, IP-Adressen, `.local`, `.lan` …)
werden dem Dienst nie genannt. Kennt auch er die Seite nicht, bleibt der Anfangsbuchstabe. Die Regel steht in
`faviconSources` in `src/lib/links.ts`.

`src/data/store.ts` ist die einzige Stelle, die speichert. Für Login und Sync wird später nur dieses
Modul gegen einen API-Client getauscht; die Oberfläche nutzt ausschließlich `useAppData()` und die
Actions in `src/data/*Actions.ts`. Jede Änderung baut auf dem zuletzt gespeicherten Stand auf, andere
Tabs ziehen per `storage`-Event nach.

## Themes

Standard ist **Notizbuch**: gepunktete Seiten, mit sichtbarer Naht auf einen Ledereinband genäht, angelehnt an
die Notizen-App von iOS 6, gepunktete Moleskine-Hefte und Leuchtturm 1917. Es gibt eine helle und eine dunkle
Fassung; die Einstellung **Automatisch** folgt dem System. Die früheren Designs **Orbit**, **Eclipse** und
**Paper** bleiben wählbar. Wer vor 0.3.0 schon ein Design gewählt hatte, behält es und stellt unter
Einstellungen › Design um.

Ein Theme ist ein Satz CSS-Variablen; Bausteine lesen ausschließlich diese. Neben Farben steuert ein Theme
auch Schrift (`--font`, `--font-note` für Notiztext), Radien, Schatten, den Seitengrund, das Muster der Kacheln
(`--highlight`), Großbuchstaben und Sperrung der Beschriftungen (`--caps`, `--tracking`) und die Naht
(`--stitch`, `--seam`). Der Orbit-Block in `themes.css` setzt die Werte, die andere Themes erben.

Neues Theme:

1. In `src/theme/themes.css` einen Block `:root[data-theme='mein-theme'] { … }` anlegen
   (am einfachsten einen bestehenden kopieren)
2. In `src/theme/themes.ts` einen Eintrag in `THEMES` ergänzen (Id, hell oder dunkel, Farbfelder)
3. In `src/content/settings.ts` unter `themes` Name und Beschreibung eintragen

Produktfakten und Design-Regeln für spätere Gestaltungsarbeit stehen in `PRODUCT.md` und `DESIGN.md`.

## Konventionen

- Eine Code-Datei hat höchstens 300 Zeilen und genau eine Aufgabe.
- Datei-, Ordner- und Bezeichnernamen sind englisch; Kommentare, sichtbare Texte und diese README deutsch.
- Kommentare nur für das „Warum“, das der Code nicht zeigt, höchstens ein, zwei Zeilen.
- Sichtbare Texte stehen nie in Komponenten, sondern in `src/content`, eine Datei pro Bereich.
- Farben, Radien, Schriften und die Grundstile für Knöpfe, Felder und Listen stehen in `src/theme`.
  Bausteine nutzen sie über CSS-Variablen und Klassen wie `btn`, `icon-btn`, `field`, `card`.
- Wiederverwendbare Bausteine liegen in `src/components`, ein Ordner pro Baustein, mit ihrer Stildatei daneben.
- Eine Section ist eine Kachel (oder die Einstellungen). Bausteine, die nur eine Section braucht, liegen
  in deren Ordner. Sobald eine zweite Stelle sie braucht, ziehen sie nach `src/components`.

## Struktur

```
src/
  main.tsx        Einstieg: lädt Schrift und Grundstile, startet die App
  App.tsx         setzt das Theme, zeigt die Seite und lässt den Timer mitlaufen
  pages/          Dashboard: Kopfzeile, Raster aus Kacheln, Einstellungen; welche Section zu welcher Kachel gehört
  sections/       eine Kachel pro Ordner (clock, pomodoro, today, tasks, notes, bookmarks) und settings
  components/     wiederverwendbare Bausteine, ein Ordner pro Baustein
  content/        alle deutschen Texte, eine Datei pro Bereich
  data/           Speicher (`store.ts`), Actions pro Bereich, Startdaten, Backup
  hooks/          gemeinsame React-Hooks: Uhrzeit, Theme, Toast, Rasterplatz einer Kachel
  lib/            Hilfsfunktionen ohne Oberfläche: Datum, Wabenraster, Links, Pomodoro-Regeln, Ton, Kachelgrößen, Zifferblätter
  theme/          Themes (Farben als CSS-Variablen) und Grundstile; `index.css` legt die Reihenfolge fest
  types/          Datenmodell (`models.ts`)
public/           Favicon und `manifest.json` der Browser-Erweiterung
```

Wiederverwendbare Bausteine in `src/components`:

| Baustein | Aufgabe |
| -------- | ------- |
| `Icon` | Zeigt ein Icon nach Namen; die Pfade stehen in `iconPaths.ts` |
| `Logo` | Das Cockpit-Zeichen in der Kopfzeile |
| `Topbar` | Kopfzeile mit Fokusmodus und Einstellungen |
| `Tile` | Rahmen jeder Kachel: Titel, Aktionen, Größen-Knopf und Griff |
| `TileSlot` | Platz im Raster: Größe der Kachel, Ziehen und Ablegen |
| `TileBoundary` | Fängt Fehler einer Kachel ab, damit der Rest sichtbar bleibt |
| `Segmented` | Umschalter mit mehreren Reitern, optional mit Anzahl |
| `TickMeter` | Balkenanzeige, z. B. für Schritte oder Runden |
| `SizeGlyph` | Winziges Bild der Felder, die eine Kachelgröße belegt |
| `SizePicker` | Auswahl der Kachelgröße (1, 2, 4, 8 Felder) |
| `ToastProvider` | Kurze Meldungen am unteren Rand, auf Wunsch mit „Rückgängig“ |

Bausteine, die nur eine Section nutzt, liegen in deren Ordner:

| Section | Bausteine |
| ------- | --------- |
| `sections/clock` | `ClockTile`; die Zifferblätter `FlipClock` (mit `FlipCard`), `NovaClock`, `UnoClock` und ihre Zuordnung in `clockFaces`; `FocusCard` wählt zwischen `FocusPrompt` (Fokus festlegen) und `ActiveFocus` (aktueller Fokus); `StatCard`: Kennzahl mit Icon |
| `sections/pomodoro` | `PomodoroTile`; `Ruler`: Skala mit Restzeit; `ControlPad`: runde Steuerung; `PomodoroEngine`: beendet Phasen über alle Tabs hinweg; `TabTitle`: Restzeit im Tab-Titel |
| `sections/today` | `TodayTile`; `briefing`: stellt aus den Daten zusammen, was heute ansteht (mit Test) |
| `sections/tasks` | `TasksTile`; `TaskItem`: eine Aufgabe; `TaskDetail`: Titel und Schritte; `AddTaskForm` |
| `sections/notes` | `NotesTile`; `NoteEditor`: speichert beim Tippen; `noteText`: Titel und Auszug einer Notiz |
| `sections/bookmarks` | `BookmarksTile`: Vorschau; `BookmarkSpace`: Raum zum Anordnen; `FolderView`: geöffneter Ordner; `BookmarkSheet`: Dialog zum Anlegen und Bearbeiten; `HexBoard` mit `LinkHex`, `FolderHex`, `HexShape`, `HexBadges`, `hexLayout` und `useHexDrag`; `Favicon`; `useUrlDrop`: Links von außen; `useElementSize` |
| `sections/settings` | `SettingsDrawer` mit `ThemeSettings`, `PersonalSettings`, `TileSettings`, `PomodoroSettings`, `DataSettings`; dazu `SwitchRow` und `NumberRow` |

## Changelog

Die Version steht in `package.json` und `public/manifest.json`. Major = erste Stelle, Minor = zweite, Fix = dritte.

**0.4.0** (2026-12-11)
- Ein Klick auf ein Lesezeichen öffnet die Seite in einem neuen Tab; das Cockpit bleibt offen.
- Mehr Lesezeichen zeigen ihr Icon: Liefert die Seite selbst keins, kommt es vom Icon-Dienst von Google
  (siehe „Daten“). Vorher blieb es dann beim Buchstaben, etwa bei Notion, Asana oder Gmail.

**0.3.0** (2026-11-28)
- Neues Standard-Design „Notizbuch“ in heller und dunkler Fassung: gepunktete Seiten, Naht, Ledergrund,
  ruhigere Beschriftungen. „Automatisch“ folgt dem System. Orbit, Eclipse und Paper bleiben wählbar.
- Die Uhr ist eine Flip-Uhr ohne Sekunden; wahlweise die Einzeigeruhren Nova oder Uno mit schwarzem Blatt.
  Die Einstellung „Sekunden anzeigen“ entfällt.
- Standard-Layout ohne Lücke bei drei Spalten: Lesezeichen über die ganze Breite unter den anderen Kacheln.
- Themes steuern jetzt auch Schrift für Notizen, Großbuchstaben, Sperrung, Eckenradius der Knöpfe und die Naht.

**0.2.0** (2026-11-28)
- Neue Kachel „Heute“: Tagesübersicht mit offenen Aufgaben, nächstem Schritt und Zahl der erledigten.
  Sie liest nur. Bestehende Layouts bekommen die Kachel am Ende, neue hinter dem Pomodoro.
- `yarn test` prüft die Logik der Übersicht.

**0.1.1** (2026-11-28)
- Struktur nach dem Vorbild der Pixelgesellen-Website: `components/`, `sections/`, `pages/`, `content/`, `theme/`.
- Keine Datei über 300 Zeilen: die Stildatei (2.478 Zeilen) ist in eine Datei pro Baustein aufgeteilt, der
  Speicher in Kern und Actions pro Bereich, das Wabenraster und die Einstellungen in kleine Bausteine.
- Alle sichtbaren Texte stehen in `src/content`, Kommentare sind deutsch.
- An der Oberfläche ändert sich nichts.

**0.1.0**
- Erste Version: Uhr mit Tagesfokus, Pomodoro, Aufgaben, Notizen, Lesezeichen als Wabenraster mit Ordnern,
  Kachelgrößen, Themes, Browser-Erweiterung für den neuen Tab.
