import type { CSSProperties } from 'react';
import type { Hex } from '../../types/models';
import { HEX_HEIGHT, HEX_RADIUS, HEX_WIDTH, cellsAround, hexToPoint } from '../../lib/hex';

const MIN_FIT_SCALE = 0.45;
// Wenige Lesezeichen in einer großen Kachel dürfen etwas wachsen
const MAX_FIT_SCALE = 1.25;

export interface HexLayout {
  // Freie Felder, die als gestricheltes Raster sichtbar sind
  ghosts: Hex[];
  minX: number;
  minY: number;
  width: number;
  height: number;
}

// Rechnet aus, wie groß die Fläche um alle belegten (und sichtbaren freien) Felder sein muss
export function computeHexLayout(cells: Hex[], editable: boolean, ghostRings: number): HexLayout {
  const ghosts = editable ? cellsAround(cells, ghostRings) : [];
  const all = cells.length + ghosts.length > 0 ? [...cells, ...ghosts] : [{ q: 0, r: 0 }];
  const points = all.map((cell) => hexToPoint(cell));
  const pad = editable ? 18 : 4;
  const minX = Math.min(...points.map((point) => point.x)) - HEX_WIDTH / 2 - pad;
  const maxX = Math.max(...points.map((point) => point.x)) + HEX_WIDTH / 2 + pad;
  const minY = Math.min(...points.map((point) => point.y)) - HEX_RADIUS - pad;
  const maxY = Math.max(...points.map((point) => point.y)) + HEX_RADIUS + pad;
  return { ghosts, minX, minY, width: maxX - minX, height: maxY - minY };
}

// Verkleinert (oder vergrößert leicht), bis die Waben in die Vorschau der Kachel passen
export function fitScale(layout: HexLayout, fit: { width: number; height: number } | undefined): number {
  if (!fit) return 1;
  return Math.max(MIN_FIT_SCALE, Math.min(MAX_FIT_SCALE, (fit.width - 24) / layout.width, (fit.height - 24) / layout.height));
}

// Position und Größe eines Feldes innerhalb der Fläche
export function cellStyle(cell: Hex, layout: HexLayout): CSSProperties & { left: number; top: number } {
  const point = hexToPoint(cell);
  return {
    left: point.x - layout.minX - HEX_WIDTH / 2,
    top: point.y - layout.minY - HEX_RADIUS,
    width: HEX_WIDTH,
    height: HEX_HEIGHT,
  };
}
