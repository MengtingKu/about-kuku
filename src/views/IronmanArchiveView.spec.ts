import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';
import IronmanArchiveView from '@/views/IronmanArchiveView.vue';
import { ROUTE_NAMES } from '@/router';

function createTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: ROUTE_NAMES.HOME, component: { template: '<div />' } },
      { path: '/ironman', name: ROUTE_NAMES.IRONMAN, component: IronmanArchiveView },
    ],
  });
}

describe('IronmanArchiveView', () => {
  it('renders all 5 Ironman series by default and filters by keyword', async () => {
    const testRouter = createTestRouter();
    await testRouter.push('/ironman');
    await testRouter.isReady();

    const wrapper = mount(IronmanArchiveView, {
      global: { plugins: [testRouter] },
    });

    expect(wrapper.findAll('[data-testid="ironman-series-item"]')).toHaveLength(5);

    const searchInput = wrapper.get('[data-testid="ironman-search-input"]');
    await searchInput.setValue('Laravel');

    const filteredItems = wrapper.findAll('[data-testid="ironman-series-item"]');
    expect(filteredItems).toHaveLength(1);
    expect(filteredItems[0]?.text()).toContain('後端小白自學 Laravel');
  });

  it('shows empty state and resets filters when clicking reset button', async () => {
    const testRouter = createTestRouter();
    await testRouter.push('/ironman');
    await testRouter.isReady();

    const wrapper = mount(IronmanArchiveView, {
      global: { plugins: [testRouter] },
    });

    const searchInput = wrapper.get('[data-testid="ironman-search-input"]');
    await searchInput.setValue('不存在的技術關鍵字XYZ');

    expect(wrapper.findAll('[data-testid="ironman-series-item"]')).toHaveLength(0);
    expect(wrapper.text()).toContain('找不到符合條件的鐵人賽系列');

    const resetButton = wrapper
      .findAll('button')
      .find((button) => button.text().includes('顯示全部 5 個主題'));
    expect(resetButton).toBeDefined();
    await resetButton?.trigger('click');

    expect(wrapper.findAll('[data-testid="ironman-series-item"]')).toHaveLength(5);
  });
});
