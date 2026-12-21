# Homepage Audit & Evolution Verdict (Phase 2)

*Should PharmaRegen replace its existing landing page (`src/Bloom.tsx`) to match the new Liquid Glass direction?*

**Short verdict: No — do not replace the homepage from scratch.** The existing landing page's hero horizon, TurningLeaf mark, and Hair/Skin category cards are already the strongest visual assets on the website. Evolving selected sections with the refined Liquid Glass material system, fixing the navbar lag and seamless footer transition, and tightening the copy delivers a stronger, more cohesive result than starting over.

---

## 1. Section-by-section audit of the existing homepage (`src/Bloom.tsx`)

| Section | What already works well | Friction / opportunity | Recommendation |
| --- | --- | --- | --- |
| **Hero (`Landing` — `ChampagneHorizon` + `TurningLeaf`)** | Calm, instantly recognisable brand signature; clear focal point; smooth pointer parallax; glass pill CTA. | `The science of renewal.` is poetic but slightly abstract for a first-time visitor arriving from Google. | **Keep the visual stage.** Clarify the subline in `H1–H3` (e.g. *Hair, scalp and skin treatments in a pharmacist-led clinic*). |
| **Welcome (`#introduction`)** | Quiet breathing room after the hero; sets a calm, non-pushy tone. | Slightly generic heading (`Your skin. Your hair. Your individuality.`). | **Keep spacing**, tighten copy to plain pharmacist voice explaining what the clinic actually does. |
| **Concerns (`Hair` & `Skin` cards)** | User explicitly singled these two cards out as the **primary visual benchmark** for all Phase 2 imagery. | Strong already — no need to replace. | **Preserve verbatim.** Optionally add subtle Liquid Glass rim polish on hover in `H2`/`H3`. |
| **Research (`Inside the science` — PRP/PN switcher)** | Calm interactive specimen + pause control + collapsible evidence/risk details. | Visually disconnected from the refined glass surfaces on Treatments; mechanism-vs-outcome note can be clearer. | **Elevate to Liquid Glass surface** in `H2`/`H3` and add direct link to the expanded Science explorer. |
| **Finder (`Explore your options`)** | Concern-led (`Thinning hair`, `Scalp care`, `Skin texture`, `Facial hydration`) with explicit clinical-assessment disclaimer — very ethical UX. | Plain row styling looks flatter than the new Liquid Glass language. | **Upgrade container to `.pr-glass-lit`** in `H2`/`H3` and show direct prices + info-only Exosomes status clearly. |
| **Journey (`From your first conversation` — 5 steps)** | Excellent expectation-setting for nervous first-time patients. | Can sit nicely on a calmer horizontal glass strip to shorten vertical scroll slightly. | **Keep all 5 steps**, tighten desktop rhythm in `H2`/`H3`. |
| **FAQ (`Before your visit`)** | Honest, plain-English answers covering GP advice, consent and single sessions. | Minor seam risk into the footer below. | **Preserve copy**, wrap nicely inside the seamless footer atmosphere. |
| **Closing CTA (`Let's talk about you.`) & Footer** | Low-pressure closing note. | **Major flaw:** abrupt white strip at the top of `.base.barrier` breaks continuity. | **Apply reusable `.pr-footer-seamless`** across all concepts so the animated cellular wave emerges smoothly. |
| **Navbar (`Header.tsx`)** | Clean pill silhouette and clear destination names. | **Measured baseline:** `112ms` compact trigger lag, `36` layout passes & `48` style recalcs during scroll. | **Adopt compositor-only `NavbarV2`** once approved. |

---

## 2. Comparison of Homepage concepts (`Original` vs `H1–H3`)

| Concept | Scope of change | Strengths | Trade-offs |
| --- | --- | --- | --- |
| **Original (`Bloom.tsx`)** | Unchanged fallback | Already strong hero and Hair/Skin cards. | Laggy navbar, visible footer seam, flatter inner sections, slightly abstract hero/welcome lines. |
| **H1 — Minimal Harmonisation** | Preserves existing layout verbatim; updates navbar, seamless footer, copy clarity and typography tokens. | Lowest risk; retains 100% of current homepage familiarity; immediate speed & seam fix. | Inner sections stay visually flatter than Treatments `T1`/`T6` and Pricing `P1`. |
| **H2 — Liquid Glass Evolution** *(Recommended)* | Keeps hero horizon, TurningLeaf and Hair/Skin cards; evolves Research, Finder, Journey and FAQ onto restrained Liquid Glass surfaces over a continuous atmospheric wash. | Best continuity across Home → Treatments → Science → Pricing → About without losing brand identity. | Slightly richer glass CSS (still strictly within `<= 3` frosted blur budget). |
| **H3 — Signature Hybrid** | Same foundation as `H2`, plus a quiet curated strip of selected treatment imagery from the 70-asset library and a compact founder introduction strip linking to Zain Ghaffar's About page. | Strongest trust & brand storytelling straight from the homepage; unites all Phase 2 upgrades. | Slightly longer page height than `H1`/`H2`; depends on Zain approving the founder draft before launch. |

**Recommendation:** Adopt **H2 — Liquid Glass Evolution** right away (or **H3 — Signature Hybrid** once Zain confirms his founder bio and portrait). Neither requires throwing away the existing homepage.
