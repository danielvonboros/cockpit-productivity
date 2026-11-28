import type { AppData, Settings, TileConfig, TileId } from '../types/models';
import { dataContent } from '../content/data';
import { idlePhase } from '../lib/pomodoro';
import { isClockFace } from '../lib/clockFaces';
import { isTileSize } from '../lib/tiles';
import { isThemeSetting } from '../theme/themes';
import { normalizeBookmarks } from './bookmarkTree';
import { DEFAULT_LAYOUT, emptyData } from './seed';

// Gespeichert, bevor es Kachelgrößen gab; damals gab es nur das Feld `wide`
type StoredTile = Partial<TileConfig> & { id: TileId; wide?: boolean };

function mergeLayout(stored: StoredTile[] | undefined): TileConfig[] {
  // Alte Speicherstände behalten, welche Kacheln sichtbar sind, und bekommen die neue Standard-Anordnung
  if (stored?.length && stored.every((tile) => !isTileSize(tile.size))) {
    const visible = new Map(stored.map((tile) => [tile.id, tile.visible !== false]));
    return DEFAULT_LAYOUT.map((tile) => ({ ...tile, visible: visible.get(tile.id) ?? tile.visible }));
  }

  const defaults = new Map(DEFAULT_LAYOUT.map((tile) => [tile.id, tile]));
  const seen = new Set<TileId>();
  const layout: TileConfig[] = [];
  for (const tile of stored ?? []) {
    const fallback = defaults.get(tile.id);
    if (!fallback || seen.has(tile.id)) continue;
    seen.add(tile.id);
    layout.push({
      id: tile.id,
      visible: tile.visible ?? fallback.visible,
      size: isTileSize(tile.size) ? tile.size : fallback.size,
    });
  }
  // Kacheln aus einer neueren Version erscheinen am Ende
  for (const tile of DEFAULT_LAYOUT) if (!seen.has(tile.id)) layout.push({ ...tile });
  return layout;
}

// Ergänzt später hinzugekommene Felder, damit alte Speicherstände und importierte Backups weiter funktionieren
export function normalize(raw: unknown): AppData {
  if (!raw || typeof raw !== 'object' || !Array.isArray((raw as AppData).tasks)) {
    throw new Error(dataContent.notCockpitData);
  }
  const input = raw as Partial<AppData>;
  const base = emptyData();
  const stored: Partial<Settings> = input.settings ?? {};
  const settings: Settings = {
    ...base.settings,
    ...stored,
    theme: isThemeSetting(stored.theme) ? stored.theme : base.settings.theme,
    clockFace: isClockFace(stored.clockFace) ? stored.clockFace : base.settings.clockFace,
    pomodoro: { ...base.settings.pomodoro, ...stored.pomodoro },
    layout: mergeLayout(stored.layout),
  };
  return {
    ...base,
    ...input,
    version: 1,
    tasks: (input.tasks ?? []).map((task) => ({ ...task, steps: task.steps ?? [] })),
    notes: Array.isArray(input.notes) ? input.notes : [],
    bookmarks: normalizeBookmarks(input.bookmarks),
    stats: input.stats ?? {},
    pomodoro: input.pomodoro ?? idlePhase('focus', settings.pomodoro, 0),
    settings,
  };
}
