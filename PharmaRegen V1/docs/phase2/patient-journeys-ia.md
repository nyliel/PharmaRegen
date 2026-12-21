# PharmaRegen — Patient Journeys & Information Architecture (Phase 2)

Every UX change in Phase 2 ties back to one of eight concrete patient journeys and established UK healthcare/usability standards (Nielsen Norman Group, Laws of UX, NHS Digital Service Manual, GOV.UK Service Manual, WCAG 2.2 AA).

---

## 1. The eight mapped patient journeys

| # | Visitor & goal | Primary entry | Friction in current site | Phase 2 UX improvement | Clear next step |
| --- | --- | --- | --- | --- | --- |
| 1 | **Hair loss, unsure which treatment fits** | Homepage / Google | Names like "polynucleotides" or "exosomes" mean nothing to a new visitor. | Concern-led starting points (*Thinning hair*, *Scalp buildup or dryness*) in Homepage Finder & Treatments `T5`, explicitly noting only a clinical assessment decides suitability. | Read plain-English guide → view science overview → book consultation. |
| 2 | **Already knows the treatment they want** | Google / Nav | Excess scrolling on Treatments & separated Pricing/Science pages. | Direct category filters (`All 7`, `Hair & scalp`, `Skin & face`), instant single-session price visibility, and scannable layouts (`T3`, `T4`, `T6`). | Open treatment guide or click straight through to booking with treatment preselected. |
| 3 | **Comparing prices** | Nav / Pricing | Provisional pricing is clear, but no instant side-by-side comparison of course totals vs single sessions or hair vs skin grouping. | Grouped transparent pricing (`P1–P4`) with exact single/3/6-visit totals, explicit per-session labels, Exosomes info-only caveat, and optional 2-treatment quick-compare drawer on Treatments. | Move directly to treatment guide, science, or preselected booking. |
| 4 | **Researching safety & clinical evidence** | Nav / Treatment detail | Dense single block of scientific text without progressive disclosure; illustration can look like "proof". | `S1–S5` add 3-layer progressive disclosure (*Plain-English overview* → *Closer look at the process* → *Clinical evidence & limitations*), glossary chips, zoom/magnifier, and explicit mechanism-vs-outcome note. | Follow primary citations, then return to treatment guide or pricing. |
| 5 | **Checking practitioner qualifications** | Nav / Footer / About | Generic About copy doesn't show who runs the clinic. | Founder-led About concepts (`A1–A4`) centred on Zain Ghaffar, clearly marking draft status and pending live GPhC verification, with dedicated portrait frame and honest credentials table. | Read consultation expectations → arrange consultation or contact clinic. |
| 6 | **Interested, not ready to book** | Any page | Binary "Book appointment" CTA can feel premature. | Low-pressure secondary links everywhere (*Read the guide*, *See how it works*, *Check prices*, *Ask a question first*) plus explicit "booking a consultation doesn't commit you to treatment" reassurance. | Save/bookmark guide or return when ready. |
| 7 | **Returning visitor ready to book** | Nav / Homepage | Slow, laggy navbar shrink on scroll; booking button needs consistent prominence. | Compositor-only `NavbarV2` (`rAF` + hysteresis) keeps "Book appointment" fast and crisp at all scroll positions without covering headings or filters. | Preselected booking flow (`/booking`). |
| 8 | **Mobile visitor from Google or social** | Deep link on phone | Excessive vertical height on Design I; white footer seam breaks atmosphere on short screens; small tap targets risk mis-taps. | Responsive single-column cards, `44px` minimum tap targets, tighter vertical density (`T3`, `T4`, `T6`), mobile-safe illustration viewer with zoom, and seamless footer blend across every height. | Scroll smoothly without horizontal overflow to guide, price or booking. |

---

## 2. Why we removed the text search bar from the Phase 2 Treatments page

The current catalogue holds **seven treatments** (4 hair & scalp, 3 skin & face). A free-text search box solves a problem for 50–500 items, not 7:
- **Hick's Law & Tesler's Law:** Typing into a search bar adds effort and empty-state risk when a patient doesn't know how to spell *polynucleotides* or *Keravive*.
- **Recognition over recall:** Three crisp area buttons (`All 7`, `Hair & scalp`, `Skin & face`) — plus optional concern filters in `T5` — let visitors spot every option in one tap with zero typing.
- **Paired lightweight comparison:** A 2-treatment quick-compare drawer gives real utility (e.g. PRP vs Polynucleotides, or Standard vs Platinum HydraFacial) without cluttering the page.

---

## 3. UX principles applied deliberately (not mechanically)

- **Progressive disclosure:** Layered science explanations (`S1–S5`) keep plain language readable up front while keeping clinical detail and references one click away.
- **Cognitive fluency & health literacy:** Plain British English ("Thinning hair", "What we know", "Single session") replaces vague marketing phrases ("Calm, informed choices").
- **Gestalt proximity & common region:** Glass surfaces (`lit`, `frosted`, `elevated`) group related pricing, metadata and actions cleanly — never nesting frosted panels inside frosted panels.
- **Doherty threshold & motion restraint:** Optimised `NavbarV2` removes the `112ms` lag and 36-layout-pass scroll thrash; animations respect `prefers-reduced-motion`.
- **Fitts's Law & WCAG 2.2 AA:** Minimum `44px` touch targets, `>= 4.5:1` text contrast across translucent glass surfaces, keyboard-accessible tabs/drawers/menus, and visible focus rings.
