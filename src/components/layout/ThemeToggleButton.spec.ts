import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it } from 'vitest';
import ThemeToggleButton from '@/components/layout/ThemeToggleButton.vue';
import { resetThemeStateForTest } from '@/composables/useThemeMode';

describe('ThemeToggleButton', () => {
  beforeEach(() => {
    resetThemeStateForTest();
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('toggles dark class and aria-pressed state when clicked', async () => {
    const wrapper = mount(ThemeToggleButton);
    const button = wrapper.get('[data-testid="theme-toggle-button"]');

    expect(button.attributes('aria-pressed')).toBe('false');

    await button.trigger('click');
    expect(button.attributes('aria-pressed')).toBe('true');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    await button.trigger('click');
    expect(button.attributes('aria-pressed')).toBe('false');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
