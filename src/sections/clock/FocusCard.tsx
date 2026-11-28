import type { AppData, Task } from '../../types/models';
import { ActiveFocus } from './ActiveFocus';
import { FocusPrompt } from './FocusPrompt';

// Zeigt den aktuellen Fokus oder fragt nach einem
export function FocusCard({ data, openToday }: { data: AppData; openToday: Task[] }) {
  const focus = data.tasks.find((task) => task.id === data.focusTaskId && !task.done);
  if (!focus) return <FocusPrompt suggestions={openToday.slice(0, 3)} />;

  const timer = data.pomodoro;
  return <ActiveFocus focus={focus} timerRunning={timer.mode === 'focus' && timer.status === 'running'} />;
}
