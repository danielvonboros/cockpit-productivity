import { useEffect } from 'react';
import { commonContent } from '../../content/common';
import { pomodoroContent } from '../../content/pomodoro';
import { useAppData } from '../../data/store';
import { formatCountdown } from '../../lib/dates';
import { remainingMs } from '../../lib/pomodoro';
import { useNow } from '../../hooks/useNow';

// Restzeit im Titel des Browser-Tabs, solange der Timer läuft
export function TabTitle() {
  const timer = useAppData().pomodoro;
  const running = timer.status === 'running';
  const now = useNow(1000, running);

  useEffect(() => {
    document.title = running
      ? pomodoroContent.tabTitle(formatCountdown(remainingMs(timer, now)), pomodoroContent.modes[timer.mode])
      : commonContent.pageTitle;
  }, [running, timer, now]);

  useEffect(() => () => void (document.title = commonContent.pageTitle), []);

  return null;
}
