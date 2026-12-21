# PharmaRegen — UK Market, Audience & Competitor Research (Phase 2)

*Prepared in British English for the Phase 2 UX and brand refinement. Builds on the earlier 37-clinic desk study in [`docs/competitors.md`](../competitors.md) and UK regulatory guidance from the GPhC, ASA and CAP.*

---

## 1. Evidence-backed findings vs unvalidated hypotheses

We have not yet run interviews or usability sessions with real PharmaRegen patients. The table below separates patterns backed by published research, competitor websites or regulation from assumptions that still need checking with real visitors.

| Area | Status | Detail |
| --- | --- | --- |
| UK aesthetics pricing opacity & "consultation-only" walls | Evidence-backed | Multiple UK hair/skin clinics omit or bury prices behind enquiry forms (seen in `docs/competitors.md` and live competitor sites). Transparent per-session pricing reduces early drop-off. |
| GPhC & ASA/CAP compliance rules | Evidence-backed | Remote prescribing of prescription-only aesthetic medicines is banned by the GPhC; face-to-face clinical assessment is required. ASA/CAP prohibit urgency tactics, flash sales, exploiting insecurities, targeting under-18s, and unsubstantiated efficacy claims. |
| Concern-first navigation for non-experts | Evidence-backed | NHS Digital Service Manual and NN/g guidance both show visitors rarely start with clinical product names (e.g. "polynucleotides"). Grouping by plain-English concern ("thinning hair", "dry scalp", "skin texture") improves task completion. |
| Mobile-first arrival & fast scanning | Evidence-backed | Health/aesthetics searches on Google and Instagram predominantly arrive on phones. Long vertical scrolls with oversized whitespace hide pricing and next steps. |
| Exact PharmaRegen audience mix (age, income, local radius) | Unvalidated hypothesis | Needs confirmation from clinic bookings, Google Search Console and patient interviews once live. |
| Appetite for a 2-treatment quick-compare drawer | Unvalidated hypothesis | Logical for PRP vs polynucleotides and Standard vs Platinum HydraFacial, but requires real session analytics after launch. |
| Comfort with booking before reading a full evidence page | Unvalidated hypothesis | First-time patients likely read guides first; returning visitors likely jump straight to pricing/booking. |

---

## 2. Candidate audience segments & jobs to be done

Treat these nine segments as working hypotheses to validate once live traffic begins:

1. **Adults noticing thinning hair or shedding (unsure where to start)** — *Job:* work out whether a clinic treatment is even appropriate before seeing a GP or booking a consultation.
2. **Scalp-care seekers (buildup, dryness, irritation)** — *Job:* tell the difference between a scalp facial (Keravive) and treatments aimed at thinning hair.
3. **Skin texture, scarring or hydration patients** — *Job:* understand the difference between microneedling and HydraFacial options, including downtime and price.
4. **People exploring non-surgical options cautiously** — *Job:* check realistic outcomes, side effects and alternatives without being pushed into a course.
5. **Visitors sceptical of conventional aesthetics clinics** — *Job:* see evidence of calm, honest communication, clear pricing and clinical governance rather than sales hype.
6. **Patients who value medically qualified practitioners** — *Job:* verify who will treat them, what registration they hold and what happens if something goes wrong.
7. **First-time aesthetics patients** — *Job:* picture what actually happens in the appointment room, how long it takes and whether booking means committing on the day.
8. **Price and evidence comparators** — *Job:* compare single-session prices, course totals and clinical study limitations side by side on one screen.
9. **Discreet, reassurance-focused patients** — *Job:* read at their own pace on mobile without pop-ups, countdowns or aggressive chat prompts.

---

## 3. UK & international competitor landscape (12+ benchmarked)

Combining the earlier 37-clinic desk study with Phase 2 direct review across UK regenerative/pharmacist/doctor-led clinics and international leaders:

