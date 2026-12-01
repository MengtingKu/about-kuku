import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router';
import { updateDocumentMetaEffect } from '@/composables/useDocumentMeta';

export const ROUTE_NAMES = {
  HOME: 'home',
  IRONMAN: 'ironman',
  PROJECTS: 'projects',
} as const;

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: ROUTE_NAMES.HOME,
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: 'Kuku｜資深前端工程師・2025 Vue.js 鐵人賽冠軍',
      description:
        'Kuku 個人網站：資深前端工程師（Vue 3 / TypeScript / Tailwind 4+）、2026 VueConf 講師、2025 iThome Vue.js 組冠軍、PMP。提供 0 到 1 交付、-30% 風險控管與 200% AI 加速研發。',
    },
  },
  {
    path: '/ironman',
    name: ROUTE_NAMES.IRONMAN,
    component: () => import('@/views/IronmanArchiveView.vue'),
    meta: {
      title: 'iThome 鐵人賽 4 屆 5 主題全紀錄｜Kuku',
      description:
        '完整收錄 Kuku 2023–2026 連續 4 屆共 5 個 iThome 鐵人賽主題（2024 雙軌挑戰）：包含 2025 Vue.js 組冠軍、2024 後端佛心分享獎、30 天 JS 提升計畫與 2026 Vue × AI Coding 工程實踐。',
    },
  },
  {
    path: '/projects',
    name: ROUTE_NAMES.PROJECTS,
    component: () => import('@/views/ProjectsArchiveView.vue'),
    meta: {
      title: '專案實績與技術作品｜Kuku',
      description:
        '探索 Kuku 於 Vue Pain Validation Lab、B2B 遊戲平台多層級前後台、獨創業績節奏圖數據儀表板，以及 React、Nuxt 3 實戰作品集。',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: ROUTE_NAMES.HOME },
  },
];

export function createAppRouter() {
  const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition !== null) {
        return savedPosition;
      }
      if (to.hash.length > 0) {
        return { el: to.hash, behavior: 'smooth', top: 88 };
      }
      return { top: 0 };
    },
  });

  router.afterEach((to) => {
    const pageTitle =
      typeof to.meta.title === 'string'
        ? to.meta.title
        : 'Kuku｜資深前端工程師';
    const pageDescription =
      typeof to.meta.description === 'string'
        ? to.meta.description
        : '資深前端工程師 Kuku 個人網站與作品集。';
    updateDocumentMetaEffect({ title: pageTitle, description: pageDescription });
  });

  return router;
}

export const router = createAppRouter();
