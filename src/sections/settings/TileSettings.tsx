import type { TileConfig } from '../../types/models';
import { dashboardContent } from '../../content/dashboard';
import { settingsContent } from '../../content/settings';
import { shiftTile, updateTile } from '../../data/settingsActions';
import { Icon } from '../../components/icon/Icon';
import { SizePicker } from '../../components/sizePicker/SizePicker';

const content = settingsContent.tiles;

// Sichtbarkeit, Größe und Reihenfolge der Kacheln
export function TileSettings({ layout }: { layout: TileConfig[] }) {
  return (
    <section className="setting-group">
      <h3 className="sublabel">{content.heading}</h3>
      <p className="hint">{content.hint}</p>
      <ul className="tile-rows">
        {layout.map((tile, index) => {
          const label = dashboardContent.tileLabels[tile.id];
          return (
            <li key={tile.id} className="tile-row">
              <button
                type="button"
                role="switch"
                className="switch"
                aria-checked={tile.visible}
                aria-label={content.show(label)}
                onClick={() => updateTile(tile.id, { visible: !tile.visible })}
              />
              <span className={`tile-row__name${tile.visible ? '' : ' is-off'}`}>{label}</span>
              <SizePicker label={content.size(label)} value={tile.size} onChange={(size) => updateTile(tile.id, { size })} />
              <button
                type="button"
                className="icon-btn icon-btn--sm"
                aria-label={content.moveUp(label)}
                disabled={index === 0}
                onClick={() => shiftTile(tile.id, -1)}
              >
                <Icon name="chevronUp" size={15} />
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--sm"
                aria-label={content.moveDown(label)}
                disabled={index === layout.length - 1}
                onClick={() => shiftTile(tile.id, 1)}
              >
                <Icon name="chevronDown" size={15} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
