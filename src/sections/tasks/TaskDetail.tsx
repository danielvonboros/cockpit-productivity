import { useState } from 'react';
import type { Task } from '../../types/models';
import { tasksContent } from '../../content/tasks';
import { addStep, removeStep, renameTask, toggleStep } from '../../data/taskActions';
import { Icon } from '../../components/icon/Icon';

const content = tasksContent.detail;

// Nur eingehängt, solange die Aufgabe offen ist; so startet das Titelfeld immer mit dem aktuellen Titel
export function TaskDetail({ task }: { task: Task }) {
  const [title, setTitle] = useState(task.title);
  const [stepDraft, setStepDraft] = useState('');

  return (
    <div className="task__detail">
      <input
        className="field"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onBlur={() => (title.trim() ? renameTask(task.id, title) : setTitle(task.title))}
        onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
        aria-label={content.editTitle}
      />
      {task.steps.length > 0 && (
        <ul className="steps">
          {task.steps.map((step) => (
            <li key={step.id} className={`step${step.done ? ' is-done' : ''}`}>
              <button
                type="button"
                className="check check--sm"
                aria-pressed={step.done}
                aria-label={step.done ? content.stepReopen : content.stepDone}
                onClick={() => toggleStep(task.id, step.id)}
              >
                <Icon name="check" size={11} />
              </button>
              <span className="step__text">{step.title}</span>
              <button type="button" className="icon-btn icon-btn--xs" aria-label={content.stepDelete} onClick={() => removeStep(task.id, step.id)}>
                <Icon name="close" size={13} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <form
        className="step-add"
        onSubmit={(event) => {
          event.preventDefault();
          addStep(task.id, stepDraft);
          setStepDraft('');
        }}
      >
        <Icon name="plus" size={14} />
        <input
          value={stepDraft}
          onChange={(event) => setStepDraft(event.target.value)}
          placeholder={task.steps.length ? content.nextStepPlaceholder : content.firstStepPlaceholder}
          aria-label={content.stepAdd}
        />
      </form>
    </div>
  );
}
