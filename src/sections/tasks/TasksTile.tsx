import { useState } from 'react';
import type { Id, Task } from '../../types/models';
import { commonContent } from '../../content/common';
import { tasksContent } from '../../content/tasks';
import { useAppData } from '../../data/store';
import { clearDoneTasks, deleteTask, restoreTasks, toggleTask } from '../../data/taskActions';
import { useToast } from '../../hooks/useToast';
import { Icon } from '../../components/icon/Icon';
import { Segmented } from '../../components/segmented/Segmented';
import { Tile } from '../../components/tile/Tile';
import { AddTaskForm } from './AddTaskForm';
import { TaskItem } from './TaskItem';
import './tasks.css';

type View = 'today' | 'later' | 'done';
const VIEWS: View[] = ['today', 'later', 'done'];

// Eine Liste auf einmal mit Reitern; ist die Kachel breit genug (4 oder 8 Felder),
// stehen dieselben drei Listen als Board nebeneinander.
export function TasksTile() {
  const data = useAppData();
  const toast = useToast();
  const [view, setView] = useState<View>('today');
  const [openId, setOpenId] = useState<Id | null>(null);

  const open = data.tasks.filter((task) => !task.done);
  const lists: Record<View, Task[]> = {
    today: open.filter((task) => task.list === 'today'),
    later: open.filter((task) => task.list === 'later'),
    done: data.tasks.filter((task) => task.done).sort((a, b) => (b.doneAt ?? '').localeCompare(a.doneAt ?? '')),
  };
  const undo = (run: () => void) => ({ action: { label: commonContent.undo, run } });

  const complete = (task: Task) => {
    const done = toggleTask(task.id);
    if (!done) return;
    const lastForToday = task.list === 'today' && lists.today.length === 1;
    toast(lastForToday ? tasksContent.toasts.allDone : tasksContent.toasts.done, {
      tone: 'success',
      ...undo(() => toggleTask(task.id)),
    });
  };

  const remove = (task: Task) => {
    const removed = deleteTask(task.id);
    if (removed) toast(tasksContent.toasts.deleted, undo(() => restoreTasks([removed])));
  };

  const clearDone = () => {
    const removed = clearDoneTasks();
    toast(tasksContent.toasts.cleared(removed.length), undo(() => restoreTasks(removed)));
  };

  return (
    <Tile label={tasksContent.label} className="tile--tasks">
      <Segmented
        label={tasksContent.listLabel}
        value={view}
        onChange={setView}
        options={VIEWS.map((item) => ({ value: item, label: tasksContent.lists[item], count: lists[item].length }))}
      />

      <div className="task-board">
        {VIEWS.map((item) => (
          <section key={item} className={`task-col${item === view ? ' is-current' : ''}`} aria-label={tasksContent.lists[item]}>
            <h3 className="sublabel task-col__head">
              {tasksContent.lists[item]}
              <span className="task-col__count">{lists[item].length}</span>
            </h3>

            <ul className="list scroll">
              {lists[item].map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  isFocus={data.focusTaskId === task.id}
                  open={openId === task.id}
                  onToggleOpen={() => setOpenId(openId === task.id ? null : task.id)}
                  onComplete={() => (task.done ? toggleTask(task.id) : complete(task))}
                  onDelete={() => remove(task)}
                />
              ))}
              {lists[item].length === 0 && <li className="empty">{tasksContent.empty[item]}</li>}
            </ul>

            {item === 'done' ? (
              lists.done.length > 0 && (
                <div className="tile__foot">
                  <button type="button" className="btn btn--ghost" onClick={clearDone}>
                    <Icon name="trash" size={15} />
                    {tasksContent.clearDone}
                  </button>
                </div>
              )
            ) : (
              <AddTaskForm list={item} />
            )}
          </section>
        ))}
      </div>
    </Tile>
  );
}
