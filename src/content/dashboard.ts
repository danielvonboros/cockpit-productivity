import type { TileId, TileSize } from '../types/models';

// Texte der Seite: Kopfzeile, Raster und der Rahmen jeder Kachel
export const dashboardContent = {
  tileLabels: {
    clock: 'Uhr & Fokus',
    pomodoro: 'Pomodoro',
    today: 'Heute',
    tasks: 'Aufgaben',
    notes: 'Notizen',
    bookmarks: 'Lesezeichen',
  } satisfies Record<TileId, string>,
  focusMode: 'Fokusmodus',
  focusModeEnd: 'Fokusmodus beenden',
  settings: 'Einstellungen',
  allHidden: 'Alle Kacheln sind ausgeblendet.',
  showTiles: 'Kacheln einblenden',
  moveTile: 'Kachel verschieben',
  fields: (size: TileSize) => `${size} ${size === 1 ? 'Feld' : 'Felder'}`,
  sizeLabel: (fields: string) => `Größe ändern, jetzt ${fields}`,
  sizeTitle: (fields: string) => `Größe: ${fields} · klicken zum Ändern`,
  tileFailed: 'Diese Kachel hatte ein Problem. Deine Daten sind sicher.',
  retry: 'Erneut versuchen',
};
