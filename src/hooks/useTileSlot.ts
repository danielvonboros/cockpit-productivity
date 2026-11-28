import { createContext, useContext } from 'react';
import type { TileConfig } from '../types/models';

// Der Rasterplatz, in dem eine Kachel steckt; so kann der Kachelkopf die Größe anbieten
export const TileSlotContext = createContext<TileConfig | null>(null);

export function useTileSlot(): TileConfig | null {
  return useContext(TileSlotContext);
}
