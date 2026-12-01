import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import ExperienceTimelineSection from '@/components/home/ExperienceTimelineSection.vue';

describe('ExperienceTimelineSection responsive roadmap ordering', () => {
  it('places 2026 NOW first in vertical DOM order while ordering it rightmost (lg:order-4) on desktop', () => {
    const wrapper = mount(ExperienceTimelineSection);
    const items = wrapper.findAll('ol > li');

    expect(items).toHaveLength(4);

    // Top item in vertical mobile view = 2026 NOW, mapped to rightmost column on desktop
    expect(items[0]?.attributes('data-current')).toBe('true');
    expect(items[0]?.text()).toContain('2025/04 – 2026 NOW');
    expect(items[0]?.classes()).toContain('lg:order-4');

    // Bottom item in vertical mobile view = 2008 AUO, mapped to leftmost column on desktop
    expect(items[3]?.text()).toContain('友達光電');
    expect(items[3]?.classes()).toContain('lg:order-1');
  });
});
