---
name: Cockpit
description: Persönliches Dashboard für den neuen Tab, gestaltet als Notizbuch mit genähten, gepunkteten Seiten
colors:
  leather: "#6b4a33"
  page: "#f3ead0"
  page-solid: "#f6efd9"
  card: "#fbf7e8"
  card-pressed: "#e9dfbf"
  ink: "#33261b"
  ink-muted: "#665442"
  ink-faint: "#7a6652"
  petrol: "#1f6b6f"
  on-petrol: "#fdf9ec"
  ribbon-red: "#b83a2a"
  mustard: "#8f5a08"
  thread: "#f0dcb4"
  on-leather: "#f6ecd6"
  on-leather-muted: "#e3d0ae"
  flip-black: "#14161a"
  dial-black: "#0f1012"
  dial-green: "#54e07c"
  night-leather: "#281b12"
  night-page: "#2b2622"
  night-card: "#37312b"
  night-ink: "#efe6d2"
  night-petrol: "#7cc4c0"
typography:
  body:
    fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0.024em"
  headline:
    fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0em"
  numeral:
    fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  flip:
    fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif"
    fontSize: "118px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  note:
    fontFamily: "'Noteworthy', 'Marker Felt', 'Helvetica Neue', Helvetica, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  sm: "5px"
  md: "7px"
  lg: "10px"
  control: "8px"
spacing:
  card-gap: "8px"
  tile-gap: "16px"
  tile-padding: "20px"
  stitch-offset: "5px"
components:
  button-primary:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.on-petrol}"
    rounded: "{rounded.control}"
    height: "38px"
    padding: "0 16px"
  button-default:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "38px"
    padding: "0 16px"
  button-default-hover:
    backgroundColor: "{colors.card-pressed}"
  tile:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  flip-card:
    backgroundColor: "{colors.flip-black}"
    textColor: "{colors.on-leather}"
    typography: "{typography.flip}"
---

# Design System: Cockpit

## Overview

**Creative North Star: "Das Notizbuch auf dem Schreibtisch"**

Das Cockpit sieht aus wie ein aufgeschlagenes Notizbuch: Jede Kachel ist eine gepunktete Seite, die mit sichtbarem
Faden auf einen Ledereinband genäht ist. Die Vorbilder hat der Nutzer festgelegt: die Notizen-App von iOS 6,
gepunktete Moleskine-Hefte und Leuchtturm 1917. Die Welt liefert Schrift, Palette, Dichte und die Naht. Aufbau,
Navigation und Bedienelemente bleiben die eines Werkzeugs, das man dutzendfach am Tag benutzt.

Es gibt zwei Fassungen derselben Welt: am Tag helle Seiten auf cognacbraunem Leder, am Abend schwarzes Papier auf
dunklem Leder. Die Einstellung „Automatisch“ folgt dem System. Die älteren Designs Orbit, Eclipse und Paper bleiben
wählbar, sind aber nicht Teil dieses Systems; neue Gestaltung richtet sich nach dem Notizbuch.

**Key Characteristics:**

- Seiten mit Punktraster auf einem Ledergrund, kein Glas und keine Leuchteffekte
- Eine Naht aus gestricheltem Faden um jede Seite und unter der Kopfzeile
- Dunkelbraune Tinte, Petrol für Aktionen, Lesebändchen-Rot für „jetzt“
- Beschriftungen in normaler Schreibweise, ohne gesperrte Großbuchstaben
- Kleine Radien und weiche Papierschatten
- Eine Flip-Uhr mit schwarzen Klappen; wahlweise zwei schwarze Einzeigeruhren

## Colors

Warme Papier- und Ledertöne tragen die Fläche, zwei Farben erledigen Aufgaben.

### Primary

- **Leinen-Petrol** (`petrol`): Hauptaktion („Erledigt“, „Speichern“), aktiver Fokusmodus, Fokus-Ring, Textmarke und
  Auswahl. Text darauf steht in `on-petrol`.

### Secondary

- **Lesebändchen-Rot** (`ribbon-red`): markiert, was gerade läuft oder gilt, also den aktuellen Fokus, den laufenden
  Timer und die Marke auf der Timer-Skala. Auch für Fehlermeldungen in Formularen.

