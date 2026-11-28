import { pomodoroContent } from '../../content/pomodoro';
import { pomodoroAdjust, pomodoroReset, pomodoroSkip, pomodoroToggle } from '../../data/pomodoroActions';
import { unlockAudio } from '../../lib/signals';
import { Icon } from '../../components/icon/Icon';

const content = pomodoroContent.controls;

// Runde Steuerung: Die Mitte startet und pausiert, die vier Arme ändern die Zeit, setzen zurück und springen weiter
export function ControlPad({ running }: { running: boolean }) {
  return (
    <div className="dpad" role="group" aria-label={content.label}>
      <button type="button" className="dpad__arm dpad__arm--up" aria-label={content.plus} title={content.plusTitle} onClick={() => pomodoroAdjust(1)}>
        <Icon name="plus" size={16} />
      </button>
      <button type="button" className="dpad__arm dpad__arm--right" aria-label={content.skip} title={content.skip} onClick={pomodoroSkip}>
        <Icon name="skip" size={15} />
      </button>
      <button type="button" className="dpad__arm dpad__arm--down" aria-label={content.minus} title={content.minusTitle} onClick={() => pomodoroAdjust(-1)}>
        <Icon name="minus" size={16} />
      </button>
      <button type="button" className="dpad__arm dpad__arm--left" aria-label={content.reset} title={content.reset} onClick={pomodoroReset}>
        <Icon name="reset" size={15} />
      </button>
      <button
        type="button"
        className="dpad__center"
        aria-label={running ? content.pause : content.start}
        onClick={() => {
          unlockAudio();
          pomodoroToggle();
        }}
      >
        <Icon name={running ? 'pause' : 'play'} size={22} filled={!running} />
      </button>
    </div>
  );
}
