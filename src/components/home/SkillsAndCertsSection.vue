<script setup lang="ts">
import { BadgeCheck, Sparkles } from 'lucide-vue-next';
import vueconfKeynoteImg from '@/assets/images/vueconf-2026-keynote.jpg';
import ScrollRevealSection from '@/components/shared/ScrollRevealSection.vue';
import { CERTIFICATION_RECORDS, SKILL_MASTERY_BARS } from '@/data/resumeData';
</script>

<template>
  <section
    id="skills"
    aria-labelledby="skills-heading"
    class="border-b border-hairline py-14 sm:py-18"
  >
    <div class="editorial-container">
      <ScrollRevealSection>
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="font-mono text-xs uppercase tracking-widest text-accent">
              CORE SKILLS &amp; CREDENTIALS
            </p>
            <h2 id="skills-heading" class="section-heading mt-1 font-bold text-ink">
              核心技術掌握度與專業認證
            </h2>
          </div>
          <p class="font-mono text-xs text-ink-muted">
            KEYNOTE · SKILLS · CERTIFICATIONS
          </p>
        </div>

        <!-- 上 1：2026 VueConf 完整 16:9 橫向視覺焦點橫幅（陶瓷立體框架） -->
        <figure
          class="clay-surface group mt-8 overflow-hidden rounded-3xl border border-hairline"
        >
          <div class="grid grid-cols-1 items-center lg:grid-cols-12">
            <div class="relative aspect-[16/9] w-full overflow-hidden bg-ink lg:col-span-7">
              <img
                :src="vueconfKeynoteImg"
                alt="2026 VueConf 大螢幕投影：Trust and Verify 用工程方法探索 Vue 更新的價值，Kuku 主講"
                width="833"
                height="471"
                loading="lazy"
                class="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span
                class="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 font-mono text-[11px] font-medium text-amber-200 backdrop-blur-xs"
              >
                <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
                VUECONF 2026 KEYNOTE SPEAKER
              </span>
            </div>

            <figcaption class="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
              <p class="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                ENGINEERING PHILOSOPHY
              </p>
              <p class="mt-2 font-serif text-xl font-semibold leading-snug text-ink sm:text-2xl">
                「Trust and Verify：用工程方法探索 Vue 更新的價值」
              </p>
              <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
                從 10 年良率分析到現代前端架構，我不盲從框架潮流，而是透過實證數據、嚴格型別契約與自動化測試，確保每一次升級與交付都經得起商業規模考驗。
              </p>
              <div class="mt-5 flex flex-wrap items-center gap-2 border-t border-hairline pt-4 font-mono text-[11px]">
                <span class="rounded-md bg-subtle px-2.5 py-1 text-ink-secondary">實證驅動</span>
                <span class="rounded-md bg-subtle px-2.5 py-1 text-ink-secondary">Contract-First</span>
                <span class="rounded-md bg-subtle px-2.5 py-1 text-ink-secondary">TDD 測試紀律</span>
              </div>
            </figcaption>
          </div>
        </figure>

        <!-- 下 2：左欄凹槽立體技能進度條 / 右欄專業榮譽與證照 -->
        <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- 下左：6 大核心技術進度條 -->
          <div class="clay-surface rounded-3xl border border-hairline p-6 sm:p-7 lg:col-span-7">
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
              SKILL MASTERY / 核心技術深度
            </p>
            <ul class="mt-5 space-y-4">
              <li
                v-for="bar in SKILL_MASTERY_BARS"
                :key="bar.id"
                class="space-y-1.5"
              >
                <div class="flex items-baseline justify-between gap-2">
                  <span class="text-sm font-semibold text-ink">
                    {{ bar.label }}
                  </span>
                  <span class="font-mono text-xs font-semibold text-accent">
                    {{ bar.proficiencyPercent }}%
                  </span>
                </div>
                <div
                  class="clay-well h-3 w-full overflow-hidden rounded-full p-0.5"
                  role="progressbar"
                  :aria-valuenow="bar.proficiencyPercent"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  :aria-label="bar.label"
                >
                  <div
                    class="skill-bar-fill h-full rounded-full bg-gradient-to-r from-accent to-jade shadow-xs"
                    :style="{ width: `${bar.proficiencyPercent}%` }"
                  />
                </div>
                <p class="font-mono text-[11px] text-ink-muted">
                  {{ bar.detail }}
                </p>
              </li>
            </ul>
          </div>

          <!-- 下右：專業資格認證與榮譽 -->
          <div class="clay-surface flex flex-col justify-between rounded-3xl border border-hairline p-6 sm:p-7 lg:col-span-5">
            <div>
              <p class="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted">
                CERTIFICATIONS &amp; HONORS / 榮譽與證照
              </p>

              <ul class="mt-5 divide-y divide-hairline">
                <li
                  v-for="cert in CERTIFICATION_RECORDS"
                  :key="cert.id"
                  class="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div class="min-w-0">
                    <p class="flex items-center gap-1.5 text-sm font-semibold text-ink">
                      <BadgeCheck
                        v-if="cert.isPrimary"
                        class="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{{ cert.title }}</span>
                    </p>
                    <p class="mt-0.5 text-xs text-ink-secondary">
                      {{ cert.credentialNote }}
                    </p>
                  </div>
                  <span class="shrink-0 font-mono text-[11px] text-ink-muted">
                    {{ cert.issuer }}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </ScrollRevealSection>
    </div>
  </section>
</template>
