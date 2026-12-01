<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';
import { CONTACT_PROFILE } from '@/data/resumeData';
import { ROUTE_NAMES } from '@/router';

const CURRENT_YEAR = 2026;
</script>

<template>
  <footer class="border-t border-hairline bg-canvas py-12">
    <div class="editorial-container flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div class="space-y-2">
        <p class="font-serif text-xl font-medium text-ink">
          {{ CONTACT_PROFILE.nickname }}
          <span class="ml-1.5 font-mono text-xs tracking-wider text-ink-muted">
            / Senior Frontend Engineer
          </span>
        </p>
        <p class="max-w-lg text-sm text-ink-secondary">
          {{ CONTACT_PROFILE.roleHeadline }}
        </p>
        <p class="font-mono text-xs text-ink-muted">
          {{ CONTACT_PROFILE.remotePreference }}
        </p>
      </div>

      <div class="flex flex-col items-start gap-4 md:items-end">
        <nav class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" aria-label="頁尾導覽">
          <RouterLink
            :to="{ name: ROUTE_NAMES.HOME }"
            class="text-ink-secondary transition-colors hover:text-ink"
          >
            首頁
          </RouterLink>
          <RouterLink
            :to="{ name: ROUTE_NAMES.PROJECTS }"
            class="text-ink-secondary transition-colors hover:text-ink"
          >
            專案實績
          </RouterLink>
          <RouterLink
            :to="{ name: ROUTE_NAMES.IRONMAN }"
            class="text-ink-secondary transition-colors hover:text-ink"
          >
            IT 鐵人賽專頁
          </RouterLink>
          <a
            :href="`mailto:${CONTACT_PROFILE.email}`"
            class="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <span>{{ CONTACT_PROFILE.email }}</span>
            <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <p class="font-mono text-xs text-ink-muted">
          © {{ CURRENT_YEAR }} {{ CONTACT_PROFILE.fullNameEn }} · Built with Vue 3, TypeScript &amp; Tailwind CSS v4
        </p>
      </div>
    </div>
  </footer>
</template>
