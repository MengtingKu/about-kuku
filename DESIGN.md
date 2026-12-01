# DESIGN.md — Impeccable Design System Specification (Kuku)

## 1. Aesthetic Direction & Anti-Slop Principles
- **Persona & Tone**: Editorial Engineering Precision meets Warm Human Authority. Reflects a Senior Frontend Engineer who transitioned from 10 years of AUO yield/PMP engineering into a 2025 iThome Vue.js Champion & 2026 VueConf Speaker.
- **Explicit Anti-Patterns (Strictly Forbidden)**:
  - No purple-to-blue or neon gradients.
  - No glassmorphism blur cards stacked over busy backgrounds.
  - No cards nested inside cards.
  - No generic rounded icon tiles above every section heading.
  - No low-contrast gray text over tinted backgrounds.
  - No generic Inter/Roboto default typography.

## 2. OKLCH Color System (Light & Dark Mode)
All colors are defined in perceptually uniform OKLCH via CSS custom properties and exposed in Tailwind CSS v4 `@theme`.

### Light Mode (Warm Editorial Alabaster)
- `--surface-canvas`: `oklch(0.985 0.006 82)` — warm archival paper
- `--surface-elevated`: `oklch(0.996 0.003 82)` — crisp elevated sheet
- `--surface-subtle`: `oklch(0.955 0.010 80)` — subtle tonal band
- `--ink-primary`: `oklch(0.19 0.014 255)` — deep charcoal ink (contrast > 13:1)
- `--ink-secondary`: `oklch(0.38 0.015 255)` — readable editorial slate (contrast > 7:1)
- `--ink-muted`: `oklch(0.49 0.014 255)` — metadata & captions (contrast > 4.8:1)
- `--accent-primary`: `oklch(0.55 0.165 40)` — burnt terracotta / amber-vermilion (primary CTA & emphasis)
- `--accent-primary-hover`: `oklch(0.47 0.165 40)` — darker terracotta for interactive states
- `--accent-secondary`: `oklch(0.46 0.105 162)` — refined mineral jade (subtle nod to Vue mastery, AA compliant)
- `--border-hairline`: `oklch(0.88 0.012 80)` — structural hairline rule

### Dark Mode (Obsidian Studio Slate)
- `--surface-canvas`: `oklch(0.145 0.012 258)` — deep neutral obsidian
- `--surface-elevated`: `oklch(0.195 0.014 258)` — lifted studio surface
- `--surface-subtle`: `oklch(0.225 0.015 258)` — subtle band
- `--ink-primary`: `oklch(0.945 0.007 82)` — warm chalk white (contrast > 13:1)
- `--ink-secondary`: `oklch(0.79 0.010 82)` — balanced body slate (contrast > 8:1)
- `--ink-muted`: `oklch(0.68 0.010 255)` — metadata (contrast > 5.2:1)
- `--accent-primary`: `oklch(0.71 0.155 44)` — luminous warm terracotta
- `--accent-primary-hover`: `oklch(0.77 0.145 46)` — brighter hover accent
- `--accent-secondary`: `oklch(0.72 0.115 162)` — luminous mineral jade
- `--border-hairline`: `oklch(0.29 0.014 258)` — crisp dark divider

## 3. Typography & Fluid Scale
- **Display Serif (English / Numerals)**: `'Newsreader'`, Georgia, serif
- **Primary Sans (Traditional Chinese & UI)**: `'Noto Sans TC'`, `'PingFang TC'`, `'Microsoft JhengHei'`, sans-serif
- **Monospace (Metrics / Years / Code Tags)**: `'JetBrains Mono'`, ui-monospace, monospace
- **Fluid Scale (`clamp()`)**:
  - Hero Headline: `clamp(2.25rem, 4.5vw, 4.1rem)` (line-height `1.14`, tracking `-0.02em`)
  - Section Title: `clamp(1.65rem, 2.8vw, 2.5rem)` (line-height `1.22`)
  - Body Copy: `clamp(0.98rem, 0.3vw + 0.92rem, 1.0625rem)` (line-height `1.75` for CJK legibility)
  - Numerals: `font-variant-numeric: tabular-nums`

## 4. Spatial Rhythm & Layout
- Max container width: `74rem` (`1184px`) with generous responsive gutters (`1.25rem` mobile -> `2.5rem` desktop).
- Asymmetric editorial grids (e.g., 7/5 Hero split, 4/8 Experience sticky-index layout) separated by crisp `1px` hairlines instead of boxed clutter.
- Container queries (`@container`) on project and Ironman series items so layouts adapt naturally across viewports.

## 5. Motion Choreography
- Signature easing: `cubic-bezier(0.16, 1, 0.3, 1)` (exponential ease-out).
- Only GPU-composited properties (`transform`, `opacity`, `stroke-dashoffset`).
- Homepage Hero features a bespoke interactive **"Yield-to-Code Rhythm" (業績節奏與交付曲率)** SVG kinetic telemetry graphic + staggered typographic entrance.
- Full compliance with `@media (prefers-reduced-motion: reduce)` — all motion collapses immediately to crisp static visibility.

## 6. Accessibility & Performance Targets (Lighthouse >= 90 across all categories)
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<article>`, `<footer>`.
- Skip-to-content link visible on keyboard focus (`:focus-visible`).
- High-contrast 2px focus ring (`--accent-primary`) on all interactive controls.
- Minimum 44x44px touch targets on mobile.
- Zero render-blocking JS; preconnected font loading with `display=swap`.
