<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import kukuAvatarImg from '@/assets/images/kuku-avatar-q.jpg';
import ThemeToggleButton from '@/components/layout/ThemeToggleButton.vue';
import { CONTACT_PROFILE, IRONMAN_SERIES_LIST } from '@/data/resumeData';
import { ROUTE_NAMES } from '@/router';

interface NavLinkItem {
  readonly label: string;
  readonly routeName: (typeof ROUTE_NAMES)[keyof typeof ROUTE_NAMES];
  readonly badgeCount?: number;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { label: '首頁', routeName: ROUTE_NAMES.HOME },
  { label: '專案實績', routeName: ROUTE_NAMES.PROJECTS },
  {
    label: 'IT 鐵人賽',
    routeName: ROUTE_NAMES.IRONMAN,
    badgeCount: IRONMAN_SERIES_LIST.length,
  },
];

const route = useRoute();
const isMobileMenuOpen = ref<boolean>(false);

const closeMobileMenu = (): void => {
  isMobileMenuOpen.value = false;
};

const toggleMobileMenu = (): void => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const handleKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu();
  }
};

watch(
  () => route.fullPath,
  () => {
    closeMobileMenu();
  },
);

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-xs transition-colors duration-200"
  >
    <div class="editorial-container flex h-17 items-center justify-between gap-4">
      <RouterLink
        :to="{ name: ROUTE_NAMES.HOME }"
        class="group inline-flex min-h-11 items-center gap-2.5 text-ink no-underline"
        aria-label="回到 Kuku 個人網站首頁"
      >
        <img
          :src="kukuAvatarImg"
          alt="Kuku Q 版頭像"
          width="36"
          height="36"
          class="h-9 w-9 rounded-full border border-hairline bg-white object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span class="flex flex-col leading-tight">
          <span class="text-sm font-bold tracking-tight text-ink">
            {{ CONTACT_PROFILE.nickname }}
          </span>
          <span class="font-mono text-[11px] tracking-wide text-ink-muted">
            Senior Frontend · VueConf Speaker
          </span>
        </span>
      </RouterLink>

      <nav class="hidden items-center gap-1 md:flex" aria-label="主要導覽列">
        <RouterLink
          v-for="link in NAV_LINKS"
          :key="link.routeName"
          :to="{ name: link.routeName }"
          class="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors duration-200"
          :class="
            route.name === link.routeName
              ? 'bg-subtle text-ink font-semibold'
              : 'text-ink-secondary hover:bg-subtle/70 hover:text-ink'
          "
          :aria-current="route.name === link.routeName ? 'page' : undefined"
        >
          <span>{{ link.label }}</span>
          <span
            v-if="link.badgeCount !== undefined"
            class="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-soft px-1.5 font-mono text-[11px] font-semibold text-accent"
          >
            {{ link.badgeCount }}
          </span>
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2.5">
        <ThemeToggleButton />

        <RouterLink
          :to="{ name: ROUTE_NAMES.HOME, hash: '#contact' }"
          class="clay-btn-accent hidden min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold text-on-accent sm:inline-flex"
        >
          聯絡我
        </RouterLink>

        <button
          type="button"
          class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-hairline bg-elevated text-ink transition-colors hover:bg-subtle md:hidden cursor-pointer"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-navigation-drawer"
          :aria-label="isMobileMenuOpen ? '關閉導覽選單' : '開啟導覽選單'"
          @click="toggleMobileMenu"
        >
          <X v-if="isMobileMenuOpen" class="h-5 w-5" aria-hidden="true" />
          <Menu v-else class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div
      v-if="isMobileMenuOpen"
      id="mobile-navigation-drawer"
      class="border-t border-hairline bg-canvas px-5 py-4 md:hidden"
    >
      <nav class="flex flex-col gap-1.5" aria-label="行動版導覽列">
        <RouterLink
          v-for="link in NAV_LINKS"
          :key="link.routeName"
          :to="{ name: link.routeName }"
          class="flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors"
          :class="
            route.name === link.routeName
              ? 'bg-subtle text-ink font-semibold'
              : 'text-ink-secondary hover:bg-subtle/70 hover:text-ink'
          "
          :aria-current="route.name === link.routeName ? 'page' : undefined"
        >
          <span>{{ link.label }}</span>
          <span
            v-if="link.badgeCount !== undefined"
            class="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-accent"
          >
            {{ link.badgeCount }} 主題
          </span>
        </RouterLink>

        <RouterLink
          :to="{ name: ROUTE_NAMES.HOME, hash: '#contact' }"
          class="clay-btn-accent mt-2 flex min-h-12 items-center justify-center rounded-xl px-4 text-base font-semibold text-on-accent"
        >
          立即預約面談
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
