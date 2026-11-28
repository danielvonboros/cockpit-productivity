---
version: 1
slug: "src-pages-dashboard-tsx"
primary_target: "src/pages/Dashboard.tsx"
related_targets: []
---

# Dashboard

Scope: die eine Seite des Cockpits (`src/pages/Dashboard.tsx`) mit allen Kacheln. Mode: Operate.

Audience and job: der Nutzer öffnet einen neuen Tab und will Uhrzeit, Fokus und die Aufgaben des Tages sehen und
weiterarbeiten. Layout, Navigation und Bedienelemente bleiben, wie sie sind.

Unresolved: keine.

## Direction contract

THESIS: Das Cockpit ist ein Notizbuch auf dem Schreibtisch. Jede Kachel ist eine gepunktete Seite, die mit sichtbarem
Faden auf einen Ledereinband genäht ist. Verweigert wird das dunkle Glas-Dashboard mit Leuchtakzenten und gesperrten
Großbuchstaben.

OWN-WORLD: Ledergrund in Cognacbraun (abends fast schwarzes Leder), elfenbein-gelbe Seiten mit 5-mm-Punktraster
(abends schwarzes Papier), Sattlernaht als gestrichelter Faden um jede Seite und unter der Kopfzeile. Tinte dunkelbraun,
Petrol wie Leuchtturm-Leinen für Aktionen und Auswahl, Lesebändchen-Rot für „jetzt“ (Fokus, laufender Timer).
Helvetica Neue für die Oberfläche, Noteworthy nur für Notiztext. Kleine Radien, weiche Papierschatten, kein Glas.

STORY: Alles steht am gewohnten Platz, nur ruhiger und wärmer. Man liest die Zeit von einer Flip-Uhr ab, sieht den
Fokus und was heute ansteht, und fängt an.

FIRST VIEWPORT: Kopfzeile direkt auf dem Leder, darunter eine Naht über die ganze Breite. Im Raster zuerst die
Uhr-Seite (Flip-Uhr groß links, Fokus-Karte rechts, drei Kennzahlen), daneben Pomodoro; darunter Heute und Lesezeichen.
Primäre Aktion: den Fokus festlegen.

FORM: Vom Nutzer festgelegte Welt (iOS-6-Notizen, Moleskine gepunktet, Leuchtturm 1917); sie liefert Schrift, Palette,
Dichte und die Naht als Signatur. Uhr wählbar: Flip, Nova, Uno. seed: none (brief-pinned, no roll)

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
