import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import ContactCtaSection from '@/components/home/ContactCtaSection.vue';

describe('ContactCtaSection privacy & CTA', () => {
  it('renders Email and contact hours while strictly hiding phone number and location', () => {
    const wrapper = mount(ContactCtaSection);
    const renderedText = wrapper.text();

    expect(renderedText).toContain('polorbear520@gmail.com');
    expect(renderedText).toContain('CONTACT HOURS');
    expect(renderedText).toContain('可全遠端／混合協作');
    expect(renderedText).not.toContain('PHONE');
    expect(renderedText).not.toContain('LOCATION');
    expect(renderedText).not.toContain('0975');
    expect(renderedText).not.toContain('台中市');
    expect(renderedText).not.toContain('彰化縣');
    expect(wrapper.find('a[href^="tel:"]').exists()).toBe(false);
  });
});
