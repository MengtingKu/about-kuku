export type ThemeMode = 'light' | 'dark';

export type ProjectCategory = 'enterprise' | 'side-project';

export type ProjectVisualKind =
  | 'vue-pain-lab'
  | 'b2b-platform'
  | 'rhythm-chart'
  | 'react-commerce'
  | 'generic-web';

export type IronmanCategory = 'vue' | 'javascript' | 'backend' | 'ai-engineering';

export type AwardLevel = 'champion' | 'honorable' | 'completed' | 'upcoming';

export interface ProfileHighlightMetric {
  readonly id: string;
  readonly value: string;
  readonly unit: string;
  readonly label: string;
  readonly detail: string;
}

export interface ValuePillarItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly headlineMetric: string;
  readonly summary: string;
  readonly proofPoints: readonly string[];
}

export interface ExperienceRecord {
  readonly id: string;
  readonly company: string;
  readonly industry: string;
  readonly role: string;
  readonly location: string;
  readonly period: string;
  readonly duration: string;
  readonly statusLabel: string;
  readonly isCurrentRole: boolean;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
}

export interface EducationRecord {
  readonly id: string;
  readonly school: string;
  readonly department: string;
  readonly degree: string;
  readonly period: string;
}

export interface ProjectLinkItem {
  readonly label: string;
  readonly url: string;
}

export interface ProjectShowcaseItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: ProjectCategory;
  readonly visualKind: ProjectVisualKind;
  readonly impactBadge: string;
  readonly period: string;
  readonly isFeatured: boolean;
  readonly roleSummary: string;
  readonly problemStatement: string;
  readonly solutionImpact: string;
  readonly techStack: readonly string[];
  readonly links: readonly ProjectLinkItem[];
}

export interface IronmanSeriesRecord {
  readonly id: string;
  readonly year: number;
  readonly title: string;
  readonly subtitle: string;
  readonly category: IronmanCategory;
  readonly awardLevel: AwardLevel;
  readonly awardBadge: string;
  readonly articleCountLabel: string;
  readonly seriesUrl: string;
  readonly summary: string;
  readonly keyTakeaways: readonly string[];
  readonly topics: readonly string[];
}

export interface SkillMasteryBar {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly proficiencyPercent: number;
}

export interface SkillCategoryGroup {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly string[];
}

export interface CertificationRecord {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly credentialNote: string;
  readonly isPrimary: boolean;
}

export interface ContactProfile {
  readonly fullNameZh: string;
  readonly fullNameEn: string;
  readonly nickname: string;
  readonly roleHeadline: string;
  readonly availabilityLabel: string;
  readonly email: string;
  readonly phone: string;
  readonly contactHours: string;
  readonly preferredLocations: string;
  readonly remotePreference: string;
}

export interface ProfileHeroContract {
  readonly eyebrowBadges: readonly string[];
  readonly whoAmIHeadline: string;
  readonly valueHeadline: string;
  readonly leadDescription: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
}
