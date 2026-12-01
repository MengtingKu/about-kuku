import { describe, expect, it } from 'vitest';
import {
  getNextThemeMode,
  isValidThemeMode,
  resolveInitialThemeMode,
} from '@/utils/themePreference';

describe('themePreference utilities', () => {
  it('validates allowed theme mode values strictly', () => {
    expect(isValidThemeMode('light')).toBe(true);
    expect(isValidThemeMode('dark')).toBe(true);
    expect(isValidThemeMode('purple')).toBe(false);
    expect(isValidThemeMode(null)).toBe(false);
    expect(isValidThemeMode('')).toBe(false);
  });

  it('prioritizes valid stored preference over system preference', () => {
    expect(resolveInitialThemeMode('dark', false)).toBe('dark');
    expect(resolveInitialThemeMode('light', true)).toBe('light');
  });

  it('falls back to system preference when stored value is invalid or missing', () => {
    expect(resolveInitialThemeMode(null, true)).toBe('dark');
    expect(resolveInitialThemeMode(null, false)).toBe('light');
    expect(resolveInitialThemeMode('corrupted-value', true)).toBe('dark');
  });

  it('toggles theme mode deterministically', () => {
    expect(getNextThemeMode('light')).toBe('dark');
    expect(getNextThemeMode('dark')).toBe('light');
  });
});
