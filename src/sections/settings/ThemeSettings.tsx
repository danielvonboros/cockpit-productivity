import { settingsContent } from '../../content/settings';
import { updateSettings } from '../../data/settingsActions';
import { THEMES, type ThemeSetting } from '../../theme/themes';

// „Automatisch“ zeigt je zwei Farben des dunklen und des hellen Themes
const THEME_OPTIONS: { id: ThemeSetting; swatches: readonly string[] }[] = [
  ...THEMES,
  { id: 'auto', swatches: [THEMES[0].swatches[0], THEMES[0].swatches[2], THEMES[2].swatches[0], THEMES[2].swatches[2]] },
];

export function ThemeSettings({ theme }: { theme: ThemeSetting }) {
  return (
    <section className="setting-group">
      <h3 className="sublabel">{settingsContent.design}</h3>
      <div className="theme-grid">
        {THEME_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className="theme-card"
            aria-pressed={theme === option.id}
            onClick={() => updateSettings({ theme: option.id })}
          >
            <span className="theme-card__swatches">
              {option.swatches.map((color) => (
                <i key={color} style={{ background: color }} />
              ))}
            </span>
            <span className="theme-card__name">{settingsContent.themes[option.id].label}</span>
            <span className="theme-card__desc">{settingsContent.themes[option.id].description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
