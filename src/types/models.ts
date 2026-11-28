import type { ThemeSetting } from '../theme/themes';

export type Id = string;
// Kalendertag in Ortszeit, YYYY-MM-DD
export type LocalDate = string;
// ISO 8601
export type Timestamp = string;

// ── Aufgaben ───────────────────────────────────────

export type TaskList = 'today' | 'later';

export interface Step {
  id: Id;
  title: string;
  done: boolean;
}

export interface Task {
  id: Id;
  title: string;
  list: TaskList;
  done: boolean;
  doneAt?: Timestamp;
  // Kleine nächste Schritte, damit eine große Aufgabe nie als Ganzes begonnen werden muss
  steps: Step[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ── Notizen und Lesezeichen ────────────────────────

export interface Note {
  id: Id;
  // Die erste Zeile ist zugleich der Titel
  body: string;
  pinned: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Feld im Wabenraster, axiale Koordinaten
export interface Hex {
  q: number;
  r: number;
}

export interface BookmarkLink {
  kind: 'link';
  id: Id;
  title: string;
  url: string;
  pos: Hex;
}

// Wie ein Ordner auf dem iPhone: eigenes Wabenraster, enthält nie weitere Ordner
export interface BookmarkFolder {
  kind: 'folder';
  id: Id;
  name: string;
  pos: Hex;
  items: BookmarkLink[];
}

export type BookmarkNode = BookmarkLink | BookmarkFolder;

// ── Pomodoro ───────────────────────────────────────

export type PomodoroMode = 'focus' | 'short' | 'long';
export type PomodoroStatus = 'idle' | 'running' | 'paused';

export interface PomodoroSettings {
  focusMin: number;
  shortMin: number;
  longMin: number;
  // Nach jeder n-ten Fokus-Runde folgt eine lange Pause
  longEvery: number;
  autoStartBreaks: boolean;
  sound: boolean;
  notify: boolean;
}

export interface PomodoroState {
  mode: PomodoroMode;
  status: PomodoroStatus;
  // Zeitpunkt in ms; nur gesetzt, solange der Timer läuft, damit jeder Tab dieselbe Restzeit berechnet
  endsAt?: number;
  // Restzeit, solange der Timer wartet oder pausiert
  remainingMs: number;
  // Geplante Länge der Phase, inklusive Anpassungen über + und −
  sessionMs: number;
  // Abgeschlossene Fokus-Runden im aktuellen Zyklus
  cycleDone: number;
}

export interface DayStats {
  tasksDone: number;
  focusMinutes: number;
  sessions: number;
}

// ── Layout und Einstellungen ───────────────────────

export type TileId = 'clock' | 'pomodoro' | 'today' | 'tasks' | 'notes' | 'bookmarks';

// Felder, die eine Kachel belegt: 1 = 1×1, 2 = 2×1, 4 = 2×2, 8 = 4×2 (Spalten begrenzt durch die Bildschirmbreite)
export type TileSize = 1 | 2 | 4 | 8;

export interface TileConfig {
  id: TileId;
  visible: boolean;
  size: TileSize;
}

// Zifferblatt der Uhr: Flip-Uhr oder eine der beiden Einzeigeruhren
export type ClockFace = 'flip' | 'nova' | 'uno';

export interface Settings {
  theme: ThemeSetting;
  name: string;
  clockFace: ClockFace;
  // Zeigt nur Uhr, Fokus und Pomodoro
  focusMode: boolean;
  layout: TileConfig[];
  pomodoro: PomodoroSettings;
}

export interface AppData {
  version: 1;
  tasks: Task[];
  notes: Note[];
  // Oberste Ebene des Lesezeichen-Raums; jeder Eintrag hat ein eigenes Feld
  bookmarks: BookmarkNode[];
  focusTaskId?: Id;
  pomodoro: PomodoroState;
  stats: Record<LocalDate, DayStats>;
  settings: Settings;
}
