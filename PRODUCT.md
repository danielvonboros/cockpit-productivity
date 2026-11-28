# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Zuerst Daniel selbst: Designer und Entwickler, der seinen Tag über die Startseite jedes neuen Browser-Tabs organisiert.
Später, mit dem Login, auch andere Menschen mit demselben Bedarf. Das Werkzeug soll neurodivergenten Arbeitsweisen
entgegenkommen: eine Sache nach der anderen, wenig Überforderung, nichts geht verloren.

## Product Purpose

Cockpit zeigt beim Öffnen eines neuen Tabs alles, was den Tag trägt: Uhr mit Tagesfokus, Pomodoro-Timer, Tagesübersicht,
Aufgaben mit kleinen Schritten, Notizen und Lesezeichen. Erfolg heißt: Der Tag lässt sich dort planen und abarbeiten,
ohne eine weitere App zu öffnen und ohne App-Store-Kosten.

## Positioning

Die ganze Tagesorganisation liegt auf der Seite, die man ohnehin dutzendfach am Tag sieht. Die Daten bleiben lokal,
bis der Nutzer sich bewusst für ein Konto entscheidet; angebundene Dienste werden nur gelesen.

## Operating Context

- Läuft als Browser-Erweiterung für den neuen Tab (Chrome) und als Website, etwa als Safari-Startseite.
- Wird tagsüber am Schreibtisch und abends bei wenig Licht etwa gleich oft genutzt.
- Meist sind mehrere Tabs gleichzeitig offen; der Stand muss in allen derselbe sein.

## Capabilities and Constraints

- Vorhanden: Kacheln in wählbarer Größe (1, 2, 4, 8 Felder), Fokusmodus, mehrere umschaltbare Designs, Backup als Datei.
- Speicher derzeit im `localStorage`; Login und Sync (Supabase) sind geplant, aber noch nicht gebaut.
- Geplante Anbindungen nur lesend: Asana, Postfach, Apple Erinnerungen über einen Kurzbefehl. Der Assistent
  („Heute“) zeigt an und ändert nichts.
- Code-Regeln stehen in der README unter „Konventionen“ (höchstens 300 Zeilen pro Datei, Texte in `src/content`,
  Gestaltungswerte in `src/theme`).

## Brand Commitments

- Arbeitsname „Cockpit“.
- Vom Nutzer als verbindlich genannte Vorbilder für das neue Standard-Design: die Notizen-App von iOS 6 mit ihren
  warmen Farben und dem genähten Rand, gepunktete Moleskine-Hefte, Leuchtturm 1917.
- Uhr: Flip-Uhr ohne Sekunden; wahlweise Analoguhr im Stil der Botta Nova oder Botta Uno in Schwarz.
- Die früheren Designs (Orbit, Eclipse, Paper) bleiben wählbar.

## Product Principles

1. Eine Sache nach der anderen: Der Fokus und der nächste kleine Schritt stehen vor allem anderen.
2. Nichts geht verloren: Löschen und Abhaken lassen sich rückgängig machen, Text speichert sich selbst.
3. Lesen vor Schreiben: Fremde Dienste und der Assistent bekommen nur Leserechte.
4. Vertraute Bedienung: Knöpfe, Felder und Listen verhalten sich so, wie man es kennt.

## Accessibility & Inclusion

Reduzierte Bewegung wird beachtet. Alles ist per Tastatur erreichbar; Statuswechsel werden nie nur über Farbe gezeigt.
