import { settingsContent } from '../../content/settings';
import { updateSettings } from '../../data/settingsActions';
import { AUTO_THEMES, THEMES, type ThemeId, type ThemeSetting } from '../../theme/themes';

const swatches = (id: ThemeId) => THEMES.find((theme) => theme.id === id)?.swatches ?? [];

// „Automatisch“ steht vorn und zeigt je zwei Farben des hellen und des dunklen Themes
const THEME_OPTIONS: { id: ThemeSetting; swatches: readonly string[] }[] = [
  { id: 'auto', swatches: [...swatches(AUTO_THEMES.light).slice(0, 2), ...swatches(AUTO_THEMES.dark).slice(0, 2)] },
  ...THEMES,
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
