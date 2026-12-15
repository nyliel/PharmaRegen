# Design decision register

## The visual system

White, ivory #fbf9f6, deep brown #302720, muted ink #6e6157 and champagne brown #795337. Turning Leaf P016 on the homepage and navigation, Frond P001 in the default footer, Cormorant Garamond for display, DM Sans for reading, fine grain and a frosted navigation surface. The warm ink works across the portrait, diagrams and forms. Platinum felt more institutional, sage drew the identity closer to the reference clinic, and the darker espresso composition put more weight on navigation than on the photographs. Keep those options for an owner preference review.

The first homepage composition opens with Organic Assembly. The supplied P016 SVG contains three subpaths. Each converges on its original coordinates, followed by the Google Sans Flex Medium wordmark. The 2.1 second sequence runs once per tab session. A scroll, key press or pointer press shows the final scene immediately. Reduced motion and unavailable session storage both default to the static scene. Open the [homepage](/) in a fresh private window to review the animation again.

The checkout contained the portrait carousel and no saved Champagne Horizon gradient. The preview uses a reconstruction in `src/horizon.css` with an ivory-to-champagne arc centred just below the viewport. The wider radius on portrait devices keeps the horizon low and broad. Compare the stops against the approved artwork before release. Scroll to reach the original carousel.

The public navigation uses the original Turning Leaf P016 symbol in white. A warm tint behind the leaf preserves its outline over ivory. The lens adapts to photographs as the visitor scrolls. Only its narrow rim distorts the backdrop. A 340 ms highlight follows the pointer or keyboard focus and returns to the current page. Reduced motion disables the entrance and contraction.

We compared 3%, 5% and 7% monochrome grain on the portrait and champagne backgrounds. At 7% it competed with skin detail on a high-density phone display. We chose 5% on larger screens and 3.5% up to 700 px. One static greyscale tile sits below the content. Overlay blending attenuates it towards white and masks soften the transitions. Regenerate the tile and lens map with `node scripts/film.mjs` and `node scripts/edge-map.mjs` respectively.

The imagery is generated editorial artwork. No patient or practitioner is depicted as receiving care, and no image represents a result. The abstract glass and serum images identify sections. Use the separate labelled diagrams to explain anatomy and sequence.

MiviraSkin informed the separation of diagrams and readable text. MedicAce informed comparison controls, reduced motion and the small glass transitions. The identities, wording and clinic images are original. The licensed React Bits SpotlightCard is used on the owner portal and motion samples, with its notice preserved in src/effects. The public site uses short CSS interactions and cross-document transitions where supported. Motion powers the isolated comparison demos. The carousel has no timed rotation. Visitors control changes and the operating system can suppress motion.

## Recommended compositions

Each first option was placed at the top after design review. Use the [Website Studio](/studio/website) to open any of 110 compositions, compare two sizes or variants and export preferences. Dashboard and confirmation previews use illustrative records. Their layouts also apply to the working private views. For the full interaction open the clinic or admin route. Narrow layouts share touch-friendly navigation and simplified columns, so some desktop differences converge on a phone.

| Component | Count | Selection | Why it leads and when to switch |
|---|---|---|---|
| Home | 20 | Champagne Horizon | The white leaf assembles above the existing portrait carousel and two treatment categories. Compare Concierge if people need prices first. |
| Booking | 10 | Guided split | The visit summary stays in view as choices change. Stacked review is useful on smaller tablets. |
| Catalogue | 10 | Gallery | Seven options fit a short scroll. Compact rows suit visitors who know a product name. |
| Treatment | 10 | Illustrated guide | The process appears before the package decision. Evidence and risks start expanded. Compare Price first with returning visitors. |
| About | 5 | Conversation | Explains the first visit without unverified credentials. Itinerary could lead when the process is final. |
| Contact | 5 | Clinic desk | Separates changes to a booking from a new enquiry. Reassess Address first once location is known. |
| Dashboard | 10 | Operations | Diary, reminder queue and totals share a screen. Agenda first prioritises reception work. |
| Navigation | 10 | Champagne lens | The white P016 Turning Leaf gives the four destination links room to breathe. Booking remains visible on small screens. |
| Footer | 10 | Directory | Groups practical links by task. A repeated invitation competes with the final action above it. |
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
