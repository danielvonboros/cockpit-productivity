import { useEffect } from 'react';
import { applyTheme, resolveTheme, type ThemeId, type ThemeSetting } from '../theme/themes';
import { useMediaQuery } from './useMediaQuery';

// Setzt das gewählte Theme auf <html> und folgt bei 'auto' dem System
export function useTheme(setting: ThemeSetting): ThemeId {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const theme = resolveTheme(setting, prefersDark);
  useEffect(() => applyTheme(theme), [theme]);
  return theme;
}
