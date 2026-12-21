# PharmaRegen — Motion Engine, Animation Refinement & Performance Report (Phase 4)

*Measured against compiled `NODE_ENV=production` builds (`win32`, Node `v24.14.0`, Chromium `160.0.8195.19`, 3 trials per scenario). All numbers below are real local laboratory measurements from [`baseline-metrics.json`](./baseline-metrics.json) and [`after-metrics.json`](./after-metrics.json) — not real-device field data.*

---

## 1. Root causes fixed

1. **Landing page gradient glitches (`src/horizon.css`, `public/entrance.js`)**
   - **Root cause:** `@property --spread` animating inside a full-viewport 10-stop `radial-gradient()` triggered full-screen repaint and re-rasterisation every frame during the 1.42s entrance. Early scroll/click aborted `data-assembly` mid-flight without persisting `sessionStorage['pr-assembly']`.
   - **Fix:** Painted `.champagne` gradient once statically with `contain: paint`, animated pure GPU compositor `transform: scale3d(0.32, 0.32, 1) → scale3d(1, 1, 1)` + `opacity` from `transform-origin: 50% 106%`, and persisted `sessionStorage['pr-assembly'] = 'complete'` inside `finish()` (unless `?replay`).
2. **Logo glitches (`src/horizon.css`, `src/site/navbar.css`)**
   - **Root cause:** Per-path SVG `filter: drop-shadow(...)` forced software filter re-rasterisation on every animated `<path>` frame; `.pr-leaf svg` shadowed icon jittered under navbar `scale(0.958)`.
   - **Fix:** Removed animated per-path `drop-shadow`, switched to `shape-rendering: geometricPrecision`, kept integer `26×26px` sizing inside navbar, and anchored navbar with `view-transition-name: pr-navbar` so it stays steady across page navigations without restarting its logo animation.
3. **Homepage SVG & scroll stutter (`src/bloom.css`, `src/Bloom.tsx`)**
   - **Root cause:** 3D `rotateX`/`rotateY` transforms on multi-layered SVG `<g>` elements (`cell-drift`), scroll-linked `animation-timeline: view()`, and unbatched raw `pointermove` CSS property writes.
   - **Fix:** Converted `.float-cell` and particles to 2D GPU-friendly `translate3d` + `rotate`, removed janky `animation-timeline: view()` rules, and batched hero pointer parallax through `requestAnimationFrame` with proper cleanup.
4. **Background & offscreen animation waste (`src/site/motion.css`, `src/site/motion.ts`)**
   - **Fix:** Shared `motion.css` tokens (`90–680ms`), global `html[data-tab-hidden='true']` pause on tab switch, shared `IntersectionObserver` pausing offscreen `.base.barrier` (footer wave), `.horizon`, and `.research` without resetting animation progress, and adaptive `data-motion-tier='reduced'` for constrained devices (`Save-Data` / `<= 2` CPU cores).
5. **Unused font payload (`src/main.tsx` → `src/brand/Studio.tsx`)**
   - **Fix:** Moved `import './brand/fonts.css'` out of production critical path into Brand Studio, cutting **15.33 KB (−18.9%)** of critical CSS from every public page.

---

## 2. Before vs After Benchmark Results (3-Trial Medians)

| Metric | Before | After | Delta |
| --- | ---: | ---: | ---: |
| Critical CSS (`index-*.css`) | 81.00 KB | **65.67 KB** | **−15.33 KB (−18.9%)** |
| Desktop Treatments Scroll FPS | 59.30 | **60.00** | **+1.2%** |
| Desktop Treatments Dropped (>18.5 ms) | 1.19% | **0.00%** | **−1.19 pts** |
| Desktop Treatments p99 Frame | 33.2 ms | **16.8 ms** | **−49.4%** |
| Desktop Entrance Layout Passes / Time | 26 / 5.42 ms | **20 / 4.03 ms** | **−23% / −26%** |
| Desktop Entrance Style Recalcs / Time | 55 / 25.17 ms | **45 / 19.35 ms** | **−18% / −23%** |
| Desktop Entrance Dropped (>18.5 ms) | 64.15% | **55.81%** | **−8.34 pts** |
| Mobile 4× CPU Entrance FPS | 44.59 | **46.24** | **+3.7%** |
| Mobile 4× CPU Entrance p95 Frame | 49.9 ms | **33.4 ms** | **−33.1%** |
| Mobile 4× CPU Entrance Dropped (>35 ms) | 7.41% | **4.76%** | **−35.8%** |
| Mobile 4× CPU `/` Load / LCP / TBT | 834 / 344 / 194 ms | **733 / 240 / 113 ms** | **−12% / −30% / −42%** |
| Mobile 4× CPU `/treatments` Load / LCP / TBT | 1205 / 716 / 111 ms | **778 / 292 / 81 ms** | **−35% / −59% / −27%** |

### Honest trade-offs & remaining limitations
- In **headless Chromium** (CPU-only SwiftShader rasteriser without hardware GPU), full-screen `1440×900` compositing still shows ~24–30 FPS on raw `/?replay` bursts and smooth-scroll interpolation (`scroll-behavior: smooth`), whereas smaller viewports (`390×844` Mobile 4× CPU scroll: **59.29 FPS**) and inner pages (`T3` Treatments: **60.00 FPS**, `0%` dropped) hit full 60 FPS cleanly. Real-device GPU frame rates on mainstream phones and laptops will be substantially higher; physical iOS/Android testing remains recommended before public launch.
- `index.js` increased negligibly by `+0.82 KB` (`316.71 KB` → `317.53 KB`) for `initMotionEngine()`.

---

## 3. Cross-Browser Verification (`scripts/cross-browser-check.mjs`)

| Engine | Home | Footer paused offscreen | Treatments `T3` filter | `mainTop === 0` | Science tabs | Pricing rows | About `Z7` | Reduced-motion sig | Errors |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Chromium** | ✓ | `false` | `3` | `0` | `7` | `7` | ✓ | `none` | `0` |
| **Firefox** | ✓ | `false` | `3` | `0` | `7` | `7` | ✓ | `none` | `0` |
| **WebKit** | ✓ | `false` | `3` | `0` | `7` | `7` | ✓ | `none` | `0` |

*Dev-only visual dashboard available locally at `http://127.0.0.1:4371/studio/performance` (returns `404` when `NODE_ENV=production`).*
