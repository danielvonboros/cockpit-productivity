// Inhalte für den ersten Start: ein paar Einträge, die das Cockpit durch Benutzen erklären
export const starterContent = {
  tasks: {
    setup: {
      title: 'Cockpit als neuen Tab einrichten',
      steps: ['yarn build ausführen', 'chrome://extensions öffnen, Entwicklermodus an', '„Entpackte Erweiterung laden“ → Ordner dist'],
    },
    focus: 'Eine Sache als Fokus wählen',
    bookmarks: 'Eigene Lesezeichen anlegen',
  },
  bookmarks: {
    links: [
      { title: 'Claude', url: 'https://claude.ai' },
      { title: 'Figma', url: 'https://www.figma.com' },
    ],
    folder: {
      name: 'Entwicklung',
      links: [
        { title: 'GitHub', url: 'https://github.com' },
        { title: 'Vercel', url: 'https://vercel.com' },
      ],
    },
  },
  welcomeNote: `Willkommen im Cockpit

Kurz erklärt:
• Aufgaben: Klick auf den Titel öffnet kleine Schritte. ◎ macht eine Aufgabe zum Fokus.
• Pomodoro: Die Mitte startet und pausiert, + und − ändern die Zeit, ↺ setzt zurück, ⏭ springt zur nächsten Phase.
• Lesezeichen: Klick ins Feld öffnet den Lesezeichen-Raum. Dort per Ziehen anordnen, ein Lesezeichen auf ein anderes ziehen ergibt einen Ordner. Neue Seiten: Adresse hineinziehen oder einfügen.
• Kacheln lassen sich am Griff oben rechts verschieben. Größe, Sichtbarkeit und Design unter Einstellungen.
• Fokusmodus (oben rechts) blendet alles außer Uhr, Fokus und Timer aus.
• Alles bleibt lokal in diesem Browser. Sicherung: Einstellungen › Daten › Exportieren.`,
};
