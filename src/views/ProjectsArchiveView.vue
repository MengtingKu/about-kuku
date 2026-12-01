<script setup lang="ts">
import { ArrowLeft, ExternalLink, Mail } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import ProjectVisualPreview from '@/components/home/ProjectVisualPreview.vue';
import { PROJECT_SHOWCASE } from '@/data/resumeData';
import { ROUTE_NAMES } from '@/router';
import type { ProjectCategory } from '@/shared-contract/resume.types';
import { filterProjectsByCategory } from '@/utils/projectFilter';

interface ProjectFilterTab {
  readonly value: 'all' | ProjectCategory;
  readonly label: string;
}

const FILTER_TABS: readonly ProjectFilterTab[] = [
  { value: 'all', label: '全部實績' },
  { value: 'enterprise', label: '企業級 B2B 實戰' },
  { value: 'side-project', label: '個人全端／前端作品' },
];

const selectedCategory = ref<'all' | ProjectCategory>('all');

const filteredProjects = computed(() =>
  filterProjectsByCategory(PROJECT_SHOWCASE, selectedCategory.value),
);
</script>

<template>
  <div class="pb-20 pt-10 sm:pt-14">
    <div class="editorial-container">
      <RouterLink
        :to="{ name: ROUTE_NAMES.HOME }"
        class="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
      >
        <ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
        <span>返回個人首頁</span>
      </RouterLink>

      <header class="mt-6 border-b border-hairline pb-8">
        <p class="font-mono text-xs uppercase tracking-widest text-accent">
          PROJECT PORTFOLIO · END-TO-END DELIVERY
        </p>
        <h1 class="hero-display mt-2 font-bold text-ink">
          專案實績與技術作品集
        </h1>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          涵蓋企業級高複雜度 B2B 遊戲多層級前後台、獨創「業績節奏圖」數據儀表板，以及使用 React、Nuxt 3、ES6 與 SCSS 打造的個人前後台作品。
        </p>

        <div class="mt-6 flex flex-wrap gap-2" role="group" aria-label="篩選專案類別">
          <button
            v-for="tab in FILTER_TABS"
            :key="tab.value"
            type="button"
            class="min-h-11 rounded-full px-4 text-sm font-medium transition-colors cursor-pointer"
            :class="
              selectedCategory === tab.value
                ? 'bg-ink text-canvas font-semibold'
                : 'border border-hairline bg-elevated text-ink-secondary hover:border-hairline-strong hover:text-ink'
            "
            :aria-pressed="selectedCategory === tab.value"
            @click="selectedCategory = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>
      </header>

      <ol class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="project in filteredProjects"
          :key="project.id"
          class="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-elevated transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
        >
          <ProjectVisualPreview
            :kind="project.visualKind"
            :impact-badge="project.impactBadge"
            :title="project.title"
          />

          <div class="flex flex-1 flex-col justify-between p-5">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                <span
                  class="rounded-full px-2.5 py-0.5 font-semibold"
                  :class="
                    project.category === 'enterprise'
                      ? 'bg-accent-soft text-accent'
                      : 'bg-subtle text-ink-secondary'
                  "
                >
                  {{ project.category === 'enterprise' ? '企業實戰' : '個人作品' }}
                </span>
                <span>{{ project.period }}</span>
              </div>

              <h2 class="mt-3 text-lg font-bold leading-snug text-ink">
                {{ project.title }}
              </h2>
              <p class="mt-1 text-xs font-medium text-ink-muted">
                {{ project.roleSummary }}
              </p>

              <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
                {{ project.solutionImpact }}
              </p>
            </div>

            <div class="mt-5 space-y-3 border-t border-hairline pt-4">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in project.techStack"
                  :key="tech"
                  class="rounded-md bg-subtle px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                >
                  {{ tech }}
                </span>
              </div>

              <div v-if="project.links.length > 0" class="flex flex-wrap gap-3">
                <a
                  v-for="link in project.links"
                  :key="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  <span>{{ link.label }}</span>
                  <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </li>
      </ol>

      <aside
        class="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-hairline bg-subtle/60 p-7 sm:flex-row sm:items-center"
      >
        <div>
          <p class="font-mono text-xs uppercase tracking-wider text-accent">
            INTERESTED IN WORKING TOGETHER?
          </p>
          <p class="mt-1 text-lg font-bold text-ink">
            歡迎預約面談，我可以現場拆解專案架構與交付細節。
          </p>
        </div>
        <RouterLink
          :to="{ name: ROUTE_NAMES.HOME, hash: '#contact' }"
          class="clay-btn-accent inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-6 text-sm font-semibold text-on-accent"
        >
          <Mail class="h-4 w-4" aria-hidden="true" />
          <span>立即預約聯絡</span>
        </RouterLink>
      </aside>
    </div>
  </div>
</template>
