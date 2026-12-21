# Design decision register

## Locked Owner-Approved Specifications (Do Not Alter Without Explicit Permission)

The following identity elements are **owner-approved and locked**. Subsequent homepage, booking, treatment catalogue, or animation work must reuse these centralised tokens and components without modifying them:

- **Champagne Horizon gradient** ([`src/brand/locked-identity.css`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/brand/locked-identity.css) & [`src/ChampagneHorizon.tsx`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/ChampagneHorizon.tsx)):
  - Exact CSS radial gradient: `radial-gradient(ellipse var(--pr-horizon-arc) 96% at 50% 106%, #af9075, #916e52 24%, #89654a 36%, #8a664b 42%, #916e52 47%, #ae8b6d 57%, #d8bea0 69%, #f0dfcd 79%, #fcf8f4 93%, #ffffff)`, with `--pr-horizon-arc: 95%` (and `114svh` in portrait `@media (max-aspect-ratio: 1/1)`).
  - No bottom white fade (`mask-image: none` on `.champagne`), no concentrated dark brown mound, and no WebGL shader replacement.
- **Pure White Turning Leaf & Translucent White Glass Watermark** ([`src/TurningLeaf.tsx`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/TurningLeaf.tsx), [`src/navigation.css`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/navigation.css)):
  - All solid Turning Leaf brand symbols (navbar `.pr-leaf`, footer `.foot-logo`) remain pure `#FFFFFF` (`--pr-logo-color: #ffffff`) regardless of the underlying page background.
  - The oversized hero watermark preserves the exact P016 three-subpath geometry with translucent white glass (`#ffffff` stops only), delicate white edge highlights, and neutral reflections rather than brown fills.
- **Preserved Homepage Hero Composition** ([`src/Bloom.tsx`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/Bloom.tsx), [`src/horizon.css`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/horizon.css)):
  - Wordmark (`PharmaRegen`, weight `480`, roundness `46`) centred at `37.5%` of viewport height, followed by `The science of renewal.`, `Explore treatments`, compact `646 × 50 px` floating liquid-glass navbar, white scroll arrow, and reduced spacing before `#introduction`.
