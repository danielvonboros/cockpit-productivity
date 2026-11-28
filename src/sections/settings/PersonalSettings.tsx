import type { Settings } from '../../types/models';
import { settingsContent } from '../../content/settings';
import { updateSettings } from '../../data/settingsActions';
import { SwitchRow } from './SwitchRow';

const content = settingsContent.personal;

export function PersonalSettings({ settings }: { settings: Settings }) {
  return (
    <section className="setting-group">
      <h3 className="sublabel">{content.heading}</h3>
      <label className="setting-row">
        <span>{content.name}</span>
        <input
          className="field field--inline"
          value={settings.name}
          onChange={(event) => updateSettings({ name: event.target.value })}
          placeholder={content.namePlaceholder}
        />
      </label>
      <SwitchRow label={content.showSeconds} checked={settings.showSeconds} onChange={(showSeconds) => updateSettings({ showSeconds })} />
      <SwitchRow
        label={content.focusMode}
        hint={content.focusModeHint}
        checked={settings.focusMode}
        onChange={(focusMode) => updateSettings({ focusMode })}
      />
    </section>
  );
}
