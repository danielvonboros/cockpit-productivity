// Die Farben eines Themes stehen in `themes.css` unter `:root[data-theme='<id>']`,
// Name und Beschreibung in `content/settings.ts`. Neues Theme: an allen drei Stellen ergänzen.
export const THEMES = [
  { id: 'notebook', scheme: 'light', swatches: ['#6b4a33', '#f3ead0', '#1f6b6f', '#b83a2a'] },
  { id: 'notebook-dark', scheme: 'dark', swatches: ['#281b12', '#2b2622', '#7cc4c0', '#ea7a66'] },
  { id: 'orbit', scheme: 'dark', swatches: ['#0a1118', '#1c2732', '#8fd8e8', '#ef4444'] },
  { id: 'eclipse', scheme: 'dark', swatches: ['#0d0b09', '#221d19', '#f2a65a', '#ef5b4c'] },
  { id: 'paper', scheme: 'light', swatches: ['#e9edf1', '#ffffff', '#0e7490', '#dc2626'] },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];
// 'auto' folgt dem System: hell → Notizbuch, dunkel → Notizbuch dunkel
export type ThemeSetting = ThemeId | 'auto';

export const DEFAULT_THEME_SETTING: ThemeSetting = 'auto';
export const AUTO_THEMES: Record<'dark' | 'light', ThemeId> = { dark: 'notebook-dark', light: 'notebook' };

export function isThemeSetting(value: unknown): value is ThemeSetting {
  return value === 'auto' || THEMES.some((theme) => theme.id === value);
}

export function resolveTheme(setting: ThemeSetting, prefersDark: boolean): ThemeId {
  if (setting === 'auto') return AUTO_THEMES[prefersDark ? 'dark' : 'light'];
  return setting;
}

export function applyTheme(id: ThemeId) {
  const theme = THEMES.find((item) => item.id === id) ?? THEMES[0];
  const root = document.documentElement;
  root.dataset.theme = theme.id;
  root.style.colorScheme = theme.scheme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.swatches[0]);
}
