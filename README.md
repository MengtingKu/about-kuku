# Kuku — 個人履歷與作品集網站（2026）

採用 **Impeccable Design System** 規範打造之現代化個人品牌與履歷網站，完整呈現「我是誰、能提供什麼價值、下一步如何聯絡」，並將 2023–2026 共 5 屆 iThome 鐵人賽獨立整理為可篩選專頁。

## 技術棧與環境需求

- **Node.js**：>= 20（建議 22+ / 24+）
- **核心框架**：Vue 3.5+（Composition API + `<script setup>`）、Vue Router 4.5+
- **建置工具**：Vite 6+
- **語言**：TypeScript（嚴格模式，零 `any`）
- **樣式系統**：Tailwind CSS 4.1+（OKLCH 色彩系統 + 深淺色主題切換）
- **測試工具**：Vitest + Vue Test Utils（單元與元件測試）、Playwright（E2E 測試）

## 專案結構

```text
src/
  shared-contract/   # TypeScript 嚴格資料契約（DTO / Union Types）
  data/              # 結構化履歷、專案與 5 屆鐵人賽資料
  utils/             # 純函式工具與單元測試（篩選、主題偏好）
  composables/       # 可複用邏輯與單元測試（主題切換、剪貼簿、捲動顯現、SEO Meta）
  components/
    layout/          # 語意化頁首、深淺色切換鈕、頁尾
    home/            # 首頁動畫 Hero、業績節奏互動圖表、價值主張、經歷、精選作品、聯絡 CTA
    shared/          # 捲動顯現容器（支援 prefers-reduced-motion）
  views/             # 首頁、IT 鐵人賽獨立專頁 (/ironman)、專案實績專頁 (/projects)
  router/            # Vue Router 設定（支援 GitHub Pages Hash Routing）
  styles/            # Tailwind v4 與 OKLCH 主題設計 Token
DESIGN.md            # Impeccable 設計規範與色彩/字體/動效基準
```

## 啟動與開發指令

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 型別檢查
npm run typecheck

# 執行單元與元件測試
npm run test:unit

# 建置正式版（輸出至 /dist）
npm run build

# 預覽正式建置
npm run preview

# 執行 E2E 測試
npm run test:e2e

# 部署至 GitHub Pages（自動執行 build → 檢查 /dist 存在 → gh-pages 部署）
npm run deploy
```

## 線上部署（GitHub Pages）

- Repository：`https://github.com/MengtingKu/about-kuku`
- Live URL：`https://mengtingku.github.io/about-kuku/`
- 首次執行 `npm run deploy` 後，至 GitHub Repo → **Settings → Pages → Build and deployment** 選擇 Branch：`gh-pages` / `/ (root)` 並儲存即可生效。

