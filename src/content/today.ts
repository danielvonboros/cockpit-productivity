// Texte der Kachel „Heute“: die Tagesübersicht des Assistenten
export const todayContent = {
  label: 'Heute',
  headline: {
    nothing: 'Für heute ist nichts offen.',
    allDone: (done: number) => `Alles erledigt. ${done} heute geschafft.`,
    open: (open: number) => (open === 1 ? 'Heute ist 1 Aufgabe offen.' : `Heute sind ${open} Aufgaben offen.`),
    doneSoFar: (done: number) => `${done} schon erledigt.`,
  },
  next: 'Als Nächstes',
  focus: 'Dein Fokus',
  nextStep: (step: string) => `Nächster Schritt: ${step}`,
  pending: 'Noch nicht verbunden: Mails, Asana und Erinnerungen. Sie kommen mit dem Login dazu.',
};
