import { useRef, useState, type ReactNode } from 'react';
import type { TileConfig, TileId } from '../../types/models';
import { moveTile } from '../../data/settingsActions';
import { TileSlotContext } from '../../hooks/useTileSlot';
import { TILE_DRAG_TYPE } from '../../lib/links';
import { TILE_SHAPES } from '../../lib/tiles';
import { TileBoundary } from '../tileBoundary/TileBoundary';
import './tileSlot.css';

export interface TileDragState {
  id: TileId;
  over?: TileId;
}

interface TileSlotProps {
  tile: TileConfig;
  label: string;
  drag: TileDragState | null;
  onDragChange: (drag: TileDragState | null) => void;
  children: ReactNode;
}

// Platz im Raster: lässt sich am Griff der Kachel ziehen und nimmt andere Kacheln auf
export function TileSlot({ tile, label, drag, onDragChange, children }: TileSlotProps) {
  // Nur der Griff macht den Platz ziehbar, damit Text in Kacheln markierbar bleibt
  const [armed, setArmed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isOver = drag?.over === tile.id && drag.id !== tile.id;
  const shape = TILE_SHAPES[tile.size];

  return (
    <div
      ref={ref}
      className={`slot slot--c${shape.cols} slot--r${shape.rows}${drag?.id === tile.id ? ' is-dragging' : ''}${isOver ? ' is-over' : ''}`}
      draggable={armed}
      onPointerDown={(event) => setArmed(Boolean((event.target as Element).closest('[data-drag-handle]')))}
      onPointerUp={() => setArmed(false)}
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData(TILE_DRAG_TYPE, tile.id);
        if (ref.current) event.dataTransfer.setDragImage(ref.current, ref.current.offsetWidth - 30, 30);
        onDragChange({ id: tile.id });
      }}
      onDragOver={(event) => {
        if (!drag || drag.id === tile.id) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        if (drag.over !== tile.id) onDragChange({ ...drag, over: tile.id });
      }}
      onDrop={(event) => {
        event.preventDefault();
        if (drag) moveTile(drag.id, tile.id);
        onDragChange(null);
      }}
      onDragEnd={() => {
        onDragChange(null);
        setArmed(false);
      }}
    >
      <TileSlotContext.Provider value={tile}>
        <TileBoundary label={label}>{children}</TileBoundary>
      </TileSlotContext.Provider>
    </div>
  );
}
