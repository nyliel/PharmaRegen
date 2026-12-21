# PharmaRegen — Phase 2 UX Evaluation, Accessibility & Performance Report

*Evaluation type: **Expert / Simulated Heuristic Evaluation & Automated Laboratory Audit.** No live patient usability sessions have been conducted yet; all findings below should be validated with real visitors after launch.*

---

## 1. Navbar animation profiling (Before vs After — CDP)

Measured on the same Chromium run scrolling from `y = 0` to `y = 260`:

| Metric | Legacy `Header.tsx` (`/treatments`) | Optimised `NavbarV2` (`/studio/ux`) | Change |
| --- | --- | --- | --- |
| Compact trigger delay | **34 ms** (baseline run: 112 ms) | **13.3 ms** (single frame) | **~61% faster** (88% faster vs 112 ms baseline) |
| Layout passes during scroll | **29** | **21** | **−28%** |
| Total layout duration | **2.73 ms** | **1.47 ms** | **−46%** |
| Style recalcs | **29** | **22** | **−24%** |

**Root cause fixed:** Removed animated `width`/`height`/`top` layout changes and `75 ms` `setTimeout` + `elementsFromPoint()` scroll delay in `Header.tsx`. `NavbarV2` keeps fixed outer dimensions and shrinks strictly via GPU-composited `transform: translate3d(0, -6px, 0) scale(0.958)` with hysteresis (`> 56 px` compact / `< 24 px` expand). Production `Header.tsx` stays untouched as fallback so existing `qa/check.ts` checks remain green.

---

## 2. Automated WCAG 2.2 AA & responsive audit (all 22 concepts)

Tested in headless Chromium at **1440 px** (desktop), plus **820 px** (tablet) and **390 px** (mobile) for the flagship `T6` & seamless footer view:

- **Concepts tested:** `T1–T6`, `S1–S5`, `P1–P4`, `A1–A4`, `H1–H3` + `T6-tablet` + `T6-mobile` (**24 checks total**).
- **Console / page errors:** `0`
- **Broken images:** `0` across all 22 concepts.
- **Horizontal overflow:** `false` on every viewport and concept.
- **Critical / serious `@axe-core/playwright` violations (`wcag2a`, `wcag2aa`, `wcag22aa`):** **`0`** across all 24 checks.

---

## 3. Core Web Vitals — local laboratory measurements

> **Important distinction:** These are **local laboratory measurements** against `127.0.0.1:4371`, not production field data (CrUX / real users).

| Metric | Measured (local lab) | Good threshold |
| --- | --- | --- |
| LCP (Largest Contentful Paint) | **492 ms** | ≤ 2,500 ms |
| CLS (Cumulative Layout Shift) | **0.0111** | ≤ 0.1 |

---

## 4. Seamless footer transition verification

Visual screenshot inspection at Desktop (`1440 px`), Tablet (`820 px`) and Mobile (`390 px`) confirmed:
- The opaque `#fff` top stop from `src/barrier.css` is completely eliminated in `.pr-footer-seamless`.
- The animated cellular wave (`barrier.svg`) emerges gradually through a vertical gradient mask out of the pale aqua-petrol atmosphere with **zero visible horizontal seam, zero white strip and zero clipping**.

---

## 5. Simulated heuristic evaluation (10 patient tasks)

Scored against Nielsen's 10 heuristics + NHS Digital Service Manual health-literacy standards:

| # | Patient task | Outcome | Key UX enabler |
| --- | --- | --- | --- |
| 1 | Find a treatment for a hair-related concern | Pass (1 click) | Plain-English concern groups (`T5`) & Homepage Finder (`H2`/`H3`). |
| 2 | Identify cost of a specific treatment | Pass (0–1 clicks) | Upfront single/3/6 prices across `T1–T6` and `P1–P4`. |
| 3 | Understand what a treatment involves | Pass (1 click) | Inline quick clinical notes (`T1`/`T5`) & harmonised `DetailV2`. |
| 4 | Find evidence and limitations | Pass (1 click) | 3-layer progressive disclosure in `S1–S5` + explicit mechanism-vs-outcome note. |
| 5 | Identify who performs the treatment | Pass (1 click) | Founder-led About concepts (`A1–A4`) introducing Zain Ghaffar. |
| 6 | Verify practitioner credentials | Honest pending state | Clearly marks live GPhC registration & IP annotation as verification pending. |
| 7 | Find out how to book a consultation | Pass (always visible) | Persistent `NavbarV2` "Book appointment" button across all routes. |
| 8 | Navigate back to a previously viewed treatment | Pass | Persistent Complete Website Preview routing with config preserved. |
| 9 | Compare two relevant treatments | Pass (2 clicks) | Lightweight 2-treatment quick-compare dock on `T1–T6`. |
| 10 | Complete tasks on mobile (390 px) | Pass | Zero horizontal overflow, `44 px` minimum touch targets, readable text. |

---

## 6. Recommended final combination

| Layer | Recommended choice | Why |
| --- | --- | --- |
| **Homepage** | **H2 — Liquid Glass Evolution** (or **H3** once Zain approves bio/portrait) | Keeps the iconic hero and Hair/Skin cards while uniting inner sections. |
| **Treatments** | **T6 — Signature Hybrid** (with **T4** as runner-up for fast price comparison) | Strongest continuity across Hair & Skin chapters, direct Science/Pricing links, zero bloat. |
| **Our Science** | **S5 — Signature Science Experience** | Preserves existing anatomical SVGs while separating mechanism diagrams from clinical proof. |
| **Pricing** | **P4 — Signature Hybrid Pricing** | Crystal-clear grouped Hair & Skin ledgers with ethical transparency policy. |
| **About** | **A1 — Personal Founder Introduction** (or **A2** for letter tone) | Warm, honest founder framing ready for Zain's real portrait and verified GPhC status. |
| **Atmosphere** | **Signature Hybrid** | Airy light Petrol/Daybreak balance with no dark-mode wall. |
| **Glass material** | **Refined Lit** | Crisp contrast, specular rim, zero nested blur overhead. |
| **Navbar & Footer** | **Optimised `NavbarV2` + Seamless Wave Footer** | Measurably faster scroll shrink and completely eliminates the white footer seam. |
| **Copy** | **Humanised (Hassan voice)** | Plain British English, zero dashed eyebrows, zero AI clichés. |
