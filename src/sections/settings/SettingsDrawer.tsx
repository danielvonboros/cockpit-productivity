import { useEffect, useRef } from 'react';
import { commonContent } from '../../content/common';
import { settingsContent } from '../../content/settings';
import { useAppData } from '../../data/store';
import { Icon } from '../../components/icon/Icon';
import { DataSettings } from './DataSettings';
import { PersonalSettings } from './PersonalSettings';
import { PomodoroSettings } from './PomodoroSettings';
import { ThemeSettings } from './ThemeSettings';
import { TileSettings } from './TileSettings';
import './settings.css';

// Seitenleiste mit allen Einstellungen; jede Gruppe ist ein eigener Baustein in diesem Ordner
export function SettingsDrawer({ onClose }: { onClose: () => void }) {
  const { settings } = useAppData();
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={settingsContent.label} onClick={(event) => event.stopPropagation()}>
        <header className="drawer__head">
          <h2 className="label">{settingsContent.label}</h2>
          <button ref={closeButton} type="button" className="icon-btn" aria-label={commonContent.close} onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </header>

        <div className="drawer__body">
          <ThemeSettings theme={settings.theme} />
          <PersonalSettings settings={settings} />
          <TileSettings layout={settings.layout} />
          <PomodoroSettings pomodoro={settings.pomodoro} />
          <DataSettings />
        </div>
      </aside>
    </div>
  );
}
