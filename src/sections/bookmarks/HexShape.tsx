import type { CSSProperties } from 'react';
import { HEX_HEIGHT, HEX_RADIUS, HEX_WIDTH, roundedHexPath } from '../../lib/hex';

const SHAPE = roundedHexPath(HEX_WIDTH / 2, HEX_HEIGHT / 2, HEX_RADIUS - 3, 10);
const VIEW_BOX = `0 0 ${HEX_WIDTH} ${HEX_HEIGHT}`;

// Die gefüllte Wabe hinter einem Lesezeichen oder Ordner
export function HexShape() {
  return (
    <svg className="hex-node__shape" viewBox={VIEW_BOX} aria-hidden="true">
      <path d={SHAPE} />
    </svg>
  );
}

// Umriss eines freien Feldes: Raster, Herkunft oder Ziel beim Ziehen
export function HexOutline({ style, className }: { style: CSSProperties; className?: string }) {
  return (
    <svg className={`hex-ghost${className ? ` ${className}` : ''}`} style={style} viewBox={VIEW_BOX} aria-hidden="true">
      <path d={SHAPE} />
    </svg>
  );
}
