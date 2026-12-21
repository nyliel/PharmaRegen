# PharmaRegen — Animation Inventory & Production Baseline (Phase 4)

*Measured against compiled `NODE_ENV=production` build on Chromium `160.0.8195.19` (`win32`, Node `v24.14.0`, 3 trials per scenario, raw data in [`baseline-metrics.json`](./baseline-metrics.json)).*

---

## 1. Headline baseline findings (why the site felt laggy)

| Scenario | FPS | Median | p95 | p99 | Dropped (>18.5 ms) | Recalc Style | Layout |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Desktop Homepage Entrance (`/?replay`)** | **29.16** | 33.3 ms | 66.7 ms | 83.3 ms | **64.15%** | 55 (`25.17 ms`) | 26 (`5.42 ms`) |
| **Mobile 4× CPU Entrance (`/?replay`)** | **44.59** | 16.7 ms | 49.9 ms | 83.3 ms | **21.05%** | 85 (**`362.34 ms`**) | 45 (**`73.49 ms`**) |
| **Desktop Homepage Scroll** | **36.15** | 16.7 ms | 50.1 ms | 66.7 ms | **35.42%** | 52 (`19.82 ms`) | 20 (`4.71 ms`) |
| **Desktop Treatments Scroll (`T3`)** | **59.30** | 16.7 ms | 16.8 ms | 33.2 ms | **1.19%** | 74 (`14.17 ms`) | 4 (`0.78 ms`) |

- **Bundle baseline:** `index.js` = `316.71 KB`, `index-*.css` = `81.00 KB`, **44 `.woff2` font files (`1,019.48 KB`)**.
- **Core Web Vitals (local lab, not field data):**
  - Desktop `/`: `LCP 0 ms` (entrance), `CLS 0`, `TBT 0 ms`
  - Desktop `/science`: `LCP 120 ms`, `CLS 0.0157`
  - Desktop `/about`: `LCP 180 ms`, `CLS 0`
  - Desktop `/booking`: `LCP 536 ms`, `CLS 0.0111`
  - Mobile 4× CPU `/`: `LCP 344 ms`, `CLS 0`, **`TBT 194 ms`**
  - Mobile 4× CPU `/treatments`: `LCP 716 ms`, `CLS 0`, **`TBT 111 ms`**

---

## 2. Complete animation inventory (ranked by rendering cost)

| Rank | Effect / Component | File | Trigger & Duration | Problem / Root Cause | Action |
| --- | --- | --- | --- | --- | --- |
| **1 (Critical)** | **Landing gradient (`pr-rise`)** | `src/horizon.css`, `src/brand/locked-identity.css` | Entrance `1420ms` | Animates `@property --spread` inside a full-viewport 10-stop `radial-gradient()` — forces full-screen repaint & rasterisation every frame! Also `entrance.js` aborts without persisting completion on early scroll. | Paint gradient ONCE statically; animate GPU `transform: scale3d(...)` + `opacity` from `50% 106%`. Fix `entrance.js` persistence. |
| **2 (Critical)** | **Logo assembly & glint (`TurningLeaf`)** | `src/horizon.css`, `src/TurningLeaf.tsx`, `src/site/navbar.css` | Entrance `480–1050ms` + `24s` glint | Per-path SVG `filter: drop-shadow(...)` during animated `<path>` transforms forces software filter re-rasterisation; `.pr-leaf svg` shadow jitters under navbar `scale(0.958)`. | Remove per-path animated `drop-shadow`, keep crisp vector geometry (`geometricPrecision`), pause `.glint` offscreen/hidden, anchor navbar with `view-transition-name: pr-navbar`. |
| **3 (High)** | **SVG `Suspension` (`float-cell` 3D drift)** | `src/bloom.css`, `src/BloomArt.tsx` | Continuous (`20–30s`) | 3D `rotateX`/`rotateY` transforms on 5 multi-layered SVG `<g>` groups trigger expensive software rasterisation. | Replace with smooth 2D GPU-friendly `translate3d` + `rotate`. Preserve all 5 cells, 30 satellites & Pause/Play control. |
| **4 (High)** | **Homepage scroll `animation-timeline: view()`** | `src/bloom.css` | Continuous on scroll | `unfold`, `drift`, `depth` conflict with smooth scroll and drive main-thread style/layout churn (`36.15 FPS`, `35.42%` dropped frames on desktop!). | Replace with calm compositor-safe transitions / static layout stability; keep pointer parallax batched via `rAF`. |
| **5 (Medium)** | **Seamless Wave Footer (`wave`)** | `src/barrier.css` | Continuous (`65s`) | Runs indefinitely even when scrolled offscreen or in a background tab. | Pause automatically via `data-in-view="false"` & `html[data-tab-hidden='true']`. |
| **6 (Medium)** | **Hero pointer parallax** | `src/Bloom.tsx` | `pointermove` | Writes `--shift` CSS custom property directly inside every raw pointer event. | Batch writes through `requestAnimationFrame`. |
| **7 (Medium)** | **Unused 7 variable font families** | `src/main.tsx` → `src/brand/fonts.css` | Initial load | Ships 35+ unused `@font-face` declarations across every production route. | Move import into `src/brand/Studio.tsx` so only Brand Studio loads preview fonts. |
| **8 (Low)** | **Navbar shrink & highlight** | `src/site/Navbar.tsx`, `src/site/navbar.css` | Scroll / Hover (`200ms`) | Already compositor-only (`transform: scale`); unify with shared motion tokens & `view-transition-name`. | Tokenise durations & easing; preserve exact `[646, 50]` box. |
| **9 (Low)** | **Treatments `T3` cards & compare dock** | `src/site/treatments-page.css` | Hover / Filter / Click | Immediate filter switching already fast (`12.2 ms`); align tokens & subtle dock entrance. | Apply `--pr-dur-ui` / `--pr-ease-standard`. |
| **10 (Low)** | **Science `S3` diagram zoom & tabs** | `src/site/science-page.css`, `src/science/science.css` | Click (`26.2 ms`) | Align zoom & tab transitions to shared tokens. | Apply `--pr-dur-ui` / `--pr-ease-standard`. |
| **11 (Low)** | **About `Z7` Stroke Reveal signature** | `src/site/about-page.css` | Load (`680ms`) | Unify timing with `--pr-dur-signature` & reduced-motion suppression. | Tokenise duration & easing. |
| **12 (Low)** | **Pricing `P4`, Detail, Booking** | `src/site/pricing-page.css`, `src/styles.css`, `src/clinic/clinic.css` | Hover / Focus / Click | Unify micro-interaction tokens across entire site. | Tokenise consistently. |
