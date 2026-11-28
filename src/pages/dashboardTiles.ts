import type { ComponentType } from 'react';
import type { TileId } from '../types/models';
import { BookmarksTile } from '../sections/bookmarks/BookmarksTile';
import { ClockTile } from '../sections/clock/ClockTile';
import { NotesTile } from '../sections/notes/NotesTile';
import { PomodoroTile } from '../sections/pomodoro/PomodoroTile';
import { TasksTile } from '../sections/tasks/TasksTile';

// Welche Section hinter welcher Kachel steckt
export const DASHBOARD_TILES: Record<TileId, ComponentType> = {
  clock: ClockTile,
  pomodoro: PomodoroTile,
  tasks: TasksTile,
  notes: NotesTile,
  bookmarks: BookmarksTile,
};

// Was im Fokusmodus auf dem Bildschirm bleibt
export const FOCUS_MODE_TILES: TileId[] = ['clock', 'pomodoro'];
