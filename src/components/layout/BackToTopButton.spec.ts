import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import BackToTopButton from '@/components/layout/BackToTopButton.vue';

describe('BackToTopButton', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('stays hidden at top, appears after scrolling past threshold, and scrolls to top on click', async () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    const wrapper = mount(BackToTopButton);
    expect(wrapper.find('[data-testid="back-to-top-button"]').exists()).toBe(false);

    Object.defineProperty(window, 'scrollY', {
      value: 480,
      writable: true,
      configurable: true,
    });
    window.dispatchEvent(new Event('scroll'));
    await wrapper.vm.$nextTick();

    const button = wrapper.get('[data-testid="back-to-top-button"]');
    expect(button.attributes('aria-label')).toBe('回到頁面頂端');

    await button.trigger('click');
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
