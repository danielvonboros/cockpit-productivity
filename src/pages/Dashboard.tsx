import { useState } from 'react';
import { dashboardContent } from '../content/dashboard';
import { updateSettings } from '../data/settingsActions';
import { useAppData } from '../data/store';
import { TileSlot, type TileDragState } from '../components/tileSlot/TileSlot';
import { Topbar } from '../components/topbar/Topbar';
import { SettingsDrawer } from '../sections/settings/SettingsDrawer';
import { DASHBOARD_TILES, FOCUS_MODE_TILES } from './dashboardTiles';
import './dashboard.css';

// Die eine Seite des Cockpits: Kopfzeile, Raster aus Kacheln und die Einstellungen
export function Dashboard() {
  const { settings } = useAppData();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [drag, setDrag] = useState<TileDragState | null>(null);

  const tiles = settings.layout.filter(
    (tile) => tile.visible && (!settings.focusMode || FOCUS_MODE_TILES.includes(tile.id)),
  );

  return (
    <div className={`app${settings.focusMode ? ' is-focus-mode' : ''}`}>
      <Topbar
        focusMode={settings.focusMode}
        onToggleFocusMode={() => updateSettings({ focusMode: !settings.focusMode })}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="grid">
        {tiles.map((tile) => {
          const Section = DASHBOARD_TILES[tile.id];
          return (
            <TileSlot key={tile.id} tile={tile} label={dashboardContent.tileLabels[tile.id]} drag={drag} onDragChange={setDrag}>
              <Section />
            </TileSlot>
          );
        })}
        {tiles.length === 0 && (
          <div className="grid__empty">
            <p>{dashboardContent.allHidden}</p>
            <button type="button" className="btn" onClick={() => setSettingsOpen(true)}>
              {dashboardContent.showTiles}
            </button>
          </div>
        )}
      </main>

      {settingsOpen && <SettingsDrawer onClose={() => setSettingsOpen(false)} />}
    </div>
  );
}
