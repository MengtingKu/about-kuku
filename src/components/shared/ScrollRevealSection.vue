<script setup lang="ts">
import { useTemplateRef } from 'vue';
import { useScrollReveal } from '@/composables/useScrollReveal';

const revealContainerRef = useTemplateRef<HTMLElement>('revealContainer');
const { isRevealed } = useScrollReveal(revealContainerRef);
</script>

<template>
  <div
    ref="revealContainer"
    class="reveal-block"
    :class="{ 'is-revealed': isRevealed }"
  >
    <slot />
  </div>
</template>
