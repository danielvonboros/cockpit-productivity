import type { AppData, Id, LocalDate } from '../../types/models';

export interface BriefingItem {
  id: Id;
  title: string;
  isFocus: boolean;
  stepsDone: number;
  stepsTotal: number;
  // Der nächste offene Schritt, falls die Aufgabe in Schritte zerlegt ist
  nextStep?: string;
}

export interface Briefing {
  // Offene Aufgaben für heute, der Fokus zuerst
  open: BriefingItem[];
  doneToday: number;
}

// Liest nur: stellt aus den gespeicherten Daten zusammen, was heute ansteht.
// Weitere Quellen (Mails, Asana, Erinnerungen) kommen später als eigene Listen dazu.
export function buildBriefing(data: AppData, today: LocalDate): Briefing {
  const open = data.tasks
    .filter((task) => task.list === 'today' && !task.done)
    .map((task) => ({
      id: task.id,
      title: task.title,
      isFocus: task.id === data.focusTaskId,
      stepsDone: task.steps.filter((step) => step.done).length,
      stepsTotal: task.steps.length,
      nextStep: task.steps.find((step) => !step.done)?.title,
    }))
    // sort ist stabil: außer dem Fokus behält alles seine Reihenfolge
    .sort((a, b) => Number(b.isFocus) - Number(a.isFocus));

  return { open, doneToday: data.stats[today]?.tasksDone ?? 0 };
}
