import type { PomodoroSettings as PomodoroSettingsModel } from '../../types/models';
import { settingsContent } from '../../content/settings';
import { updatePomodoroSettings } from '../../data/settingsActions';
import { chime, notificationsSupported, requestNotifications, unlockAudio } from '../../lib/signals';
import { useToast } from '../../hooks/useToast';
import { NumberRow } from './NumberRow';
import { SwitchRow } from './SwitchRow';

const content = settingsContent.pomodoro;

export function PomodoroSettings({ pomodoro }: { pomodoro: PomodoroSettingsModel }) {
  const toast = useToast();

  // Benachrichtigungen brauchen erst die Erlaubnis des Browsers
  const toggleNotify = async () => {
    if (pomodoro.notify) {
      updatePomodoroSettings({ notify: false });
      return;
    }
    if (await requestNotifications()) updatePomodoroSettings({ notify: true });
    else toast(content.notifyBlocked);
  };

  return (
    <section className="setting-group">
      <h3 className="sublabel">{content.heading}</h3>
      <NumberRow label={content.focus} unit={content.minutes} value={pomodoro.focusMin} min={1} max={120} onChange={(focusMin) => updatePomodoroSettings({ focusMin })} />
      <NumberRow label={content.shortBreak} unit={content.minutes} value={pomodoro.shortMin} min={1} max={60} onChange={(shortMin) => updatePomodoroSettings({ shortMin })} />
      <NumberRow label={content.longBreak} unit={content.minutes} value={pomodoro.longMin} min={1} max={90} onChange={(longMin) => updatePomodoroSettings({ longMin })} />
      <NumberRow label={content.longEvery} unit={content.rounds} value={pomodoro.longEvery} min={2} max={8} onChange={(longEvery) => updatePomodoroSettings({ longEvery })} />
      <SwitchRow
        label={content.autoStartBreaks}
        checked={pomodoro.autoStartBreaks}
        onChange={(autoStartBreaks) => updatePomodoroSettings({ autoStartBreaks })}
      />
      <SwitchRow label={content.sound} checked={pomodoro.sound} onChange={(sound) => updatePomodoroSettings({ sound })}>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => {
            unlockAudio();
            chime();
          }}
        >
          {content.soundTest}
        </button>
      </SwitchRow>
      {notificationsSupported() && (
        <SwitchRow label={content.notify} hint={content.notifyHint} checked={pomodoro.notify} onChange={() => void toggleNotify()} />
      )}
    </section>
  );
}