### UK hair, scalp & skin clinics
- **The Hair Office / Hair Repair Clinic / Hair GP** — Clear concern framing around hair loss, though several lean heavily on transformation claims or dense consultation funnels rather than restrained clinical explanation.
- **NEU Clinic / Kindred Clinic** — Clean, contemporary editorial polish that feels warmer than hospital sites, though transparent evidence limitations are thinner than patients want.
- **PRP London / Rejuvence Clinic** — Strong procedure-specific SEO pages explaining PRP steps, yet pricing and practitioner accountability can take too many clicks to verify.
- **Dr Michael O'Gorman / Dr David Jack / Dr Sophie Shotter (Illuminate) / Regents Park Aesthetics** — Strong doctor-led credibility: clear practitioner credentials, calm editorial tone, recognisable personal founder voice. Weakness: some sites lean on high-fashion luxury cues that can feel intimidating or distant for first-time patients.
- **North East regional benchmarks (Dr Fiona Steedman, Paragon Aesthetics, Dr Trish Clinic, Dr Matla — Newcastle)** — Local accessibility and familiar practitioner faces matter hugely for repeat trust. Opportunity for PharmaRegen: modern visual polish paired with clearer, lighter, pharmacist-led scientific storytelling and upfront pricing.

### International clinical & luxury regenerative references
- **Lanserhof (Germany/Austria)** — Masterclass in calm pacing, spatial restraint and medical seriousness without feeling sterile.
- **Ambassade Biologique Recherche (Zürich/Paris) & Melanie Grant** — Disciplined skin-led visual calm and quiet authority; avoid over-decorated gold cosmetic tropes.
- **Dr Barbara Sturm** — Strong personal founder recognition and ingredient clarity, though PharmaRegen should avoid retail e-commerce merchandising cues.

### Common industry mistakes PharmaRegen should avoid
- Opaque pricing or "DM for price" friction.
- Dark-and-gold "VIP spa" aesthetics that undermine clinical credibility.
- Generic AI slogans ("Where science meets beauty", "Elevate your confidence").
- Uppercase dashed eyebrow labels above every heading (`— TREATMENTS`).
- Burying side effects, limitations or the fact that a single session is available without a course.
- Presenting mechanisms (like cell signalling diagrams) as proof that everyone will see dramatic results.

---

## 4. Trust barriers, regulatory rules & ethical UX adaptation

From `coreyhaines31/marketingskills` adapted strictly for UK regulated healthcare (no SaaS urgency, no scarcity banners, no fear framing):

- **Trust barrier 1 — "Who is actually treating me?"** → Dedicated founder-led About page (Zain Ghaffar) with clear space for a real portrait and verified GPhC status once confirmed.
- **Trust barrier 2 — "Will they push me into an expensive course?"** → State plainly on Pricing and Treatments that single sessions are always available and booking a consultation does not commit you to treatment.
- **Trust barrier 3 — "Does this actually work or is it marketing?"** → Our Science explicitly separates *proposed biological mechanism* from *what clinical studies show*, including limitations and primary references.
- **Trust barrier 4 — "What about unconfirmed treatments?"** → Keep Exosomes clearly marked *Product and area unconfirmed — information only* and non-bookable until clinically finalised.
- **Regulatory checklist (GPhC / ASA / CAP):**
  - Face-to-face clinical assessment before any prescription-only aesthetic medicine.
  - No countdowns, flash sales, fake "most popular" labels or invented discounts.
  - No targeting under-18s or exploiting body-image anxieties.
  - No before/after manipulation or guaranteed outcome wording.

---

## 5. Recommended site-wide information architecture

```
Homepage (/)
 ├─ Hair & scalp (/hair) ─┐
 ├─ Skin & face (/skin) ──┴─► Treatments (/treatments)
 │                              ├─► Individual treatment guide (/treatments/:id)
 │                              │     ├─► Our science (/science?t=:id)
 │                              │     ├─► Pricing (/pricing)
 │                              │     └─► Book consultation (/booking)
 ├─ Our science (/science) ─────┼─► Treatment guide (/treatments/:id)
 ├─ Pricing (/pricing) ─────────┼─► Booking (/booking)
 └─ About (/about) ─────────────┴─► Booking (/booking)
```

Every major page connects naturally to its neighbours so a patient researching PRP, checking Zain's background or comparing HydraFacial prices never hits a dead end or has to bounce back to the homepage.
