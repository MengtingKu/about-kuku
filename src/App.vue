<script setup lang="ts">
import { onMounted } from 'vue';
import { RouterView } from 'vue-router';
import BackToTopButton from '@/components/layout/BackToTopButton.vue';
import SiteFooter from '@/components/layout/SiteFooter.vue';
import SiteHeader from '@/components/layout/SiteHeader.vue';
import { useThemeMode } from '@/composables/useThemeMode';

const { initializeThemeEffect } = useThemeMode();

onMounted(() => {
  initializeThemeEffect();
});
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-canvas text-ink">
    <a href="#main-content" class="skip-link">
      跳至主要內容
    </a>

    <SiteHeader />

    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>

    <SiteFooter />
    <BackToTopButton />
  </div>
</template>
