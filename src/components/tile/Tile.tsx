import type { ReactNode } from 'react';
import { dashboardContent } from '../../content/dashboard';
import { updateTile } from '../../data/settingsActions';
import { useTileSlot } from '../../hooks/useTileSlot';
import { nextTileSize } from '../../lib/tiles';
import { Icon } from '../icon/Icon';
import { SizeGlyph } from '../sizeGlyph/SizeGlyph';
import './tile.css';

interface TileProps {
  label: string;
  // Steht neben dem Titel, z. B. eine Anzahl
  meta?: ReactNode;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}

// Rahmen jeder Kachel; den Griff greift das Raster für Drag & Drop auf
export function Tile({ label, meta, actions, className, children }: TileProps) {
  const slot = useTileSlot();
  const fields = slot && dashboardContent.fields(slot.size);

  return (
    <section className={`tile${className ? ` ${className}` : ''}`} aria-label={label}>
      <header className="tile__head">
        <h2 className="label">
          {label}
          {meta !== undefined && <span className="tile__meta">{meta}</span>}
        </h2>
        <div className="tile__actions">
          {actions}
          {slot && fields && (
            <button
              type="button"
              className="tile__size"
              aria-label={dashboardContent.sizeLabel(fields)}
              title={dashboardContent.sizeTitle(fields)}
              onClick={() => updateTile(slot.id, { size: nextTileSize(slot.size) })}
            >
              <SizeGlyph size={slot.size} />
            </button>
          )}
          <span className="tile__grip" data-drag-handle title={dashboardContent.moveTile} aria-hidden="true">
            <Icon name="grip" size={16} />
          </span>
        </div>
      </header>
      {children}
    </section>
  );
}
