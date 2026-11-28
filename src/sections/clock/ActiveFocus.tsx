import type { Task } from '../../types/models';
import { clockContent } from '../../content/clock';
import { commonContent } from '../../content/common';
import { pomodoroStartFocus } from '../../data/pomodoroActions';
import { setFocus, toggleStep, toggleTask } from '../../data/taskActions';
import { unlockAudio } from '../../lib/signals';
import { useToast } from '../../hooks/useToast';
import { Icon } from '../../components/icon/Icon';
import { TickMeter } from '../../components/tickMeter/TickMeter';

const content = clockContent.focus;

// Der aktuelle Fokus; hat die Aufgabe Schritte, steht hier nur der nächste
export function ActiveFocus({ focus, timerRunning }: { focus: Task; timerRunning: boolean }) {
  const toast = useToast();
  const nextStep = focus.steps.find((step) => !step.done);
  const doneSteps = focus.steps.filter((step) => step.done).length;

  const complete = () => {
    toggleTask(focus.id);
    toast(content.doneToast, {
      tone: 'success',
      action: {
        label: commonContent.undo,
        run: () => {
          toggleTask(focus.id);
          setFocus(focus.id);
        },
      },
    });
  };

  return (
    <div className="focus">
      <div className="focus__head">
        <span className="label">{content.label}</span>
        <span className={`signal${timerRunning ? ' is-live' : ''}`}>
          <span className="dot" />
          {timerRunning ? content.timerRunning : content.active}
        </span>
        <button type="button" className="icon-btn icon-btn--sm" aria-label={content.release} title={content.release} onClick={() => setFocus(undefined)}>
          <Icon name="close" size={15} />
        </button>
      </div>
      <p className="focus__title">{focus.title}</p>
      {nextStep && (
        <button type="button" className="focus__step" onClick={() => toggleStep(focus.id, nextStep.id)}>
          <span className="check check--sm" aria-hidden="true">
            <Icon name="check" size={12} />
          </span>
          <span>
            <span className="focus__step-label">{content.nextStep}</span>
            {nextStep.title}
          </span>
          <TickMeter value={doneSteps} total={focus.steps.length} />
        </button>
      )}
      <div className="focus__actions">
        <button type="button" className="btn btn--primary" onClick={complete}>
          <Icon name="check" size={16} />
          {content.done}
        </button>
        {!timerRunning && (
          <button
            type="button"
            className="btn"
            onClick={() => {
              unlockAudio();
              pomodoroStartFocus();
            }}
          >
            <Icon name="play" size={14} filled />
            {content.startTimer}
          </button>
        )}
      </div>
    </div>
  );
}
