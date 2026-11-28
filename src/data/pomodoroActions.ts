import type { PomodoroMode } from '../types/models';
import { toLocalDate } from '../lib/dates';
import { MAX_PHASE_MIN, MIN_PHASE_MIN, idlePhase, nextPhase, remainingMs } from '../lib/pomodoro';
import { bumpStats } from './stats';
import { update } from './store';

export function pomodoroToggle() {
  update((current) => {
    const timer = current.pomodoro;
    const now = Date.now();
    if (timer.status === 'running') {
      return { ...current, pomodoro: { ...timer, status: 'paused', remainingMs: remainingMs(timer, now), endsAt: undefined } };
    }
    return { ...current, pomodoro: { ...timer, status: 'running', endsAt: now + timer.remainingMs } };
  });
}

export function pomodoroStartFocus() {
  update((current) => {
    const timer = current.pomodoro;
    if (timer.mode === 'focus' && timer.status === 'running') return current;
    const base = timer.mode === 'focus' ? timer : idlePhase('focus', current.settings.pomodoro, timer.cycleDone);
    return { ...current, pomodoro: { ...base, status: 'running', endsAt: Date.now() + base.remainingMs } };
  });
}

export function pomodoroReset() {
  update((current) => ({
    ...current,
    pomodoro: idlePhase(current.pomodoro.mode, current.settings.pomodoro, current.pomodoro.cycleDone),
  }));
}

export function pomodoroSetMode(mode: PomodoroMode) {
  update((current) => ({ ...current, pomodoro: idlePhase(mode, current.settings.pomodoro, current.pomodoro.cycleDone) }));
}

// Springt zur nächsten Phase; eine übersprungene Fokus-Runde zählt nicht
export function pomodoroSkip() {
  update((current) => {
    const timer = current.pomodoro;
    const next = timer.mode === 'focus' ? { mode: 'short' as const, cycleDone: timer.cycleDone } : nextPhase(timer, current.settings.pomodoro);
    return { ...current, pomodoro: idlePhase(next.mode, current.settings.pomodoro, next.cycleDone) };
  });
}

// ± ganze Minuten auf den laufenden oder wartenden Timer
export function pomodoroAdjust(deltaMin: number) {
  update((current) => {
    const timer = current.pomodoro;
    const delta = deltaMin * 60_000;
    const left = remainingMs(timer, Date.now()) + delta;
    if (left < MIN_PHASE_MIN * 60_000 || left > MAX_PHASE_MIN * 60_000) return current;
    const sessionMs = Math.max(timer.sessionMs + delta, left);
    const pomodoro =
      timer.status === 'running' && timer.endsAt !== undefined
        ? { ...timer, endsAt: timer.endsAt + delta, sessionMs }
        : { ...timer, remainingMs: left, sessionMs };
    return { ...current, pomodoro };
  });
}

// Jeder offene Tab ruft das auf, sobald der Timer bei null ist. Nur der erste Aufruf für eine Endzeit
// ändert etwas; er gibt die beendete Phase zurück, damit nur dieser Tab den Ton spielt.
export function pomodoroComplete(expectedEndsAt: number): PomodoroMode | undefined {
  let finished: PomodoroMode | undefined;
  update((current) => {
    const timer = current.pomodoro;
    if (timer.status !== 'running' || timer.endsAt !== expectedEndsAt) return current;
    finished = timer.mode;
    const settings = current.settings.pomodoro;
    const stats =
      timer.mode === 'focus'
        ? bumpStats(current.stats, toLocalDate(new Date(expectedEndsAt)), {
            sessions: 1,
            focusMinutes: Math.round(timer.sessionMs / 60_000),
          })
        : current.stats;
    const next = nextPhase(timer, settings);
    const idle = idlePhase(next.mode, settings, next.cycleDone);
    const autoStart = next.mode !== 'focus' && settings.autoStartBreaks;
    return {
      ...current,
      stats,
      pomodoro: autoStart ? { ...idle, status: 'running', endsAt: Date.now() + idle.remainingMs } : idle,
    };
  });
  return finished;
}
