import type { ThemeMode } from '@/shared-contract/resume.types';

export const THEME_STORAGE_KEY = 'kuku-theme-preference';

export function isValidThemeMode(value: string | null): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function resolveInitialThemeMode(
  storedValue: string | null,
  prefersDarkSystem: boolean,
): ThemeMode {
  if (isValidThemeMode(storedValue)) {
    return storedValue;
  }

  return prefersDarkSystem ? 'dark' : 'light';
}

export function getNextThemeMode(currentMode: ThemeMode): ThemeMode {
  return currentMode === 'dark' ? 'light' : 'dark';
}
