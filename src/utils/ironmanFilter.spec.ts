import { describe, expect, it } from 'vitest';
import type { IronmanSeriesRecord } from '@/shared-contract/resume.types';
import {
  countIronmanAchievements,
  filterIronmanSeries,
  getAvailableIronmanYears,
} from '@/utils/ironmanFilter';

const SAMPLE_SERIES: readonly IronmanSeriesRecord[] = [
  {
    id: 'series-2026',
    year: 2026,
    title: 'Vue 演進驗證 × AI Coding 時代的工程實踐',
    subtitle: '2026 iThome 鐵人賽',
    category: 'ai-engineering',
    awardLevel: 'upcoming',
    awardBadge: '2026 年度主題',
    articleCountLabel: '30 天實戰驗證系列',
    seriesUrl: 'https://ithelp.ithome.com.tw/users/20158099/ironman/9299',
    summary: 'Claude Code CLI 與 Vue 最新特性實戰',
    keyTakeaways: ['AI 工程實踐'],
    topics: ['Vue 演進', 'AI Coding'],
  },
  {
    id: 'series-2025',
    year: 2025,
    title: 'Vue3.6 的革新：深入理解 Composition API',
    subtitle: '2025 iThome 鐵人賽',
    category: 'vue',
    awardLevel: 'champion',
    awardBadge: 'Vue.js 組冠軍',
    articleCountLabel: '30 天冠軍完賽',
    seriesUrl: 'https://ithelp.ithome.com.tw/users/20158099/ironman/8445',
    summary: 'Composition API 底層響應式解析',
    keyTakeaways: ['冠軍完賽'],
    topics: ['Vue 3.6', 'Composition API'],
  },
  {
    id: 'series-2024-laravel',
    year: 2024,
    title: '後端小白自學 Laravel',
    subtitle: '2024 iThome 鐵人賽',
    category: 'backend',
    awardLevel: 'honorable',
    awardBadge: '後端佛心分享獎',
    articleCountLabel: '30 天跨界完賽',
    seriesUrl: 'https://ithelp.ithome.com.tw/users/20158099/ironman/7600',
    summary: 'PHP 8 與 PostgreSQL 自學筆記',
    keyTakeaways: ['整合測試'],
    topics: ['Laravel 9', 'PostgreSQL'],
  },
];

describe('ironmanFilter utilities', () => {
  it('returns all items when filters are default and keyword is empty', () => {
    const result = filterIronmanSeries(SAMPLE_SERIES, {
      year: 'all',
      category: 'all',
      searchKeyword: '',
    });

    expect(result).toHaveLength(3);
  });

  it('returns empty array safely when input series list is empty', () => {
    const result = filterIronmanSeries([], {
      year: 'all',
      category: 'all',
      searchKeyword: 'Vue',
    });

    expect(result).toEqual([]);
  });

  it('filters accurately by year and category simultaneously', () => {
    const result = filterIronmanSeries(SAMPLE_SERIES, {
      year: 2025,
      category: 'vue',
      searchKeyword: '   ',
    });

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('series-2025');
  });

  it('matches case-insensitive search keywords across title, summary, and topics', () => {
    const result = filterIronmanSeries(SAMPLE_SERIES, {
      year: 'all',
      category: 'all',
      searchKeyword: '  postgresql  ',
    });

    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('series-2024-laravel');
  });

  it('returns empty array when no items match impossible year boundary', () => {
    const result = filterIronmanSeries(SAMPLE_SERIES, {
      year: 1999,
      category: 'all',
      searchKeyword: '',
    });

    expect(result).toHaveLength(0);
  });

  it('extracts unique available years sorted descending', () => {
    const duplicatedList = [...SAMPLE_SERIES, SAMPLE_SERIES[1]!];
    expect(getAvailableIronmanYears(duplicatedList)).toEqual([2026, 2025, 2024]);
    expect(getAvailableIronmanYears([])).toEqual([]);
  });

  it('computes achievement metrics accurately including empty boundary', () => {
    const summary = countIronmanAchievements(SAMPLE_SERIES);
    expect(summary).toEqual({
      totalSeries: 3,
      championCount: 1,
      honorableCount: 1,
      yearsSpanLabel: '2024–2026',
    });

    const emptySummary = countIronmanAchievements([]);
    expect(emptySummary).toEqual({
      totalSeries: 0,
      championCount: 0,
      honorableCount: 0,
      yearsSpanLabel: '—',
    });
  });
});
