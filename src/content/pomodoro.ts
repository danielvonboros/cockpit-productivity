import type { PomodoroMode, PomodoroStatus } from '../types/models';

// Texte der Pomodoro-Kachel und der Meldungen am Ende einer Phase
export const pomodoroContent = {
  label: 'Pomodoro',
  phase: 'Phase',
  modes: { focus: 'Fokus', short: 'Pause', long: 'Lange Pause' } satisfies Record<PomodoroMode, string>,
  modeTabs: { focus: 'Fokus', short: 'Pause', long: 'Lang' } satisfies Record<PomodoroMode, string>,
  status: { idle: 'Bereit', running: 'Läuft', paused: 'Pausiert' } satisfies Record<PomodoroStatus, string>,
  remaining: 'Verbleibend',
  unit: 'min',
  goal: (mode: string) => `Ziel · ${mode}`,
  round: 'Runde',
  today: 'Heute',
  todaySummary: (sessions: number, focusTime: string) => `${sessions} × · ${focusTime}`,
  controls: {
    label: 'Timer-Steuerung',
    plus: 'Eine Minute mehr',
    plusTitle: '+1 Minute',
    minus: 'Eine Minute weniger',
    minusTitle: '−1 Minute',
    skip: 'Nächste Phase',
    reset: 'Zurücksetzen',
    start: 'Starten',
    pause: 'Pausieren',
  },
  finished: {
    focus: 'Fokus-Session geschafft. Zeit für eine Pause.',
    short: 'Pause vorbei. Bereit für die nächste Runde?',
    long: 'Lange Pause vorbei. Neue Runde, neues Glück.',
  } satisfies Record<PomodoroMode, string>,
  tabTitle: (countdown: string, mode: string) => `${countdown} · ${mode}`,
};
