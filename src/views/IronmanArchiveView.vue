<script setup lang="ts">
import {
  ArrowLeft,
  Award,
  ExternalLink,
  Mail,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-vue-next";
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import vueconfKeynoteImg from "@/assets/images/vueconf-2026-keynote.jpg";
import { IRONMAN_SERIES_LIST } from "@/data/resumeData";
import { ROUTE_NAMES } from "@/router";
import type { IronmanCategory } from "@/shared-contract/resume.types";
import {
  countIronmanAchievements,
  filterIronmanSeries,
  getAvailableIronmanYears,
} from "@/utils/ironmanFilter";

interface CategoryFilterOption {
  readonly value: "all" | IronmanCategory;
  readonly label: string;
}

const CATEGORY_OPTIONS: readonly CategoryFilterOption[] = [
  { value: "all", label: "全部主題" },
  { value: "vue", label: "Vue 核心" },
  { value: "ai-engineering", label: "AI 工程實踐" },
  { value: "javascript", label: "JavaScript" },
  { value: "backend", label: "後端 Laravel" },
];

const EVOLUTION_ARC: readonly {
  readonly year: string;
  readonly milestone: string;
}[] = [
  { year: "2023", milestone: "前端起步・Vue 生態系套件實戰" },
  { year: "2024", milestone: "雙軌挑戰・JS 底層 × Laravel 跨界獲獎" },
  { year: "2025", milestone: "深度突破・Vue 3.6 組冠軍 & VueConf 講師" },
  { year: "2026", milestone: "前瞻驗證・Vue 演進 × AI Coding 工程實踐" },
];

const selectedYear = ref<"all" | number>("all");
const selectedCategory = ref<"all" | IronmanCategory>("all");
const searchKeyword = ref<string>("");

const availableYears = getAvailableIronmanYears(IRONMAN_SERIES_LIST);
const achievementSummary = countIronmanAchievements(IRONMAN_SERIES_LIST);

const filteredSeriesList = computed(() =>
  filterIronmanSeries(IRONMAN_SERIES_LIST, {
    year: selectedYear.value,
    category: selectedCategory.value,
    searchKeyword: searchKeyword.value,
  }),
);

const hasActiveFilters = computed<boolean>(
  () =>
    selectedYear.value !== "all" ||
    selectedCategory.value !== "all" ||
    searchKeyword.value.trim().length > 0,
);

const resetAllFilters = (): void => {
  selectedYear.value = "all";
  selectedCategory.value = "all";
  searchKeyword.value = "";
};
</script>

<template>
  <div class="pb-20 pt-10 sm:pt-14">
    <div class="editorial-container">
      <!-- Breadcrumb -->
      <RouterLink
        :to="{ name: ROUTE_NAMES.HOME }"
        class="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
      >
        <ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
        <span>返回個人首頁</span>
      </RouterLink>

      <!-- Editorial Header with 2026 VueConf Visual Highlight -->
      <header class="mt-6 border-b border-hairline pb-10">
        <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <p class="font-mono text-xs uppercase tracking-widest text-accent">
              ITHOME IRONMAN DEDICATED ARCHIVE
            </p>
            <h1 class="hero-display mt-2 font-bold text-ink">
              iThome 鐵人賽 4 屆・5 主題全紀錄
            </h1>
            <p
              class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base"
            >
              2023 起步 → 2024 同屆雙軌挑戰（JS＋Laravel 獲佛心分享獎）→ 2025
              奪下 Vue.js 組冠軍並站上 2026 VueConf 講台 → 2026 驗證 AI Coding
              工程實踐。
            </p>

            <!-- Achievement Metrics Strip -->
            <dl
              class="mt-6 grid grid-cols-2 gap-4 border-t border-hairline pt-5 sm:grid-cols-4"
            >
              <div>
                <dt class="font-mono text-xs text-ink-muted">完賽主題數</dt>
                <dd
                  class="metric-numeral mt-0.5 text-2xl font-semibold text-ink sm:text-3xl"
                >
                  {{ achievementSummary.totalSeries }} 主題
                </dd>
              </div>
              <div>
                <dt class="font-mono text-xs text-ink-muted">分組冠軍</dt>
                <dd
                  class="metric-numeral mt-0.5 text-2xl font-semibold text-accent sm:text-3xl"
                >
                  {{ achievementSummary.championCount }}
                </dd>
              </div>
              <div>
                <dt class="font-mono text-xs text-ink-muted">分享獎／佳作</dt>
                <dd
                  class="metric-numeral mt-0.5 text-2xl font-semibold text-jade sm:text-3xl"
                >
                  {{ achievementSummary.honorableCount }}
                </dd>
              </div>
              <div>
                <dt class="font-mono text-xs text-ink-muted">創作年份</dt>
                <dd
                  class="metric-numeral mt-0.5 whitespace-nowrap text-2xl font-semibold text-ink sm:text-3xl"
                >
                  {{ achievementSummary.yearsSpanLabel }}
                </dd>
              </div>
            </dl>
          </div>

          <figure
            class="relative overflow-hidden rounded-2xl border border-hairline bg-ink lg:col-span-5"
          >
            <img
              :src="vueconfKeynoteImg"
              alt="Kuku 於 2026 VueConf 分享 Trust and Verify"
              width="833"
              height="471"
              class="aspect-16/10 w-full object-cover"
            />
            <figcaption
              class="bg-elevated px-4 py-2.5 font-mono text-[11px] text-ink-secondary"
            >
              從 2025 Vue.js 冠軍延伸至 2026 VueConf 講台
            </figcaption>
          </figure>
        </div>
      </header>

      <!-- 4-Year Growth Narrative Strip -->
      <section
        aria-labelledby="evolution-heading"
        class="border-b border-hairline py-8"
      >
        <h2
          id="evolution-heading"
          class="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted"
        >
          4-YEAR ENGINEERING GROWTH ARC / 技術成長脈絡
        </h2>
        <ol class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="step in EVOLUTION_ARC"
            :key="step.year"
            class="border-l-2 border-hairline pl-3.5"
          >
            <p class="font-mono text-xs font-semibold text-accent">
              {{ step.year }}
            </p>
            <p class="mt-1 text-sm font-medium text-ink">
              {{ step.milestone }}
            </p>
          </li>
        </ol>
      </section>

      <!-- Interactive Filter Controls -->
      <section aria-label="篩選鐵人賽系列" class="py-8">
        <div
          class="flex flex-col gap-5 rounded-2xl border border-hairline bg-elevated p-5"
        >
          <div
            class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <!-- Year filter -->
            <div
              class="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="依年份篩選"
            >
              <button
                type="button"
                class="min-h-10 rounded-full px-3.5 font-mono text-xs font-medium transition-colors cursor-pointer"
                :class="
                  selectedYear === 'all'
                    ? 'bg-ink text-canvas'
                    : 'border border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong hover:text-ink'
                "
                :aria-pressed="selectedYear === 'all'"
                @click="selectedYear = 'all'"
              >
                全部年份
              </button>
              <button
                v-for="year in availableYears"
                :key="year"
                type="button"
                class="min-h-10 rounded-full px-3.5 font-mono text-xs font-medium transition-colors cursor-pointer"
                :class="
                  selectedYear === year
                    ? 'bg-accent text-on-accent font-semibold'
                    : 'border border-hairline bg-canvas text-ink-secondary hover:border-hairline-strong hover:text-ink'
                "
                :aria-pressed="selectedYear === year"
                @click="selectedYear = year"
              >
                {{ year }}
              </button>
            </div>

            <!-- Search box -->
            <div class="relative w-full lg:w-72">
              <Search
                class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                v-model="searchKeyword"
                type="search"
                placeholder="搜尋關鍵字（如 Vue、Laravel、AI）"
                aria-label="搜尋鐵人賽主題或關鍵字"
                data-testid="ironman-search-input"
                class="min-h-11 w-full rounded-full border border-hairline bg-canvas pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
              />
            </div>
          </div>

          <!-- Category filter -->
          <div
            class="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4"
          >
            <div
              class="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="依技術主題篩選"
            >
              <button
                v-for="option in CATEGORY_OPTIONS"
                :key="option.value"
                type="button"
                class="min-h-9 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer"
                :class="
                  selectedCategory === option.value
                    ? 'bg-jade-soft font-semibold text-jade'
                    : 'bg-subtle/70 text-ink-secondary hover:bg-subtle hover:text-ink'
                "
                :aria-pressed="selectedCategory === option.value"
                @click="selectedCategory = option.value"
              >
                {{ option.label }}
              </button>
            </div>

            <div class="flex items-center gap-3">
              <p
                class="font-mono text-xs text-ink-muted"
                role="status"
                aria-live="polite"
              >
                顯示 {{ filteredSeriesList.length }} /
                {{ IRONMAN_SERIES_LIST.length }} 系列
              </p>
              <button
                v-if="hasActiveFilters"
                type="button"
                class="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-accent hover:underline cursor-pointer"
                @click="resetAllFilters"
              >
                <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
                <span>重設篩選</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Filtered Series List -->
      <section aria-label="鐵人賽系列清單">
        <div
          v-if="filteredSeriesList.length === 0"
          class="rounded-2xl border border-hairline bg-elevated p-12 text-center"
        >
          <p class="text-base font-semibold text-ink">
            找不到符合條件的鐵人賽系列
          </p>
          <p class="mt-2 text-sm text-ink-secondary">
            請嘗試更換年份、技術主題或清除搜尋關鍵字。
          </p>
          <button
            type="button"
            class="clay-btn-accent mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-on-accent cursor-pointer"
            @click="resetAllFilters"
          >
            <RotateCcw class="h-4 w-4" aria-hidden="true" />
            <span>顯示全部 5 個主題</span>
          </button>
        </div>

        <ol v-else class="space-y-6">
          <li
            v-for="series in filteredSeriesList"
            :key="series.id"
            class="@container rounded-2xl border border-hairline bg-elevated p-6 sm:p-8 transition-colors duration-200 hover:border-hairline-strong"
            data-testid="ironman-series-item"
          >
            <div class="grid grid-cols-1 gap-6 @3xl:grid-cols-12">
              <div class="space-y-3 @3xl:col-span-4">
                <div class="flex flex-wrap items-center gap-2">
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
                      v-if="
                        series.awardLevel === 'champion' ||
                        series.awardLevel === 'honorable'
                      "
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

                <p class="font-mono text-xs text-ink-muted">
                  {{ series.subtitle }} · {{ series.articleCountLabel }}
                </p>

                <div class="flex flex-wrap gap-1.5 pt-1">
                  <span
                    v-for="topic in series.topics"
                    :key="topic"
                    class="rounded-md border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    #{{ topic }}
                  </span>
                </div>

                <div class="pt-2">
                  <a
                    :href="series.seriesUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="clay-btn-accent inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-on-accent"
                  >
                    <span>前往 iThome 閱讀系列</span>
                    <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div class="space-y-4 @3xl:col-span-8">
                <h2 class="text-xl font-bold leading-snug text-ink sm:text-2xl">
                  <a
                    :href="series.seriesUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="transition-colors hover:text-accent hover:underline underline-offset-4"
                  >
                    {{ series.title }}
                  </a>
                </h2>
                <p
                  class="text-sm leading-relaxed text-ink-secondary sm:text-base"
                >
                  {{ series.summary }}
                </p>

                <div class="border-t border-hairline pt-4">
                  <p
                    class="font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                  >
                    KEY TAKEAWAYS / 系列核心收穫
                  </p>
                  <ul class="mt-2.5 space-y-2">
                    <li
                      v-for="point in series.keyTakeaways"
                      :key="point"
                      class="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <span
                        class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{{ point }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </section>

      <!-- Bottom CTA -->
      <aside
        class="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-hairline bg-subtle/60 p-7 sm:flex-row sm:items-center"
      >
        <div>
          <p class="font-mono text-xs uppercase tracking-wider text-accent">
            TECHNICAL SPEAKING &amp; HIRING
          </p>
          <p class="mt-1 text-lg font-bold text-ink">
            想進一步交流 Vue 3.6、AI Coding 工程實踐或團隊前端架構？
          </p>
        </div>
        <RouterLink
          :to="{ name: ROUTE_NAMES.HOME, hash: '#contact' }"
          class="clay-btn-accent inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-6 text-sm font-semibold text-on-accent"
        >
          <Mail class="h-4 w-4" aria-hidden="true" />
          <span>前往聯絡 Kuku</span>
        </RouterLink>
      </aside>
    </div>
  </div>
</template>
