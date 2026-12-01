import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';
import FeaturedProjectsSection from '@/components/home/FeaturedProjectsSection.vue';
import { ROUTE_NAMES } from '@/router';

function createProjectsTestRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: ROUTE_NAMES.HOME, component: FeaturedProjectsSection },
      { path: '/projects', name: ROUTE_NAMES.PROJECTS, component: { template: '<div />' } },
    ],
  });
}

describe('FeaturedProjectsSection', () => {
  it('renders Vue Pain Validation Lab as featured with Live Demo and GitHub Repo links', async () => {
    const testRouter = createProjectsTestRouter();
    await testRouter.push('/');
    await testRouter.isReady();

    const wrapper = mount(FeaturedProjectsSection, {
      global: { plugins: [testRouter] },
    });

    expect(wrapper.text()).toContain('Vue Pain Validation Lab');

    const liveLink = wrapper.find('a[href="https://mengtingku.github.io/vue-pain-lab/#/"]');
    const repoLink = wrapper.find('a[href="https://github.com/MengtingKu/vue-pain-lab"]');
    expect(liveLink.exists()).toBe(true);
    expect(repoLink.exists()).toBe(true);
    expect(wrapper.findAll('article')).toHaveLength(4);
  });
});
