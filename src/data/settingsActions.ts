import type { PomodoroSettings, Settings, TileConfig, TileId } from '../types/models';
import { idlePhase } from '../lib/pomodoro';
import { getData, update } from './store';

export function updateSettings(patch: Partial<Settings>) {
  update((current) => ({ ...current, settings: { ...current.settings, ...patch } }));
}

export function updatePomodoroSettings(patch: Partial<PomodoroSettings>) {
  update((current) => {
    const pomodoro = { ...current.settings.pomodoro, ...patch };
    return {
      ...current,
      settings: { ...current.settings, pomodoro },
      // Ein unberührter Timer übernimmt die neue Länge sofort
      pomodoro:
        current.pomodoro.status === 'idle'
          ? idlePhase(current.pomodoro.mode, pomodoro, current.pomodoro.cycleDone)
          : current.pomodoro,
    };
  });
}

export function updateTile(tileId: TileId, patch: Partial<TileConfig>) {
  update((current) => ({
    ...current,
    settings: {
      ...current.settings,
      layout: current.settings.layout.map((tile) => (tile.id === tileId ? { ...tile, ...patch } : tile)),
    },
  }));
}

// Setzt eine Kachel an die Stelle einer anderen
export function moveTile(tileId: TileId, targetId: TileId) {
  if (tileId === targetId) return;
  update((current) => {
    const layout = [...current.settings.layout];
    const from = layout.findIndex((tile) => tile.id === tileId);
    const to = layout.findIndex((tile) => tile.id === targetId);
    if (from < 0 || to < 0) return current;
    const [tile] = layout.splice(from, 1);
    layout.splice(to, 0, tile);
    return { ...current, settings: { ...current.settings, layout } };
  });
}

export function shiftTile(tileId: TileId, offset: -1 | 1) {
  const layout = getData().settings.layout;
  const target = layout[layout.findIndex((tile) => tile.id === tileId) + offset];
  if (target) moveTile(tileId, target.id);
}
