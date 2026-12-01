<script setup lang="ts">
import { Compass, Handshake, Zap } from 'lucide-vue-next';
import ScrollRevealSection from '@/components/shared/ScrollRevealSection.vue';
import { VALUE_PILLARS } from '@/data/resumeData';

const PILLAR_ICONS = [Compass, Zap, Handshake] as const;
</script>

<template>
  <section
    id="value-proposition"
    aria-labelledby="value-heading"
    class="border-b border-hairline bg-subtle/45 py-12 sm:py-16"
  >
    <div class="editorial-container">
      <ScrollRevealSection>
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="font-mono text-xs uppercase tracking-widest text-accent">
              AT A GLANCE · 3-SECOND FOCUS
            </p>
            <h2 id="value-heading" class="section-heading mt-1 font-bold text-ink">
              我是誰・能提供什麼價值・下一步合作
            </h2>
          </div>
          <p class="font-mono text-xs text-ink-muted">
            WHO · VALUE · NEXT STEP
          </p>
        </div>

        <!-- Tactile 3D Ceramic Focus Tiles -->
        <div class="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <article
            v-for="(pillar, index) in VALUE_PILLARS"
            :key="pillar.id"
            class="clay-surface clay-interactive flex flex-col justify-between rounded-3xl border border-hairline p-6 hover:border-accent"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="font-mono text-xs font-semibold tracking-wider text-accent">
                  {{ pillar.indexLabel }}
                </span>
                <span class="clay-pill flex h-9 w-9 items-center justify-center rounded-xl border border-hairline">
                  <component
                    :is="PILLAR_ICONS[index]"
                    class="h-4 w-4 text-jade"
                    aria-hidden="true"
                  />
                </span>
              </div>

              <h3 class="mt-3 text-lg font-bold leading-snug text-ink">
                {{ pillar.title }}
              </h3>

              <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
                {{ pillar.summary }}
              </p>
            </div>

            <div class="mt-5 space-y-3.5">
              <div class="clay-groove" aria-hidden="true" />
              <span class="inline-flex items-center rounded-full bg-jade-soft px-3 py-1 font-mono text-xs font-semibold text-jade">
                {{ pillar.headlineMetric }}
              </span>
            </div>
          </article>
        </div>
      </ScrollRevealSection>
    </div>
  </section>
</template>
