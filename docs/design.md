# Design decision register

## The visual system

The approved identity uses P016 Turning Leaf and Google Sans Flex throughout the public site. The palette runs from white #FFFFFF to ivory #EFE1D1, champagne #D6B898, bronze #B58A60, rich bronze #90613C and deep brown #70492D. Body text uses a darker ink for contrast. Alternative designs remain available for review in the studios.

Champagne Bloom opens on a white canvas. A radial gradient grows from below. Its layer extends to the outer white edge during expansion to avoid square edges. A single monochrome grain tile sits below the content at 5% opacity on larger screens and 3.5% up to 700 px. The darker colours carry most of the texture. The portrait carousel is confined to earlier studio alternatives.

The 2.4 second Organic Assembly entrance uses P016’s original three subpaths in both the watermark and the navigation. The watermark is 19% opaque and reaches 75% of viewport height where its full width fits. The wordmark sits 37.5% down the screen, with the tagline following 300 ms later. The scroll arrow completes the sequence. A scroll, key press or tap immediately settles the scene. It runs once per tab session. Reduced motion and unavailable session storage show the finished scene. Open the [homepage](/) in a new private window to replay it.

The glass capsule measures 646 × 50 px on desktop. It contracts to 622 × 46 px. The uniform tint responds to the underlying colours. Only the narrow rim refracts the backdrop. A 340 ms highlight follows pointer or keyboard focus. A 44 px target surrounds the small white leaf and booking remains visible on mobile.

The installed Google Sans Flex full Latin file was reduced to its weight and roundness axes with FontTools. Rebuild it using `python -m fontTools.varLib.instancer node_modules/@fontsource-variable/google-sans-flex/files/google-sans-flex-latin-full-normal.woff2 opsz=18 wdth=100 slnt=0 wght=350:750 --output public/identity/google-sans-flex.woff2`. Keep the accompanying OFL licence. The wordmark uses weight 470 and roundness 32. The grain and lens map can be rebuilt with `node scripts/film.mjs` and `node scripts/edge-map.mjs`.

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
