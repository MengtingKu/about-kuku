import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';
import HomeHeroSection from '@/components/home/HomeHeroSection.vue';
import { ROUTE_NAMES } from '@/router';

function createHeroTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: ROUTE_NAMES.HOME, component: HomeHeroSection },
      { path: '/ironman', name: ROUTE_NAMES.IRONMAN, component: { template: '<div />' } },
    ],
  });
}

describe('HomeHeroSection', () => {
  it('renders VueConf stage photo, Q-avatar, headline, metrics, and primary CTAs', async () => {
    const testRouter = createHeroTestRouter();
    await testRouter.push('/');
    await testRouter.isReady();

    const wrapper = mount(HomeHeroSection, {
      global: { plugins: [testRouter] },
    });

    expect(wrapper.find('h1').text()).toContain('Kuku');
    expect(wrapper.text()).not.toContain('古孟婷');
    expect(wrapper.text()).toContain('200%');
    expect(wrapper.text()).toContain('立即預約面談');
    expect(wrapper.text()).toContain('探索 5 個 IT 鐵人賽主題專頁');

    const renderedImages = wrapper.findAll('img');
    expect(renderedImages).toHaveLength(2);
    expect(renderedImages[0]?.attributes('alt')).toContain('2026 VueConf');
    expect(renderedImages[1]?.attributes('alt')).toContain('Q 版');
  });

  it('copies email to clipboard on button click', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    const testRouter = createHeroTestRouter();
    await testRouter.push('/');
    await testRouter.isReady();

    const wrapper = mount(HomeHeroSection, {
      global: { plugins: [testRouter] },
    });

    const copyButton = wrapper.get('[data-testid="hero-copy-email"]');
    await copyButton.trigger('click');
    expect(writeTextMock).toHaveBeenCalledWith('polorbear520@gmail.com');
  });
});
