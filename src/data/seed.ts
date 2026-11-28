import type { AppData, BookmarkLink, PomodoroSettings, Settings, Task, TileConfig } from '../types/models';
import { starterContent } from '../content/starter';
import { idlePhase } from '../lib/pomodoro';
import { DEFAULT_THEME } from '../theme/themes';
import { newId } from './helpers';

// Reihenfolge so gewählt, dass bei vier Spalten Uhr, Pomodoro und Heute eine Reihe füllen
// und die 2×2 großen Lesezeichen neben Aufgaben und Notizen stehen
export const DEFAULT_LAYOUT: TileConfig[] = [
  { id: 'clock', visible: true, size: 2 },
  { id: 'pomodoro', visible: true, size: 1 },
  { id: 'today', visible: true, size: 1 },
  { id: 'bookmarks', visible: true, size: 4 },
  { id: 'tasks', visible: true, size: 1 },
  { id: 'notes', visible: true, size: 1 },
];

export const DEFAULT_POMODORO: PomodoroSettings = {
  focusMin: 25,
  shortMin: 5,
  longMin: 15,
  longEvery: 4,
  autoStartBreaks: false,
  sound: true,
  notify: false,
};

export function defaultSettings(): Settings {
  return {
    theme: DEFAULT_THEME,
    name: '',
    showSeconds: true,
    focusMode: false,
    layout: DEFAULT_LAYOUT.map((tile) => ({ ...tile })),
    pomodoro: { ...DEFAULT_POMODORO },
  };
}

export function emptyData(): AppData {
  const settings = defaultSettings();
  return {
    version: 1,
    tasks: [],
    notes: [],
    bookmarks: [],
    pomodoro: idlePhase('focus', settings.pomodoro, 0),
    stats: {},
    settings,
  };
}

// Erster Start: ein paar Einträge aus `content/starter.ts`
export function starterData(now: Date): AppData {
  const data = emptyData();
  const stamp = now.toISOString();
  const { tasks, bookmarks, welcomeNote } = starterContent;

  const task = (title: string, list: Task['list'], steps: string[] = []): Task => ({
    id: newId(),
    title,
    list,
    done: false,
    steps: steps.map((step) => ({ id: newId(), title: step, done: false })),
    createdAt: stamp,
    updatedAt: stamp,
  });
  const link = (entry: { title: string; url: string }, q: number, r: number): BookmarkLink => ({
    kind: 'link',
    id: newId(),
    ...entry,
    pos: { q, r },
  });

  data.tasks = [task(tasks.setup.title, 'today', tasks.setup.steps), task(tasks.focus, 'today'), task(tasks.bookmarks, 'later')];
  data.notes = [{ id: newId(), body: welcomeNote, pinned: true, createdAt: stamp, updatedAt: stamp }];
  data.bookmarks = [
    ...bookmarks.links.map((entry, index) => link(entry, index, 0)),
    {
      kind: 'folder',
      id: newId(),
      name: bookmarks.folder.name,
      pos: { q: 0, r: 1 },
      items: bookmarks.folder.links.map((entry, index) => link(entry, index, 0)),
    },
  ];
  return data;
}
