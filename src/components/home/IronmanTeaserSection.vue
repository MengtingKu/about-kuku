<script setup lang="ts">
import { ArrowRight, Award, BookOpen, ChevronDown, ExternalLink, Sparkles } from 'lucide-vue-next';
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import ScrollRevealSection from '@/components/shared/ScrollRevealSection.vue';
import { IRONMAN_SERIES_LIST } from '@/data/resumeData';
import { ROUTE_NAMES } from '@/router';
import type { IronmanSeriesRecord } from '@/shared-contract/resume.types';

const DEFAULT_ACTIVE_ID =
  IRONMAN_SERIES_LIST.find((item) => item.awardLevel === 'champion')?.id ??
  IRONMAN_SERIES_LIST[0]?.id ??
  '';

const activeSeriesId = ref<string>(DEFAULT_ACTIVE_ID);

const selectStave = (seriesId: string): void => {
  activeSeriesId.value = seriesId;
};

const getShortSpineLabel = (series: IronmanSeriesRecord): string => {
  if (series.awardLevel === 'champion') return 'Vue.js 冠軍';
  if (series.awardLevel === 'honorable') return '佛心分享獎';
  if (series.awardLevel === 'upcoming') return 'AI 工程驗證';
  if (series.category === 'javascript') return 'JS 30 天';
  return 'Vue 起步';
};

const getPipColorClass = (series: IronmanSeriesRecord): string => {
  if (series.awardLevel === 'champion') return 'bg-accent';
  if (series.awardLevel === 'honorable') return 'bg-jade';
  if (series.awardLevel === 'upcoming') return 'bg-amber-500';
  return 'bg-ink-muted';
};
</script>

<template>
  <section
    id="ironman-spotlight"
    aria-labelledby="ironman-teaser-heading"
    class="border-b border-hairline py-16 sm:py-20"
  >
    <div class="editorial-container">
      <ScrollRevealSection>
        <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-2xl">
            <p class="font-mono text-xs uppercase tracking-widest text-accent">
              ITHOME IRONMAN · 2023–2026（2024 同屆雙軌）
            </p>
            <h2 id="ironman-teaser-heading" class="section-heading mt-1.5 font-bold text-ink">
              連續 4 屆・5 個 IT 鐵人賽主題
            </h2>
            <p class="mt-2 text-sm text-ink-secondary">
              點擊任一片立體書脊即可展開該主題核心收穫，或進入獨立專頁依年份與關鍵字篩選。
            </p>
          </div>

          <RouterLink
            :to="{ name: ROUTE_NAMES.IRONMAN }"
            class="clay-pill inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-hairline px-6 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
            data-testid="home-to-ironman-cta"
          >
            <BookOpen class="h-4 w-4 text-accent" aria-hidden="true" />
            <span>進入完整 5 主題專頁</span>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </RouterLink>
        </div>

        <!-- Celadon-inspired 5-Stave Interactive Ceramic Accordion -->
        <div
          class="ironman-slabrow mt-8"
          role="region"
          aria-label="IT 鐵人賽 5 個主題立體摺疊書脊"
        >
          <div
            v-for="series in IRONMAN_SERIES_LIST"
            :key="series.id"
            role="button"
            tabindex="0"
            :aria-expanded="activeSeriesId === series.id"
            :aria-label="`${series.year} ${series.title}`"
            class="ironman-stave focus-visible:outline-2 focus-visible:outline-accent"
            :class="{ 'is-open': activeSeriesId === series.id }"
            data-testid="ironman-stave"
            @click="selectStave(series.id)"
            @keydown.enter.prevent="selectStave(series.id)"
            @keydown.space.prevent="selectStave(series.id)"
          >
            <!-- Desktop Collapsed Vertical Spine -->
            <div
              class="hidden h-full flex-col items-center justify-between py-6 transition-opacity duration-200 lg:flex"
              :class="activeSeriesId === series.id ? 'pointer-events-none opacity-0' : 'opacity-100'"
              aria-hidden="true"
            >
              <div class="flex flex-col items-center gap-2.5">
                <span
                  class="h-3.5 w-3.5 rounded-full shadow-sm ring-2 ring-white/40"
                  :class="getPipColorClass(series)"
                />
                <span class="font-mono text-xs font-bold tracking-wider text-ink">
                  {{ series.year }}
                </span>
              </div>

              <span class="stave-spine-title max-h-48 overflow-hidden text-ellipsis whitespace-nowrap text-xs font-semibold tracking-wider text-ink-secondary">
                {{ getShortSpineLabel(series) }} ・ {{ series.topics[0] }}
              </span>

              <span class="font-mono text-[10px] font-semibold text-ink-muted">
                展開
              </span>
            </div>

            <!-- Mobile Accordion Header -->
            <div class="flex items-center justify-between gap-3 px-5 py-4 lg:hidden">
              <div class="flex min-w-0 items-center gap-3">
                <span
                  class="h-3 w-3 shrink-0 rounded-full"
                  :class="getPipColorClass(series)"
                  aria-hidden="true"
                />
                <span class="metric-numeral shrink-0 text-lg font-semibold text-ink">
                  {{ series.year }}
                </span>
                <span class="truncate text-sm font-bold text-ink">
                  {{ series.title }}
                </span>
              </div>
              <ChevronDown
                class="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-300"
                :class="{ 'rotate-180 text-accent': activeSeriesId === series.id }"
                aria-hidden="true"
              />
            </div>

            <!-- Expanded Stave Content Panel -->
            <div
              class="lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-between lg:p-7"
              :class="
                activeSeriesId === series.id
                  ? 'block px-5 pb-5 lg:opacity-100 lg:transition-opacity lg:delay-150 lg:duration-300'
                  : 'hidden lg:pointer-events-none lg:opacity-0'
              "
            >
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5">
                    <span class="metric-numeral text-3xl font-semibold text-ink">
                      {{ series.year }}
                    </span>
                    <span
                      class="inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs font-semibold"
                      :class="
                        series.awardLevel === 'champion'
                          ? 'bg-accent-soft text-accent'
                          : series.awardLevel === 'honorable'
                            ? 'bg-jade-soft text-jade'
                            : 'bg-subtle text-ink-secondary'
                      "
                    >
                      <Award
                        v-if="series.awardLevel === 'champion' || series.awardLevel === 'honorable'"
                        class="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <Sparkles
                        v-else-if="series.awardLevel === 'upcoming'"
                        class="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      {{ series.awardBadge }}
                    </span>
                  </div>

                  <span class="font-mono text-xs text-ink-muted">
                    {{ series.articleCountLabel }}
                  </span>
                </div>

                <h3 class="mt-3 text-lg font-bold leading-snug text-ink sm:text-xl">
                  {{ series.title }}
                </h3>

                <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {{ series.summary }}
                </p>

                <div class="clay-groove my-4" aria-hidden="true" />

                <ul class="space-y-1.5">
                  <li
                    v-for="point in series.keyTakeaways"
                    :key="point"
                    class="flex items-start gap-2 text-xs leading-relaxed text-ink sm:text-sm"
                  >
                    <span
                      class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>

              <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="topic in series.topics"
                    :key="topic"
                    class="rounded-md bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    #{{ topic }}
                  </span>
                </div>
                <a
                  :href="series.seriesUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="clay-btn-accent inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-on-accent"
                  @click.stop
                >
                  <span>前往 iThome 閱讀</span>
                  <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </ScrollRevealSection>
    </div>
  </section>
</template>
