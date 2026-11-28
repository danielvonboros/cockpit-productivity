import type { TileSize } from '../types/models';

export const TILE_SIZES: TileSize[] = [1, 2, 4, 8];

// Spalten × Reihen pro Größe; das Raster begrenzt die Spalten auf das, was der Bildschirm hergibt
export const TILE_SHAPES: Record<TileSize, { cols: 1 | 2 | 4; rows: 1 | 2 }> = {
  1: { cols: 1, rows: 1 },
  2: { cols: 2, rows: 1 },
  4: { cols: 2, rows: 2 },
  8: { cols: 4, rows: 2 },
};

export function isTileSize(value: unknown): value is TileSize {
  return TILE_SIZES.includes(value as TileSize);
}

export function nextTileSize(size: TileSize): TileSize {
  return TILE_SIZES[(TILE_SIZES.indexOf(size) + 1) % TILE_SIZES.length];
}
