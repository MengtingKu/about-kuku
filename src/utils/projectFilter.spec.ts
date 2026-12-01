import { describe, expect, it } from 'vitest';
import type { ProjectShowcaseItem } from '@/shared-contract/resume.types';
import { filterProjectsByCategory, getFeaturedProjects } from '@/utils/projectFilter';

const SAMPLE_PROJECTS: readonly ProjectShowcaseItem[] = [
  {
    id: 'p-1',
    title: '企業 B2B 後台',
    subtitle: '企業級',
    category: 'enterprise',
    visualKind: 'b2b-platform',
    impactBadge: '3 個月 → 1 個月',
    period: '2025',
    isFeatured: true,
    roleSummary: '前端架構',
    problemStatement: '時程緊迫',
    solutionImpact: '提速 200%',
    techStack: ['Vue 3'],
    links: [],
  },
  {
    id: 'p-2',
    title: 'Nuxt3 訂房系統',
    subtitle: '個人作品',
    category: 'side-project',
    visualKind: 'generic-web',
    impactBadge: 'SSR SEO',
    period: '2024',
    isFeatured: false,
    roleSummary: 'SSR 重構',
    problemStatement: 'SEO 強化',
    solutionImpact: '完整 SSR',
    techStack: ['Nuxt 3'],
    links: [],
  },
];

describe('projectFilter utilities', () => {
  it('returns all projects when category is all', () => {
    expect(filterProjectsByCategory(SAMPLE_PROJECTS, 'all')).toHaveLength(2);
  });

  it('filters projects by enterprise or side-project category', () => {
    expect(filterProjectsByCategory(SAMPLE_PROJECTS, 'enterprise')).toHaveLength(1);
    expect(filterProjectsByCategory(SAMPLE_PROJECTS, 'side-project')[0]?.id).toBe('p-2');
  });

  it('handles empty project lists gracefully', () => {
    expect(filterProjectsByCategory([], 'enterprise')).toEqual([]);
    expect(getFeaturedProjects([])).toEqual([]);
  });

  it('returns only featured projects', () => {
    const featured = getFeaturedProjects(SAMPLE_PROJECTS);
    expect(featured).toHaveLength(1);
    expect(featured[0]?.id).toBe('p-1');
  });
});
