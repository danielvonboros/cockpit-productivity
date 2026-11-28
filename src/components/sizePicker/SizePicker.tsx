import type { TileSize } from '../../types/models';
import { dashboardContent } from '../../content/dashboard';
import { TILE_SIZES } from '../../lib/tiles';
import { SizeGlyph } from '../sizeGlyph/SizeGlyph';
import './sizePicker.css';

interface SizePickerProps {
  label: string;
  value: TileSize;
  onChange: (size: TileSize) => void;
}

export function SizePicker({ label, value, onChange }: SizePickerProps) {
  return (
    <div className="size-picker" role="group" aria-label={label}>
      {TILE_SIZES.map((size) => (
        <button
          key={size}
          type="button"
          className="size-picker__item"
          aria-pressed={size === value}
          aria-label={dashboardContent.fields(size)}
          title={dashboardContent.fields(size)}
          onClick={() => onChange(size)}
        >
          <SizeGlyph size={size} />
          <span>{size}</span>
        </button>
      ))}
    </div>
  );
}
