import type {
  IronmanCategory,
  IronmanSeriesRecord,
} from '@/shared-contract/resume.types';

export interface IronmanFilterOptions {
  readonly year: 'all' | number;
  readonly category: 'all' | IronmanCategory;
  readonly searchKeyword: string;
}

export interface IronmanAchievementSummary {
  readonly totalSeries: number;
  readonly championCount: number;
  readonly honorableCount: number;
  readonly yearsSpanLabel: string;
}

function matchesKeyword(series: IronmanSeriesRecord, normalizedKeyword: string): boolean {
  if (normalizedKeyword.length === 0) {
    return true;
  }

  const searchableSegments: readonly string[] = [
    series.title,
    series.subtitle,
    series.summary,
    series.awardBadge,
    ...series.topics,
    ...series.keyTakeaways,
  ];

  return searchableSegments.some((segment) =>
    segment.toLowerCase().includes(normalizedKeyword),
  );
}

export function filterIronmanSeries(
  seriesList: readonly IronmanSeriesRecord[],
  options: IronmanFilterOptions,
): readonly IronmanSeriesRecord[] {
  const normalizedKeyword = options.searchKeyword.trim().toLowerCase();

  return seriesList.filter((series) => {
    const isYearMatched = options.year === 'all' || series.year === options.year;
    const isCategoryMatched =
      options.category === 'all' || series.category === options.category;

    return isYearMatched && isCategoryMatched && matchesKeyword(series, normalizedKeyword);
  });
}

export function getAvailableIronmanYears(
  seriesList: readonly IronmanSeriesRecord[],
): readonly number[] {
  const uniqueYears = new Set<number>(seriesList.map((series) => series.year));
  return Array.from(uniqueYears).sort((yearA, yearB) => yearB - yearA);
}

export function countIronmanAchievements(
  seriesList: readonly IronmanSeriesRecord[],
): IronmanAchievementSummary {
  if (seriesList.length === 0) {
    return {
      totalSeries: 0,
      championCount: 0,
      honorableCount: 0,
      yearsSpanLabel: '—',
    };
  }

  const years = getAvailableIronmanYears(seriesList);
  const newestYear = years[0];
  const oldestYear = years[years.length - 1];
  const yearsSpanLabel =
    newestYear === oldestYear ? `${newestYear}` : `${oldestYear}–${newestYear}`;

  return {
    totalSeries: seriesList.length,
    championCount: seriesList.filter((item) => item.awardLevel === 'champion').length,
    honorableCount: seriesList.filter((item) => item.awardLevel === 'honorable').length,
    yearsSpanLabel,
  };
}
