<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next';
import { computed, onMounted, onUnmounted, ref } from 'vue';

const SHOW_THRESHOLD_PX = 320;
const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const isVisible = ref<boolean>(false);
const scrollProgress = ref<number>(0);

const ringDashOffset = computed<number>(
  () => RING_CIRCUMFERENCE * (1 - scrollProgress.value),
);

const syncScrollStateEffect = (): void => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  const currentY = window.scrollY;
  isVisible.value = currentY >= SHOW_THRESHOLD_PX;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  if (scrollableHeight <= 0) {
    scrollProgress.value = 0;
    return;
  }
  scrollProgress.value = Math.min(1, Math.max(0, currentY / scrollableHeight));
};

const scrollToTopEffect = (): void => {
  if (typeof window === 'undefined') {
    return;
  }
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
};

onMounted(() => {
  syncScrollStateEffect();
  window.addEventListener('scroll', syncScrollStateEffect, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', syncScrollStateEffect);
});
</script>

<template>
  <Transition name="page-fade">
    <button
      v-if="isVisible"
      type="button"
      aria-label="回到頁面頂端"
      data-testid="back-to-top-button"
      class="clay-pill fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-hairline text-ink hover:border-accent hover:text-accent cursor-pointer sm:bottom-7 sm:right-7"
      @click="scrollToTopEffect"
    >
      <svg
        class="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          :r="RING_RADIUS"
          fill="none"
          stroke="var(--border-hairline)"
          stroke-width="2"
          opacity="0.45"
        />
        <circle
          cx="24"
          cy="24"
          :r="RING_RADIUS"
          fill="none"
          stroke="var(--accent-primary)"
          stroke-width="2.25"
          stroke-linecap="round"
          :stroke-dasharray="RING_CIRCUMFERENCE"
          :stroke-dashoffset="ringDashOffset"
        />
      </svg>
      <ArrowUp class="relative h-4 w-4" aria-hidden="true" />
    </button>
  </Transition>
</template>
