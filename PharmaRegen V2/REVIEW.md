# PharmaRegen · Alternative design review

16 December 2026 · Windows · local preview

[Open the comparison gallery](Presentation/index.html) or view the [desktop](Presentation/Desktop-Comparison.png), [tablet](Presentation/Tablet-Comparison.png) and [mobile](Presentation/Mobile-Comparison.png) images separately. Each screenshot uses a fresh browser context, the default design and reduced motion. The booking screens use fictional availability.

## Launch and isolation

Double-click **Compare PharmaRegen.cmd**. Choose 1 for the original at http://127.0.0.1:4381/, 2 for the redesign at http://127.0.0.1:4382/ or 3 for both. Allow time for the builds. Press Ctrl+C in the console to end the session. The launcher uses loopback and a separate in-memory PGlite diary per site. Changes to the test diaries, including staff edits, disappear on restart. Browser studio preferences may remain. Use only invented details.

The original folder had uncommitted edits. The comparison uses its current files in a disposable build mirror. Its database, secrets and production configuration were excluded. The before and after inventories matched for all 20,380 original files by path, length and last-write timestamp. The alternative has its own dependency installation, Git history and configuration, with no remote. The existing process on 4371 was left alone. No deployment, push, external database access, real appointment, transaction or external message was made.

## Design decisions

I inspected the rendered [reference homepage](https://skinhouseuk.co.uk/), [category browser](https://skinhouseuk.co.uk/treatments/), [SkinPen guide](https://skinhouseuk.co.uk/face/skin-pen/) and [booking form](https://skinhouseuk.co.uk/booking/) in Chromium. I exercised navigation, scrolling, mobile menus, treatment information and form focus without submitting anything. Desktop, tablet and phone captures informed the design. The reference’s central logo, warm background, photography, typography and repeated booking actions give visitors a clear path to a decision.

The redesign uses the clinic's P016 logo, a photographic hero, a curved editorial image, a treatment directory grouped by concern area, dark featured panels, an interactive science section and linked price totals. All seven guides explain benefits, limitations, suitability, risks, recovery and timing. The pricing link goes directly to session options. Live treatment availability and appointment management are retained. The consultation photograph is an original generated illustration. The remaining photographs came from the existing project. No reference photography, reviews, client results, offers or branding were reused.

The appointment page shows the price, duration, package and first visit before asking for contact details. After mobile review I removed an asymmetric margin, let long treatment names wrap, aligned package choices and shortened the time grid. A further review checked navigation, the price link target and hero contrast.

## Functional checks

| Check | Result |
| --- | --- |
| TypeScript, client and server-rendered builds | Passed |
| Launcher server choices 1, 2 and 3 | Both isolated servers responded and rendered side by side. Browser tests opened their URLs directly. |
| Route and link checks | 29 public and 10 additional routes, 854 internal link targets including studio assets, 110 studio samples. No reported page errors or horizontal overflow at 360, 820 and 1366 px. |
| Customer journeys | Passed filtering, comparison, all seven guide price counts, consultation guidance, selection of the £500 three-session PRP course, date and time, validation, confirmation, a simulated conflict, private access, rescheduling and cancellation. |
| Administration and access | Passed owner sign-in, staff limits, MFA, CSRF, idle expiry, pricing changes, theme settings, row-level security, overlap protection, schedule rules and UK clock changes. |
| Accessibility | Automated axe checks under WCAG A/AA tags reported no violations in the scanned states. Additional scans covered home, expanded menu, PRP, selected booking, contact details and prices at each presentation width. Keyboard checks included Escape focus return and science diagram controls. |
| Visual review | Three flagged issues resolved on recapture. Hero contrast, phone booking width and the pricing anchor were checked again. |

The full npm suite passed after adding the new palette to the server’s allowed range. The last mobile layout and image-delivery refinements were followed by another build and the three-width browser checks. The test scripts use fictional data only. The stock admin test account is for isolated local testing only.

## Local performance and legibility

| Viewport | First contentful paint | Largest contentful paint | Layout shift | Minimum contrast behind hero supporting text |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 232 ms | 232 ms | 0.0006 | 5.64 to 1 |
| 820 × 1080 | 220 ms | 220 ms | 0.0006 | 6.40 to 1 |
| 390 × 844 | 208 ms | 208 ms | 0.0111 | 6.72 to 1 |

One unthrottled localhost Chromium sample per size, captured with PerformanceObserver after the initial render and before scrolling. Each homepage transferred about 1.08 MB including the locally served scripts, fonts and imagery requested by that point. These measurements depend on the computer and cache. The site uses server-rendered public pages, local variable fonts, WebP, priority hero loading and deferred images further down the page. Automated results do not establish WCAG conformance or predict production performance. No physical-device, screen-reader, Safari or Firefox testing was performed.

## Limits for client review

The original test catalogue has six bookable treatments. Exosomes remain information-only. Standalone consultation booking is unavailable pending confirmed fees. The template has configurable contact links, no external enquiry submission service and no payment gateway. No verified testimonials, staff credentials or address were supplied. The preview accepts no real payments and sends no emails. Search indexing stays blocked while metadata, canonical URLs, structured data and the sitemap are preserved.

The existing [clinical evidence register](docs/clinical.md) still requires clinician approval. Timing examples link to [PRP research](https://pubmed.ncbi.nlm.nih.gov/30882509/), [polynucleotide research](https://pubmed.ncbi.nlm.nih.gov/39951159/) and [SkinPen patient labelling](https://elite.skinpen.com/wp-content/uploads/2024/11/P5SP223.00_SP_Elite_System_Patient_Labeling_11x13.5_20240905_lowres.pdf). No treatment interval or outcome is promised. The clinic must confirm its actual products, treatment protocols, practitioner details, prices and contact information before public use.