### Tertiary

- **Senf** (`mustard`): der pausierte Timer.

### Neutral

- **Cognac-Leder** (`leather`): der Seitengrund. Text und Symbole darauf stehen in `on-leather` und
  `on-leather-muted`.
- **Seite** (`page`): die Fläche jeder Kachel, mit Punktraster. `page-solid` ist dieselbe Seite ohne Raster für
  Einstellungen, Dialoge und Meldungen.
- **Karte** (`card`): Einträge auf einer Seite wie Aufgaben, Notizen und Kennzahlen. Sie decken das Punktraster ab.
  `card-pressed` ist der Zustand beim Darüberfahren und die gewählte Stufe in Umschaltern.
- **Tinte** (`ink`, `ink-muted`, `ink-faint`): Text in drei Stufen. `ink-faint` ist nur für Platzhalter und
  Nebenangaben.
- **Faden** (`thread`): die Naht.
- **Nacht** (`night-leather`, `night-page`, `night-card`, `night-ink`, `night-petrol`): dieselben Rollen in der
  dunklen Fassung.
- **Uhr** (`flip-black`, `dial-black`, `dial-green`): Klappen und Zifferblätter. Sie sind in jeder Fassung schwarz.

### Named Rules

**Die Zwei-Farben-Regel.** Petrol heißt „das kannst du tun oder hast du gewählt“, Rot heißt „das läuft jetzt“.
Keine der beiden Farben wird als Schmuck benutzt.

**Die Leder-Regel.** Auf dem Ledergrund steht nur, was zur Kopfzeile gehört. Inhalte liegen immer auf einer Seite.

## Typography

**Body Font:** Helvetica Neue (mit Helvetica, Arial, system-ui)
**Note Font:** Noteworthy (mit Marker Felt, Helvetica Neue)

**Character:** Die Oberfläche spricht in der nüchternen Schrift von iOS 6. Handschrift gibt es nur dort, wo der
Nutzer selbst geschrieben hat.

### Hierarchy

- **Flip** (700, Größe 72 % der Klappenhöhe): nur die Ziffern der Flip-Uhr.
- **Numeral** (400, 34 bis 48 px, Ziffern mit gleicher Breite): Restzeit des Timers.
- **Headline** (400, 18 px, Zeilenhöhe 1,35): der Satz der Tagesübersicht, der Fokus-Titel (20 bis 28 px).
- **Body** (400, 15 px, Zeilenhöhe 1,45): Aufgaben, Einträge, Dialoge.
- **Label** (600, 12 px, Sperrung 0,024 em, normale Schreibweise): Titel von Kacheln und Gruppen.
- **Note** (Noteworthy 400, 15 px, Zeilenhöhe 1,6): Titel und Text von Notizen.

### Named Rules

**Die Notizblock-Regel.** Noteworthy steht ausschließlich für Notiztext. Knöpfe, Beschriftungen und Zahlen bleiben
in Helvetica Neue.

**Die Klartext-Regel.** Beschriftungen stehen in normaler Schreibweise. Gesperrte Großbuchstaben gehören zum
Orbit-Design und kommen im Notizbuch nicht vor.

## Layout

Ein Raster aus gleich breiten Spalten: eine Spalte auf dem Handy, zwei ab 760 px, drei ab 1200 px, vier ab 1900 px.
Eine Kachel belegt 1, 2, 4 oder 8 Felder; ein Feld ist etwa halb so hoch wie das Fenster (340 bis 520 px).
Zwischen den Kacheln liegen 14 bis 20 px, damit die Naht (5 px außerhalb der Kante) Platz hat. In einer Kachel gilt
ein Abstand von 16 px zwischen Blöcken und 8 px zwischen Karten einer Liste. Listen scrollen innerhalb ihrer Kachel.

## Elevation & Depth

Papier liegt auf Leder. Tiefe entsteht durch einen weichen Schatten unter der Seite und eine helle Kante oben,
nie durch Unschärfe oder Leuchten.

### Shadow Vocabulary

- **Seite** (`inset 0 1px 0` hell, `0 2px 3px` und `0 14px 24px -14px` dunkelbraun): jede Kachel.
- **Klappe** (`0 2px 3px` und ein weicher Schatten nach unten): die Karten der Flip-Uhr.
- **Zifferblatt** (weicher Schlagschatten 10 px nach unten): die Analoguhren.

