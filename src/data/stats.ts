import type { AppData, DayStats, LocalDate } from '../types/models';

const EMPTY_DAY: DayStats = { tasksDone: 0, focusMinutes: 0, sessions: 0 };

export function dayStats(source: AppData, date: LocalDate): DayStats {
  return source.stats[date] ?? EMPTY_DAY;
}

export function bumpStats(stats: AppData['stats'], date: LocalDate, delta: Partial<DayStats>): AppData['stats'] {
  const current = stats[date] ?? EMPTY_DAY;
  return {
    ...stats,
    [date]: {
      tasksDone: Math.max(0, current.tasksDone + (delta.tasksDone ?? 0)),
      focusMinutes: current.focusMinutes + (delta.focusMinutes ?? 0),
      sessions: current.sessions + (delta.sessions ?? 0),
    },
  };
}
