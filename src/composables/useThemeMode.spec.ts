import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resetThemeStateForTest, useThemeMode } from '@/composables/useThemeMode';
import { THEME_STORAGE_KEY } from '@/utils/themePreference';

describe('useThemeMode composable', () => {
  beforeEach(() => {
    resetThemeStateForTest();
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    delete document.documentElement.dataset.theme;
  });

  it('initializes from localStorage and applies dark class to documentElement', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    const { currentTheme, isDarkMode, initializeThemeEffect } = useThemeMode();

    initializeThemeEffect();

    expect(currentTheme.value).toBe('dark');
    expect(isDarkMode.value).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('toggles between light and dark mode and persists preference', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    const { currentTheme, isDarkMode, initializeThemeEffect, toggleThemeModeEffect } =
      useThemeMode();

    initializeThemeEffect();
    expect(isDarkMode.value).toBe(false);

    toggleThemeModeEffect();
    expect(currentTheme.value).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    toggleThemeModeEffect();
    expect(currentTheme.value).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('recovers gracefully when localStorage throws security error', () => {
    const getItemSpy = vi
      .spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => {
        throw new Error('Blocked');
      });

    const { currentTheme, initializeThemeEffect } = useThemeMode();
    initializeThemeEffect();

    expect(currentTheme.value).toBe('light');
    getItemSpy.mockRestore();
  });
});
