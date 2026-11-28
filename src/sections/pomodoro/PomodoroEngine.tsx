import { useEffect } from 'react';
import { pomodoroContent } from '../../content/pomodoro';
import { pomodoroComplete } from '../../data/pomodoroActions';
import { getData, useAppData } from '../../data/store';
import { audioReady, chime, notify } from '../../lib/signals';
import { useToast } from '../../hooks/useToast';
import { TabTitle } from './TabTitle';

// Beendet Pomodoro-Phasen auch dann, wenn die Kachel ausgeblendet ist. Jeder offene Tab wartet auf die
// Endzeit; ein sichtbarer Tab (oder einer, der Ton spielen darf) ist zuerst dran, und nur der Tab, der die
// Phase tatsächlich beendet, klingelt.
export function PomodoroEngine() {
  const timer = useAppData().pomodoro;
  const toast = useToast();
  const endsAt = timer.status === 'running' ? timer.endsAt : undefined;

  useEffect(() => {
    if (endsAt === undefined) return;

    const finish = () => {
      const run = () => {
        const finished = pomodoroComplete(endsAt);
        if (!finished) return;
        const settings = getData().settings.pomodoro;
        const message = pomodoroContent.finished[finished];
        if (settings.sound) chime();
        if (settings.notify) notify(pomodoroContent.modes[finished], message);
        toast(message, { tone: 'success' });
      };
      if ('locks' in navigator) void navigator.locks.request('cockpit-pomodoro', run);
      else run();
    };

    const priority = document.visibilityState === 'visible' ? 0 : audioReady() ? 250 : 700;
    const timeout = window.setTimeout(finish, Math.max(0, endsAt - Date.now()) + priority);
    return () => window.clearTimeout(timeout);
  }, [endsAt, toast]);

  return <TabTitle />;
}
