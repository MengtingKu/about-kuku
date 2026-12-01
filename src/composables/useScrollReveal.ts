import { onMounted, onUnmounted, ref, type Ref } from 'vue';

export interface ScrollRevealState {
  readonly isRevealed: Ref<boolean>;
}

const DEFAULT_VISIBILITY_THRESHOLD = 0.12;

export function useScrollReveal(
  targetElementRef: Readonly<Ref<HTMLElement | null>>,
  threshold: number = DEFAULT_VISIBILITY_THRESHOLD,
): ScrollRevealState {
  const isRevealed = ref<boolean>(false);
  let observerInstance: IntersectionObserver | null = null;

  onMounted(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === 'undefined' ||
      targetElementRef.value === null
    ) {
      isRevealed.value = true;
      return;
    }

    observerInstance = new IntersectionObserver(
      (entries) => {
        const hasIntersectingEntry = entries.some((entry) => entry.isIntersecting);
        if (hasIntersectingEntry) {
          isRevealed.value = true;
          observerInstance?.disconnect();
          observerInstance = null;
        }
      },
      { threshold, rootMargin: '0px 0px -48px 0px' },
    );

    observerInstance.observe(targetElementRef.value);
  });

  onUnmounted(() => {
    observerInstance?.disconnect();
    observerInstance = null;
  });

  return {
    isRevealed,
  };
}