### Named Rules

**Die Papier-Regel.** Flächen sind deckend. Durchscheinende Flächen mit Unschärfe gibt es im Notizbuch nicht.

## Shapes

Seiten haben leicht gerundete Ecken wie ein Notizbuch (10 px), Karten 7 px, Felder 5 px, Knöpfe 8 px. Runde Formen
bleiben den Symbol-Knöpfen, dem Abhak-Kreis und den Uhren vorbehalten. Lesezeichen sitzen in Waben.

Die Naht ist die Signatur: ein gestrichelter Faden (1,5 px) läuft 5 px außerhalb um jede Kachel und als Linie unter
der Kopfzeile. Das Punktraster (Punkte im Abstand von 17 px) liegt auf jeder Seite und im Lesezeichen-Raum.

## Components

### Buttons

- **Shape:** gerundetes Rechteck (8 px), 38 px hoch.
- **Primary:** Petrol mit hellem Text; eine Hauptaktion pro Ansicht.
- **Default:** Karte mit Tintentext und feiner Kante; beim Darüberfahren `card-pressed`.
- **Ghost:** ohne Fläche in gedämpfter Tinte, für Nebenaktionen wie „Abbrechen“.
- **Symbol-Knopf:** rund, 34 px, gedämpfte Tinte; aktiv in Petrol auf zartem Petrol.

### Chips

- **Style:** feine Kante, gedämpfte Tinte, 8 px Radius. Für Vorschläge wie Aufgaben, die sich als Fokus anbieten.

### Cards / Containers

- **Kachel:** eine Seite mit Punktraster, 10 px Radius, 20 px Innenabstand, Papierschatten und Naht.
- **Karte:** deckende hellere Fläche mit feiner Kante, 7 px Radius; für Einträge auf einer Seite.
- Karten stehen nie in Karten.

### Inputs / Fields

- **Feld:** Kartenfläche, feine Kante, 5 px Radius. Im Fokus wird die Kante Petrol.
- **Eingabezeile:** Feld mit rundem Plus-Knopf rechts, am unteren Rand einer Kachel.

### Navigation

- **Kopfzeile:** liegt auf dem Leder. Zeichen und Name links, Fokusmodus und Einstellungen rechts, darunter die Naht.
- **Umschalter:** Reiter in einer Kartenfläche; die gewählte Stufe liegt auf `card-pressed`.

### Naht

Der Faden gehört zur Kachel und zur Kopfzeile. Dialoge, Einstellungen und Meldungen haben keine Naht.

### Flip-Uhr

Zwei schwarze Klappen für Stunden und Minuten, ohne Sekunden. Beim Minutenwechsel klappt die obere Hälfte herunter
und die untere auf (zusammen etwa eine halbe Sekunde). Das ist die einzige inszenierte Bewegung der Seite.

### Zifferblätter

Zwei Einzeigeruhren mit schwarzem Blatt und schmalem Stahlrand. **Nova:** zwölf feine Striche und ein kurzer grüner
Zeiger am Rand. **Uno:** Ziffern 1 bis 12, eine Skala in 5-Minuten-Schritten und ein weißer Zeiger. Der Zeiger
braucht 12 Stunden für eine Umdrehung. Die Uhrzeit steht zusätzlich als Text für Screenreader bereit.

## Do's and Don'ts

### Do:

- Inhalte auf eine Seite legen und Einträge darauf als Karten zeigen.
- Petrol für Aktionen und Auswahl, Rot für das, was gerade läuft.
- Neue Gestaltungswerte als Variable in `src/theme/themes.css` anlegen, für die helle und die dunkle Fassung.
- Bewegung nur für Zustandswechsel einsetzen und reduzierte Bewegung beachten.

### Don't:

- Keine durchscheinenden Flächen, Unschärfe oder Leuchtränder.
- Keine gesperrten Großbuchstaben.
- Noteworthy nicht außerhalb von Notiztext verwenden.
- Die Naht nicht als Schmuck auf Karten, Knöpfe oder Dialoge übertragen.
- Die Zifferblätter nicht einfärben; sie bleiben schwarz.
