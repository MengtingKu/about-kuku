<script setup lang="ts">
import { ArrowRight, ExternalLink } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';
import ProjectVisualPreview from '@/components/home/ProjectVisualPreview.vue';
import ScrollRevealSection from '@/components/shared/ScrollRevealSection.vue';
import { PROJECT_SHOWCASE } from '@/data/resumeData';
import { ROUTE_NAMES } from '@/router';
import { getFeaturedProjects } from '@/utils/projectFilter';

const FEATURED_PROJECTS = getFeaturedProjects(PROJECT_SHOWCASE);
</script>

<template>
  <section
    id="projects"
    aria-labelledby="projects-heading"
    class="border-b border-hairline bg-subtle/40 py-14 sm:py-18"
  >
    <div class="editorial-container">
      <ScrollRevealSection>
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="font-mono text-xs uppercase tracking-widest text-accent">
              SELECTED PORTFOLIO
            </p>
            <h2 id="projects-heading" class="section-heading mt-1 font-bold text-ink">
              精選代表專案
            </h2>
          </div>

          <RouterLink
            :to="{ name: ROUTE_NAMES.PROJECTS }"
            class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink underline decoration-hairline-strong underline-offset-6 transition-colors hover:text-accent hover:decoration-accent"
          >
            <span>查看全部 {{ PROJECT_SHOWCASE.length }} 件實績</span>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </RouterLink>
        </div>

        <!-- Balanced 2x2 Tactile 3D Ceramic Portfolio Grid -->
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article
            v-for="project in FEATURED_PROJECTS"
            :key="project.id"
            class="clay-surface clay-interactive group flex flex-col overflow-hidden rounded-3xl border border-hairline hover:border-accent"
          >
            <ProjectVisualPreview
              :kind="project.visualKind"
              :impact-badge="project.impactBadge"
              :title="project.title"
            />

            <div class="flex flex-1 flex-col justify-between p-6">
              <div>
                <div class="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                  <span>{{ project.category === 'enterprise' ? '企業級實戰' : '開源 / 個人作品' }}</span>
                  <span>{{ project.period }}</span>
                </div>

                <h3 class="mt-2 text-lg font-bold leading-snug text-ink sm:text-xl">
                  {{ project.title }}
                </h3>

                <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {{ project.solutionImpact }}
                </p>
              </div>

              <div class="mt-5 space-y-3.5 border-t border-hairline pt-4">
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="tech in project.techStack"
                    :key="tech"
                    class="rounded-md bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    {{ tech }}
                  </span>
                </div>

                <div v-if="project.links.length > 0" class="flex flex-wrap items-center gap-2.5">
                  <a
                    v-for="(link, linkIndex) in project.links"
                    :key="link.url"
                    :href="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors"
                    :class="
                      linkIndex === 0
                        ? 'clay-btn-accent text-on-accent'
                        : 'clay-pill border border-hairline text-ink hover:border-accent hover:text-accent'
                    "
                  >
                    <span>{{ link.label }}</span>
                    <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </ScrollRevealSection>
    </div>
  </section>
</template>
