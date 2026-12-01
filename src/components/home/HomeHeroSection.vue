<script setup lang="ts">
import { ArrowRight, Check, Copy, Mail, Mic2 } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';
import kukuAvatarImg from '@/assets/images/kuku-avatar-q.jpg';
import vueconfPodiumImg from '@/assets/images/vueconf-2026-podium.jpg';
import { useClipboardCopy } from '@/composables/useClipboardCopy';
import { CONTACT_PROFILE, IMPACT_METRICS, PROFILE_HERO } from '@/data/resumeData';
import { ROUTE_NAMES } from '@/router';

const { hasCopied, copyErrorMessage, copyTextToClipboard } = useClipboardCopy();

const handleCopyEmail = async (): Promise<void> => {
  await copyTextToClipboard(CONTACT_PROFILE.email);
};
</script>

<template>
  <section
    aria-labelledby="hero-heading"
    class="border-b border-hairline"
  >
    <!-- Stimulus-inspired 50/50 Visual Split-Screen Hero -->
    <div class="editorial-container py-8 sm:py-12 lg:py-14">
      <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <!-- Left 6 cols: Authentic 2026 VueConf Stage Photography + Q-Avatar Badge -->
        <div class="hero-stagger hero-delay-1 relative lg:col-span-6">
          <div
            class="clay-surface group relative overflow-hidden rounded-3xl border border-hairline p-2"
          >
            <div class="relative overflow-hidden rounded-2xl bg-subtle">
              <img
                :src="vueconfPodiumImg"
                alt="Kuku 於 2026 VueConf 擔任講師演講現場：Trust and Verify 用工程方法探索 Vue 更新的價值"
                width="833"
                height="471"
                fetchpriority="high"
                class="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:aspect-[16/10]"
              />
              <div
                class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent"
                aria-hidden="true"
              />
              <div class="absolute left-3.5 top-3.5">
                <div class="inline-flex items-center gap-1.5 rounded-full bg-black/72 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs sm:px-3.5 sm:py-1.5 sm:text-xs">
                  <Mic2 class="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  <span>2026 VueConf 講師 ・ Trust and Verify</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Floating Easy-Profile style Circular Q-Avatar -->
          <div
            class="avatar-float clay-pill absolute -bottom-5 right-4 flex items-center gap-2.5 rounded-full border border-hairline py-1.5 pl-1.5 pr-4 sm:right-6"
          >
            <img
              :src="kukuAvatarImg"
              alt="Kuku Q 版個人插畫頭像"
              width="52"
              height="52"
              class="h-12 w-12 rounded-full border border-hairline bg-white object-cover"
            />
            <div class="leading-tight">
              <p class="text-xs font-bold text-ink">Hi, I'm Kuku!</p>
              <p class="font-mono text-[10px] text-jade">Vue.js 組冠軍</p>
            </div>
          </div>
        </div>

        <!-- Right 6 cols: Scannable 5-Second HR Pitch & Immediate CTAs -->
        <div class="pt-4 lg:col-span-6 lg:pt-0">
          <div class="hero-stagger hero-delay-1 flex flex-wrap items-center gap-2">
            <span
              class="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-3 py-1 text-xs font-medium text-ink"
            >
              <span class="h-2 w-2 rounded-full bg-jade" aria-hidden="true" />
              {{ CONTACT_PROFILE.availabilityLabel }}
            </span>
            <span
              v-for="badge in PROFILE_HERO.eyebrowBadges"
              :key="badge"
              class="rounded-full bg-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary"
            >
              {{ badge }}
            </span>
          </div>

          <h1
            id="hero-heading"
            class="hero-stagger hero-delay-2 hero-display mt-5 font-bold text-ink"
          >
            <span class="block">Kuku</span>
            <span class="mt-1 block text-[0.68em] font-semibold tracking-tight text-ink-secondary">
              資深前端工程師
            </span>
          </h1>

          <p
            class="hero-stagger hero-delay-3 mt-3 text-base font-semibold text-accent sm:text-lg"
          >
            {{ PROFILE_HERO.valueHeadline }}
          </p>

          <p
            class="hero-stagger hero-delay-4 mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base"
          >
            {{ PROFILE_HERO.leadDescription }}
          </p>

          <!-- Ultra-scannable 4-Metric Tactile Ceramic Grid -->
          <dl
            class="hero-stagger hero-delay-4 mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-2"
          >
            <div
              v-for="metric in IMPACT_METRICS"
              :key="metric.id"
              class="clay-surface clay-interactive rounded-2xl border border-hairline px-4 py-3.5 hover:border-accent"
            >
              <div class="flex items-baseline justify-between gap-2">
                <dd class="metric-numeral text-2xl font-semibold text-ink">
                  {{ metric.value }}
                </dd>
                <dt class="font-mono text-[11px] font-medium text-accent">
                  {{ metric.unit }}
                </dt>
              </div>
              <p class="mt-1 text-xs font-medium text-ink-secondary">
                {{ metric.label }}
              </p>
            </div>
          </dl>

          <!-- Direct Action CTAs -->
          <div class="hero-stagger hero-delay-5 mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              class="clay-btn-accent inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-on-accent"
            >
              <Mail class="h-4 w-4" aria-hidden="true" />
              <span>{{ PROFILE_HERO.primaryCtaLabel }}</span>
            </a>

            <button
              type="button"
              class="clay-pill inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-hairline px-4 text-sm font-medium text-ink hover:border-hairline-strong cursor-pointer"
              data-testid="hero-copy-email"
              @click="handleCopyEmail"
            >
              <Check v-if="hasCopied" class="h-4 w-4 text-jade" aria-hidden="true" />
              <Copy v-else class="h-4 w-4 text-ink-secondary" aria-hidden="true" />
              <span>{{ hasCopied ? '已複製 Email' : CONTACT_PROFILE.email }}</span>
            </button>

            <RouterLink
              :to="{ name: ROUTE_NAMES.IRONMAN }"
              class="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold text-ink underline decoration-hairline-strong underline-offset-6 transition-colors hover:text-accent hover:decoration-accent"
            >
              <span>{{ PROFILE_HERO.secondaryCtaLabel }}</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </RouterLink>
          </div>

          <p
            v-if="copyErrorMessage"
            class="mt-2 text-xs text-accent"
            role="status"
            aria-live="polite"
          >
            {{ copyErrorMessage }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
