<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next';
import { useThemeMode } from '@/composables/useThemeMode';

const { isDarkMode, toggleThemeModeEffect } = useThemeMode();
</script>

<template>
  <button
    type="button"
    class="clay-pill inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-hairline px-3.5 text-sm font-medium text-ink hover:border-hairline-strong cursor-pointer"
    :aria-pressed="isDarkMode"
    :aria-label="isDarkMode ? '切換為淺色模式' : '切換為深色模式'"
    data-testid="theme-toggle-button"
    @click="toggleThemeModeEffect"
  >
    <Sun
      v-if="isDarkMode"
      class="h-4 w-4 text-accent transition-transform duration-300"
      aria-hidden="true"
    />
    <Moon
      v-else
      class="h-4 w-4 text-ink-secondary transition-transform duration-300"
      aria-hidden="true"
    />
    <span class="hidden sm:inline font-mono text-xs tracking-wide">
      {{ isDarkMode ? 'LIGHT' : 'DARK' }}
    </span>
  </button>
</template>
