<script setup lang="ts">
import { GraduationCap } from "lucide-vue-next";
import kukuAvatarImg from "@/assets/images/kuku-avatar-q.jpg";
import ScrollRevealSection from "@/components/shared/ScrollRevealSection.vue";
import { EDUCATION_RECORDS, EXPERIENCE_RECORDS } from "@/data/resumeData";

/**
 * Mobile / vertical (< lg) follows DOM order: 2026 NOW at top -> 2008 at bottom.
 * Desktop / horizontal (lg+) reverses visual column order: 2008 at left -> 2026 NOW at far right.
 */
const DESKTOP_CHRONOLOGICAL_ORDER_CLASSES: readonly string[] = [
  "lg:order-4",
  "lg:order-3",
  "lg:order-2",
  "lg:order-1",
];
</script>

<template>
  <section
    id="experience"
    aria-labelledby="experience-heading"
    class="border-b border-hairline py-14 sm:py-18"
  >
    <div class="editorial-container">
      <ScrollRevealSection>
        <!-- Lustro-inspired Roadmap Header -->
        <div
          class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div class="max-w-2xl">
            <p
              class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent"
            >
              <span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              CAREER ROADMAP · 2008 → 2026 NOW
            </p>
            <h2
              id="experience-heading"
              class="section-heading mt-1.5 font-bold text-ink"
            >
              持續交付的跨領域職涯軌道
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
              從 2008 年光電良率管理一路演進至 2026 年 AI
              協作與現代前端架構，每個階段都累積為此刻可即戰的系統控險能力。
            </p>
          </div>

          <!-- Compact Q-Avatar + Education Pill Strip -->
          <div
            class="clay-pill flex items-center gap-3.5 rounded-2xl border border-hairline px-4 py-3"
          >
            <img
              :src="kukuAvatarImg"
              alt="Kuku Q 版插畫頭像"
              width="44"
              height="44"
              loading="lazy"
              class="h-11 w-11 shrink-0 rounded-full border border-accent/40 bg-white object-cover"
            />
            <div class="min-w-0">
              <p
                class="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted"
              >
                <GraduationCap
                  class="h-3.5 w-3.5 text-accent"
                  aria-hidden="true"
                />
                <span>EDUCATION</span>
              </p>
              <div
                class="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs font-semibold text-ink"
              >
                <span v-for="edu in EDUCATION_RECORDS" :key="edu.id">
                  {{ edu.school }} {{ edu.department }}（{{ edu.degree }}）
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Desktop: Horizontal 2008 (Left) -> 2026 NOW (Right) | Mobile: Vertical 2026 NOW (Top) -> 2008 (Bottom) -->
        <div class="relative mt-10">
          <!-- Horizontal recessed groove rail on Desktop (lg+): builds left -> right toward 2026 NOW -->
          <div
            class="clay-well pointer-events-none absolute left-[8%] right-[8%] top-2 hidden h-1.5 rounded-full lg:block"
            aria-hidden="true"
          >
            <div
              class="h-full w-full rounded-full bg-linear-to-r from-transparent via-jade/55 to-accent/80"
            />
          </div>

          <!-- Vertical connector rail on Mobile (< lg): starts from 2026 NOW at top -> down to 2008 -->
          <div
            class="pointer-events-none absolute bottom-6 left-2.25 top-3 w-px bg-linear-to-b from-accent via-jade/60 to-hairline lg:hidden"
            aria-hidden="true"
          />

          <ol
            class="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-4"
            data-testid="experience-roadmap"
          >
            <li
              v-for="(exp, index) in EXPERIENCE_RECORDS"
              :key="exp.id"
              :data-current="exp.isCurrentRole ? 'true' : 'false'"
              :data-exp-id="exp.id"
              class="relative flex flex-col pl-8 lg:pl-0 lg:pt-9"
              :class="DESKTOP_CHRONOLOGICAL_ORDER_CLASSES[index]"
            >
              <!-- Timeline Node Dot -->
              <span
                class="absolute left-0 top-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 lg:left-1/2 lg:top-0 lg:-translate-x-1/2"
                :class="
                  exp.isCurrentRole
                    ? 'timeline-now-node border-accent bg-accent'
                    : index === 1
                      ? 'border-jade bg-canvas'
                      : 'border-hairline-strong bg-canvas'
                "
                aria-hidden="true"
              >
                <span
                  v-if="exp.isCurrentRole"
                  class="h-2 w-2 rounded-full bg-white"
                />
              </span>

              <!-- Period & Status Indicator -->
              <div
                class="flex flex-wrap items-center justify-between gap-2 lg:flex-col lg:items-center lg:gap-1 lg:text-center"
              >
                <p
                  class="font-mono text-xs font-semibold tracking-wider"
                  :class="
                    exp.isCurrentRole
                      ? 'text-accent'
                      : index === 1
                        ? 'text-jade'
                        : 'text-ink-muted'
                  "
                >
                  {{ exp.period }}
                </p>

                <span
                  class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                  :class="
                    exp.isCurrentRole
                      ? 'bg-accent-soft text-accent font-semibold'
                      : 'bg-subtle text-ink-secondary'
                  "
                >
                  <span
                    class="h-1.5 w-1.5 rounded-full"
                    :class="
                      exp.isCurrentRole
                        ? 'bg-accent'
                        : index === 1
                          ? 'bg-jade'
                          : 'bg-ink-muted'
                    "
                    aria-hidden="true"
                  />
                  <span>{{ exp.statusLabel }}</span>
                </span>
              </div>

              <!-- Milestone Card -->
              <article
                class="clay-surface clay-interactive mt-3 flex flex-1 flex-col justify-between rounded-3xl border p-5"
                :class="
                  exp.isCurrentRole
                    ? 'border-accent/65 ring-1 ring-accent/20'
                    : 'border-hairline hover:border-hairline-strong'
                "
              >
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <h3 class="text-base font-bold leading-snug text-ink">
                      {{ exp.company }}
                    </h3>
                    <span class="shrink-0 font-mono text-[11px] text-ink-muted">
                      {{ exp.duration }}
                    </span>
                  </div>

                  <p class="mt-0.5 text-xs font-semibold text-accent">
                    {{ exp.role }}
                    <span class="font-normal text-ink-muted"
                      >· {{ exp.industry }}</span
                    >
                  </p>

                  <ul class="mt-3.5 space-y-2 border-t border-hairline pt-3.5">
                    <li
                      v-for="bullet in exp.highlights"
                      :key="bullet"
                      class="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                    >
                      <span
                        class="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                        :class="exp.isCurrentRole ? 'bg-accent' : 'bg-jade'"
                        aria-hidden="true"
                      />
                      <span>{{ bullet }}</span>
                    </li>
                  </ul>
                </div>

                <div
                  class="mt-4 flex flex-wrap gap-1 border-t border-hairline pt-3"
                >
                  <span
                    v-for="tag in exp.tags"
                    :key="tag"
                    class="rounded-md bg-subtle px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                  >
                    {{ tag }}
                  </span>
                </div>
              </article>
            </li>
          </ol>
        </div>
      </ScrollRevealSection>
    </div>
  </section>
</template>