- **Animation & Fine Grain** ([`src/horizon.css`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/horizon.css), [`src/styles.css`](file:///C:/Users/hassan/Desktop/PharmaRegen/src/styles.css)):
  - Radial expansion animates `--spread` from `0.06` to `1` over `1420ms` (`cubic-bezier(.28, .42, .2, 1)`) so the final resting state is identical to the static gradient.
  - Both Organic Assembly symbol animations (`.horizon` watermark and `.pr-leaf` navbar) and the monochrome `grain.png` overlay (`0.05` desktop / `0.035` mobile, `mix-blend-mode: overlay`, `linear-gradient(transparent 5%, black 53%)` mask) are preserved.
- **Visual Regression Baselines**: Reference screenshots live under `qa/references/` and are verified automatically by `qa/check.ts`.

## The visual system

The approved identity uses P016 Turning Leaf and Google Sans Flex throughout the public site. The palette runs from white #FFFFFF to ivory #EFE1D1, champagne #D6B898, bronze #B58A60, rich bronze #90613C and deep brown #70492D. Body text uses a darker ink for contrast. Alternative designs remain available for review in the studios.

Champagne Bloom opens on white. The CSS radial gradient (`ChampagneHorizon`) expands smoothly from beneath the viewport (`--spread: 0.06` to `1`) into its locked resting state, while a single monochrome grain tile (`grain.png`) sits over the coloured region at 5% opacity on desktop and 3.5% up to 700 px. Reduced motion displays the completed still composition immediately. Booking shares the same locked Champagne Horizon tokens.

The 2.4 second Organic Assembly entrance uses P016’s original three subpaths in both the watermark and the navigation. The glass leaf reaches 75% of viewport height where its full width fits. Its illuminated edges soften behind the white lettering. An occasional reflection passes across the leaf. Only the leaf follows the mouse, by up to four pixels horizontally and three vertically.

The wordmark sits 37.5% down the screen, with the tagline following 300 ms later. Explore treatments leads directly to the finder. The scroll arrow completes the sequence. Scrolling, using Tab or Escape, or pressing a link or button immediately settles it. Completion is recorded only after the arrow enters. Returning through normal navigation skips a completed entrance. If session storage is unavailable, completion cannot be remembered. Local refreshes replay the entrance. [Review mode](/?replay) adds a replay button on loopback hosts only.

The glass capsule measures 646 × 50 px on desktop. It contracts to 622 × 46 px. The uniform tint responds to the underlying colours. Only the narrow rim refracts the backdrop. A 340 ms highlight follows pointer or keyboard focus. A 44 px target surrounds the small white leaf and booking remains visible on mobile.

The installed Google Sans Flex full Latin file was reduced to its weight and roundness axes with FontTools. Rebuild it using `python -m fontTools.varLib.instancer node_modules/@fontsource-variable/google-sans-flex/files/google-sans-flex-latin-full-normal.woff2 opsz=18 wdth=100 slnt=0 wght=350:750 --output public/identity/google-sans-flex.woff2`. Keep the accompanying OFL licence. The wordmark uses weight 480 and roundness 46. The grain and lens map can be rebuilt with `node scripts/film.mjs` and `node scripts/edge-map.mjs`.

[Cellular Suspension](/#treatment-science) builds on the site's existing champagne illustration. The five sculpted forms and 30 small particles are abstract brand artwork. Their motion conveys depth without suggesting that the shapes depict a specific cell type or treatment effect. SVG gradients model the surfaces. Staggered 15, 20, 24 and 30 second cycles meet every two minutes. The illustration pauses off screen and has a pause control. Visitors who prefer reduced motion see a still composition.

The treatment finder filters the published catalogue locally. The evidence explorer reuses the dedicated treatment guides. Its illustrations are abstract and make no claims about treatment outcomes. The three rows in the footer share one repeating wave and move together. Contact details and optional Instagram and Facebook usernames come from Website settings. Confirm accounts and contact details before adding them.

The imagery is generated editorial artwork. No patient or practitioner is depicted as receiving care, and no image represents a result. The abstract glass and serum images identify sections. Use the separate labelled diagrams to explain anatomy and sequence.

MiviraSkin informed the separation of diagrams and readable text. MedicAce informed comparison controls, reduced motion and the small glass transitions. The identities, wording and clinic images are original. The licensed React Bits SpotlightCard is used on the owner portal and motion samples, with its notice preserved in src/effects. The public site uses short CSS interactions and cross-document transitions where supported. Motion powers the isolated comparison demos. Visitors control changes and the operating system can suppress motion.

## Recommended compositions

Each first option was placed at the top after design review. Use the [Website Studio](/studio/website) to open any of 110 compositions, compare two sizes or variants and export preferences. Dashboard and confirmation previews use illustrative records. Their layouts also apply to the working private views. For the full interaction open the clinic or admin route. Narrow layouts share touch-friendly navigation and simplified columns, so some desktop differences converge on a phone.

| Component | Count | Selection | Why it leads and when to switch |
|---|---|---|---|
| Home | 20 | Champagne Bloom | A quiet brand entrance leads to Hair and Skin, treatment evidence and a finder by concern. |
| Booking | 10 | Guided split | The visit summary stays in view as choices change. Stacked review is useful on smaller tablets. |
| Catalogue | 10 | Gallery | Seven options fit a short scroll. Compact rows suit visitors who know a product name. |
| Treatment | 10 | Illustrated guide | The process appears before the package decision. Evidence and risks start expanded. Compare Price first with returning visitors. |
| About | 5 | Conversation | Explains the first visit without unverified credentials. Itinerary could lead when the process is final. |
| Contact | 5 | Clinic desk | Separates changes to a booking from a new enquiry. Reassess Address first once location is known. |
| Dashboard | 10 | Operations | Diary, reminder queue and totals share a screen. Agenda first prioritises reception work. |
| Navigation | 10 | Champagne lens | The white P016 Turning Leaf gives the four destination links room to breathe. Booking remains visible on small screens. |
| Footer | 10 | Cellular wave | Staggered white cells lead into grouped navigation on deep brown. |
| Cards | 10 | Image led | Name, scope and single price travel together. Text only is the compact alternative. |
| Confirmation | 5 | Private receipt | Separates the reservation from the access secret. Access first draws attention away from the time. |
| Science | 5 | Guided plate | One explanation at a time, keyboard magnification and explicit uncertainty. The chapter index suits readers revisiting a step. |

## Comparing alternatives

The studio associates each concept with one of ten design approaches. Each approach has a ten-item editorial assessment, visible on selection and in the JSON export. Five means especially strong for the intended task, four means sound and three flags a trade-off. Scores reflect visual and interaction review, not measured outcomes. Accessibility and speed scores are hypotheses to retest for a selected combination. The recorded browser tests address a narrower set of measurable checks.

- **Guided** pairs one prominent subject with a natural next choice. The visual assets add some weight.
- **Stacked** preserves reading order at almost any width but lengthens the page.
- **Task first** promotes the next action and shortens the path for repeat users. It can rush unfamiliar readers.
- **Asymmetric** gives the image or summary a different emphasis. Check reading order when columns reverse.
- **Photographic** best expresses the premium palette. Check crop quality and the cost of larger artwork.
- **Educational** gives space to sources or detailed explanation at the expense of immediate booking.
- **Split rail** holds context beside the main task. The added column needs careful tablet behaviour.
- **Text first** is fast to scan with few assets. It loses some visual distinction.
- **Display** makes a memorable composition for owner presentations. It puts the most pressure on reflow and contrast.
- **Direct** keeps practical tasks close to hand but works best with an informed audience.

No conversion lift, device guarantee or user research is claimed. Before public use ask first-time and returning visitors to compare a familiar and an unfamiliar treatment, find a risk and check the full cost. Re-test the final combination including focus order, 200% zoom, large text and high contrast.
