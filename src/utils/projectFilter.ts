import type {
  ProjectCategory,
  ProjectShowcaseItem,
} from '@/shared-contract/resume.types';

export function filterProjectsByCategory(
  projectList: readonly ProjectShowcaseItem[],
  category: 'all' | ProjectCategory,
): readonly ProjectShowcaseItem[] {
  if (category === 'all') {
    return [...projectList];
  }

  return projectList.filter((project) => project.category === category);
}

export function getFeaturedProjects(
  projectList: readonly ProjectShowcaseItem[],
): readonly ProjectShowcaseItem[] {
  return projectList.filter((project) => project.isFeatured);
}
