import type { AppData, Id, Task, TaskList } from '../types/models';
import { timestampToLocalDate, toLocalDate } from '../lib/dates';
import { insertAt, newId, nowIso } from './helpers';
import { bumpStats } from './stats';
import { getData, update } from './store';

function mapTask(current: AppData, taskId: Id, change: (task: Task) => Task): AppData {
  return {
    ...current,
    tasks: current.tasks.map((task) => (task.id === taskId ? { ...change(task), updatedAt: nowIso() } : task)),
  };
}

function newTask(title: string, list: TaskList): Task {
  const stamp = nowIso();
  return { id: newId(), title: title.trim(), list, done: false, steps: [], createdAt: stamp, updatedAt: stamp };
}

export function addTask(title: string, list: TaskList) {
  update((current) => ({ ...current, tasks: [...current.tasks, newTask(title, list)] }));
}

export function renameTask(taskId: Id, title: string) {
  if (!title.trim()) return;
  update((current) => mapTask(current, taskId, (task) => ({ ...task, title: title.trim() })));
}

// Gibt true zurück, wenn die Aufgabe danach erledigt ist
export function toggleTask(taskId: Id): boolean {
  let done = false;
  update((current) => {
    const task = current.tasks.find((item) => item.id === taskId);
    if (!task) return current;
    done = !task.done;
    const stamp = nowIso();
    const statsDate = done ? toLocalDate(new Date()) : task.doneAt && timestampToLocalDate(task.doneAt);
    return {
      ...mapTask(current, taskId, (item) => ({ ...item, done, doneAt: done ? stamp : undefined })),
      stats: statsDate ? bumpStats(current.stats, statsDate, { tasksDone: done ? 1 : -1 }) : current.stats,
      focusTaskId: done && current.focusTaskId === taskId ? undefined : current.focusTaskId,
    };
  });
  return done;
}

export function moveTask(taskId: Id, list: TaskList) {
  update((current) => mapTask(current, taskId, (task) => ({ ...task, list })));
}

export interface RemovedTask {
  task: Task;
  index: number;
}

export function deleteTask(taskId: Id): RemovedTask | undefined {
  const tasks = getData().tasks;
  const index = tasks.findIndex((task) => task.id === taskId);
  if (index < 0) return undefined;
  const task = tasks[index];
  update((current) => ({
    ...current,
    tasks: current.tasks.filter((item) => item.id !== taskId),
    focusTaskId: current.focusTaskId === taskId ? undefined : current.focusTaskId,
  }));
  return { task, index };
}

export function restoreTasks(entries: RemovedTask[]) {
  update((current) => ({
    ...current,
    tasks: entries.reduce(
      (tasks, { task, index }) => (tasks.some((item) => item.id === task.id) ? tasks : insertAt(tasks, task, index)),
      current.tasks,
    ),
  }));
}

export function clearDoneTasks(): RemovedTask[] {
  const removed = getData().tasks.flatMap((task, index) => (task.done ? [{ task, index }] : []));
  update((current) => ({ ...current, tasks: current.tasks.filter((task) => !task.done) }));
  return removed;
}

export function addStep(taskId: Id, title: string) {
  if (!title.trim()) return;
  update((current) =>
    mapTask(current, taskId, (task) => ({ ...task, steps: [...task.steps, { id: newId(), title: title.trim(), done: false }] })),
  );
}

export function toggleStep(taskId: Id, stepId: Id) {
  update((current) =>
    mapTask(current, taskId, (task) => ({
      ...task,
      steps: task.steps.map((step) => (step.id === stepId ? { ...step, done: !step.done } : step)),
    })),
  );
}

export function removeStep(taskId: Id, stepId: Id) {
  update((current) =>
    mapTask(current, taskId, (task) => ({ ...task, steps: task.steps.filter((step) => step.id !== stepId) })),
  );
}

export function setFocus(taskId: Id | undefined) {
  update((current) => ({
    ...current,
    focusTaskId: taskId,
    // Ein Fokus ist immer etwas für heute
    tasks: taskId ? mapTask(current, taskId, (task) => ({ ...task, list: 'today' })).tasks : current.tasks,
  }));
}

export function focusNewTask(title: string) {
  if (!title.trim()) return;
  const task = newTask(title, 'today');
  update((current) => ({ ...current, tasks: [...current.tasks, task], focusTaskId: task.id }));
}
