<script setup lang="ts">
import { computed } from "vue";
import b2bPlatformImg from "@/assets/images/project-b2b-platform.jpg";
import piezzaCommerceImg from "@/assets/images/project-piezza-commerce.jpg";
import rhythmChartImg from "@/assets/images/project-rhythm-chart.jpg";
import vuePainLabImg from "@/assets/images/project-vue-pain-lab.jpg";
import type { ProjectVisualKind } from "@/shared-contract/resume.types";

const props = defineProps<{
  readonly kind: ProjectVisualKind;
  readonly impactBadge: string;
  readonly title: string;
}>();

interface ProjectImageAsset {
  readonly src: string;
  readonly alt: string;
}

const IMAGE_ASSET_MAP: Readonly<
  Partial<Record<ProjectVisualKind, ProjectImageAsset>>
> = {
  "vue-pain-lab": {
    src: vuePainLabImg,
    alt: "Vue Pain Validation Lab 效能基準比較、延遲波動與 VDOM 壓力測試實驗室展示",
  },
  "b2b-platform": {
    src: b2bPlatformImg,
    alt: "B2B 遊戲全平台與多層級營運後台 RWD 桌機與手機跨裝置系統視覺預覽",
  },
  "rhythm-chart": {
    src: rhythmChartImg,
    alt: "營運決策後台與獨創業績節奏圖數據視覺化儀表板展示",
  },
  "react-commerce": {
    src: piezzaCommerceImg,
    alt: "PieZza React 元件化披薩電商前後台桌機與手機介面展示",
  },
};

const matchedAsset = computed<ProjectImageAsset | undefined>(
  () => IMAGE_ASSET_MAP[props.kind],
);
</script>

<template>
  <div
    class="relative aspect-16/10 w-full overflow-hidden border-b border-hairline bg-subtle"
  >
    <img
      v-if="matchedAsset"
      :src="matchedAsset.src"
      :alt="matchedAsset.alt"
      width="960"
      height="540"
      loading="lazy"
      class="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    />

    <!-- Fallback minimalist visual for secondary archive items -->
    <svg
      v-else
      viewBox="0 0 360 225"
      class="h-full w-full"
      role="img"
      :aria-label="`${title} 介面示意`"
    >
      <rect width="360" height="225" fill="var(--surface-subtle)" />
      <rect
        x="24"
        y="24"
        width="312"
        height="176"
        rx="12"
        fill="var(--surface-elevated)"
        stroke="var(--border-hairline)"
      />
      <rect
        x="40"
        y="42"
        width="280"
        height="22"
        rx="6"
        fill="var(--surface-subtle)"
      />
      <circle cx="54" cy="53" r="4" fill="var(--accent-primary)" />
      <rect
        x="40"
        y="78"
        width="132"
        height="104"
        rx="8"
        fill="var(--accent-primary-soft)"
      />
      <rect
        x="186"
        y="78"
        width="134"
        height="46"
        rx="8"
        fill="var(--accent-secondary-soft)"
      />
      <rect
        x="186"
        y="136"
        width="134"
        height="46"
        rx="8"
        fill="var(--surface-subtle)"
      />
    </svg>

    <div
      v-if="matchedAsset"
      class="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-black/35 to-transparent"
      aria-hidden="true"
    />

    <span
      class="absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-black/72 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-xs"
    >
      {{ impactBadge }}
    </span>
  </div>
</template>
