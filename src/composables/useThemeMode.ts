import { computed, ref, type ComputedRef, type Ref } from 'vue';
import type { ThemeMode } from '@/shared-contract/resume.types';
import {
  getNextThemeMode,
  resolveInitialThemeMode,
  THEME_STORAGE_KEY,
} from '@/utils/themePreference';

export interface ThemeModeController {
  readonly currentTheme: Ref<ThemeMode>;
  readonly isDarkMode: ComputedRef<boolean>;
  readonly initializeThemeEffect: () => void;
  readonly toggleThemeModeEffect: () => void;
}

const sharedThemeMode = ref<ThemeMode>('light');
let isThemeInitialized = false;

function readStoredThemeSafely(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredThemeSafely(mode: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage write failures in privacy-restricted browsers
  }
}

function applyThemeToDocumentEffect(mode: ThemeMode): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.classList.toggle('dark', mode === 'dark');
  document.documentElement.dataset.theme = mode;
}

export function resetThemeStateForTest(): void {
  sharedThemeMode.value = 'light';
  isThemeInitialized = false;
}

export function useThemeMode(): ThemeModeController {
  const isDarkMode = computed<boolean>(() => sharedThemeMode.value === 'dark');

  const initializeThemeEffect = (): void => {
    if (isThemeInitialized || typeof window === 'undefined') {
      return;
    }
    const prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialMode = resolveInitialThemeMode(readStoredThemeSafely(), prefersDark);
    sharedThemeMode.value = initialMode;
    applyThemeToDocumentEffect(initialMode);
    isThemeInitialized = true;
  };

  const toggleThemeModeEffect = (): void => {
    const nextMode = getNextThemeMode(sharedThemeMode.value);
    sharedThemeMode.value = nextMode;
    applyThemeToDocumentEffect(nextMode);
    writeStoredThemeSafely(nextMode);
  };

  return {
    currentTheme: sharedThemeMode,
    isDarkMode,
    initializeThemeEffect,
    toggleThemeModeEffect,
  };
}
