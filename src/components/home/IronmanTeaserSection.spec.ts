import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';
import IronmanTeaserSection from '@/components/home/IronmanTeaserSection.vue';
import { ROUTE_NAMES } from '@/router';

function createIronmanTeaserRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: ROUTE_NAMES.HOME, component: IronmanTeaserSection },
      { path: '/ironman', name: ROUTE_NAMES.IRONMAN, component: { template: '<div />' } },
    ],
  });
}

describe('IronmanTeaserSection Celadon stave accordion', () => {
  it('renders 5 topic staves with 2025 Champion open by default and switches on click', async () => {
    const testRouter = createIronmanTeaserRouter();
    await testRouter.push('/');
    await testRouter.isReady();

    const wrapper = mount(IronmanTeaserSection, {
      global: { plugins: [testRouter] },
    });

    expect(wrapper.text()).toContain('連續 4 屆・5 個 IT 鐵人賽主題');

    const staves = wrapper.findAll('[data-testid="ironman-stave"]');
    expect(staves).toHaveLength(5);

    // 2025 Champion (index 1) should be open by default
    expect(staves[1]?.attributes('aria-expanded')).toBe('true');
    expect(staves[0]?.attributes('aria-expanded')).toBe('false');

    // Click 2026 stave (index 0) and verify expansion switches cleanly
    await staves[0]?.trigger('click');
    expect(staves[0]?.attributes('aria-expanded')).toBe('true');
    expect(staves[1]?.attributes('aria-expanded')).toBe('false');

    // Verify all 5 official iThome series links are mounted
    for (const expectedId of ['6466', '7255', '7600', '8445', '9299']) {
      expect(
        wrapper
          .find(`a[href="https://ithelp.ithome.com.tw/users/20158099/ironman/${expectedId}"]`)
          .exists(),
      ).toBe(true);
    }
  });
});
