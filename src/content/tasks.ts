// Texte der Aufgaben-Kachel
export const tasksContent = {
  label: 'Aufgaben',
  listLabel: 'Liste',
  lists: { today: 'Heute', later: 'Später', done: 'Erledigt' },
  empty: {
    today: 'Nichts mehr für heute. Genieß es – oder hol dir etwas aus „Später“.',
    later: 'Hier landet alles, was nicht heute sein muss.',
    done: 'Noch nichts erledigt. Das kommt.',
  },
  add: {
    today: { placeholder: 'Neue Aufgabe für heute …', label: 'Neue Aufgabe für heute' },
    later: { placeholder: 'Für später merken …', label: 'Neue Aufgabe für später' },
    submit: 'Aufgabe hinzufügen',
  },
  clearDone: 'Erledigte entfernen',
  toasts: {
    done: 'Erledigt. Gut gemacht!',
    allDone: 'Alles für heute erledigt. Wow!',
    deleted: 'Aufgabe gelöscht',
    cleared: (count: number) => `${count} erledigte entfernt`,
  },
  item: {
    complete: 'Als erledigt markieren',
    reopen: 'Wieder öffnen',
    steps: (done: number, total: number) => `${done}/${total} Schritte`,
    setFocus: 'Als Fokus setzen',
    releaseFocus: 'Fokus lösen',
    moveToLater: 'Auf später schieben',
    moveToToday: 'Für heute einplanen',
    delete: 'Aufgabe löschen',
    deleteTitle: 'Löschen',
    currentFocus: 'Aktueller Fokus',
  },
  detail: {
    editTitle: 'Titel bearbeiten',
    stepDone: 'Schritt erledigt',
    stepReopen: 'Schritt wieder öffnen',
    stepDelete: 'Schritt löschen',
    stepAdd: 'Schritt hinzufügen',
    firstStepPlaceholder: 'In kleine Schritte zerlegen …',
    nextStepPlaceholder: 'Noch ein kleiner Schritt …',
  },
};
