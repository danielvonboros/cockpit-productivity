import type { Task } from '../../types/models';
import { tasksContent } from '../../content/tasks';
import { moveTask, setFocus } from '../../data/taskActions';
import { Icon } from '../../components/icon/Icon';
import { TickMeter } from '../../components/tickMeter/TickMeter';
import { TaskDetail } from './TaskDetail';

const content = tasksContent.item;

interface TaskItemProps {
  task: Task;
  isFocus: boolean;
  open: boolean;
  onToggleOpen: () => void;
  onComplete: () => void;
  onDelete: () => void;
}

export function TaskItem({ task, isFocus, open, onToggleOpen, onComplete, onDelete }: TaskItemProps) {
  const doneSteps = task.steps.filter((step) => step.done).length;
  const focusLabel = isFocus ? content.releaseFocus : content.setFocus;
  const moveLabel = task.list === 'today' ? content.moveToLater : content.moveToToday;

  return (
    <li className={`card task${task.done ? ' is-done' : ''}${isFocus ? ' is-focus' : ''}${open ? ' is-open' : ''}`}>
      <div className="task__row">
        <button type="button" className="check" aria-pressed={task.done} aria-label={task.done ? content.reopen : content.complete} onClick={onComplete}>
          <Icon name="check" size={14} />
        </button>
        <button type="button" className="task__title" aria-expanded={open} onClick={onToggleOpen}>
          <span className="task__text">{task.title}</span>
          {task.steps.length > 0 && (
            <span className="task__meta">
              <TickMeter value={doneSteps} total={task.steps.length} />
              {content.steps(doneSteps, task.steps.length)}
            </span>
          )}
        </button>
        <div className="row-actions">
          {!task.done && (
            <>
              <button
                type="button"
                className={`icon-btn icon-btn--sm${isFocus ? ' is-active' : ''}`}
                aria-label={focusLabel}
                title={focusLabel}
                onClick={() => setFocus(isFocus ? undefined : task.id)}
              >
                <Icon name="target" size={15} />
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--sm"
                aria-label={moveLabel}
                title={moveLabel}
                onClick={() => moveTask(task.id, task.list === 'today' ? 'later' : 'today')}
              >
                <Icon name={task.list === 'today' ? 'later' : 'sun'} size={15} />
              </button>
            </>
          )}
          <button type="button" className="icon-btn icon-btn--sm" aria-label={content.delete} title={content.deleteTitle} onClick={onDelete}>
            <Icon name="trash" size={15} />
          </button>
        </div>
        {isFocus && <span className="dot" title={content.currentFocus} />}
      </div>
      {open && <TaskDetail task={task} />}
    </li>
  );
}
