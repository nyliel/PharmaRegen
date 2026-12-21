# Test evidence

Private verification log for 15 December 2026. See the [security assessment](/reports/security) and [release decision](/reports/launch) for scope. This page records the automated and visual checks in the private build.

## Final local run

### Cellular Suspension and Champagne Glass

Playwright checked motion in Chromium, WebKit and Firefox. All five cells, five moving reflections and 30 particles changed position during the sample, stayed still after Pause and showed no animated transforms with reduced motion. These checks used emulated viewports on Windows.

In Chromium we sampled the SVG outlines and particle positions every half second for 120 seconds. We moved two particles away from the cells after the first pass. The final pass found no intersections at the sampled times. Across repeated checks the first and last 330 × 330 pixel renders differed by at most one level out of 255 in any colour channel. This checks the animation loop at a fixed scroll position.

### Champagne Atmospheric Shader

Open `docs/atmosphere/index.html` locally for the before and after screenshots, scroll transition, entrance frames and three samples of the moving gradient. The screenshots were taken at 1440 × 900, 820 × 1080 and 390 × 844. The old background combined a long stretch of dark colour with a second wash behind the wordmark and an extra gradient below the hero. In the 900 px viewport the introduction now starts at 967 px, previously 1438 px.

After the entrance, three captures over 20 seconds showed the same colour boundary moving about 20 pixels between extremes on the left of the desktop hero. The grain stayed fixed. The shader drew 235 frames during that observation. We observed zero draws off screen, during a simulated document visibility change to hidden and during forced WebGL context loss. Rendering resumed after each check. Disabling WebGL selected the CSS gradient and both SVGs assembled. Reduced motion displayed the completed still scene.

In local Chromium the median interval between WebGL draws during expansion was 18.6 ms at 1440 × 900 and 16.6 ms at 390 × 844 with a simulated pixel ratio of three. The mobile drawing buffer was capped at 780 × 1688. Both samples reported zero layout shift. These are local samples of draw submission timing. Physical device frame rates may differ.

After refining the lit edges, we compared rendered white text with the background at the start of the light sweep cycle and at 9.2 seconds in Chromium at 1440, 820, 390 and 568 pixels wide. Minimum sampled contrast was 3.11 to 1 for the large wordmark, 4.83 to 1 for the tagline and 5.56 to 1 for Explore treatments. These samples do not constitute a full accessibility audit.

### Organic Assembly and navigation

Chromium rendered the original P016 geometry at 1440, 820 and 390 CSS pixels. The final paths matched the supplied SVG. The wordmark centre measured 37.5% of viewport height. Fresh sessions and local cache-bypassing reloads on desktop and mobile showed independent upper, lower and middle transformations on both symbols. Returning from Pricing and going back through browser history showed the finished scene. Blocked session storage allowed the entrance and an early tap on Book appointment reached the booking page.

The previous session flag was set before the first frame. We reproduced a refresh with all six paths immediately at full opacity. The flag now records a completed entrance. Chromium, WebKit and Firefox passed fresh entry, home link, replay and reduced-motion checks. On a 320 px viewport the local replay button remained clear of the arrow and returned to the top from the treatment finder.

The navbar contracted from 646 × 50 to 622 × 46 on desktop and 351 × 50 to 335 × 46 at 390 px. The tint changed as the bronze gradient passed behind it. A keyboard and touch walkthrough at 1440, 768 and 390 px completed without console errors. We verified both research options, the suitability disclosure, all four finder filters, menu dismissal and optional social link rendering with fictional settings. These are emulated viewports. Physical device and Safari checks remain outstanding.

### Application checks

Windows, Node 24.14, Chromium via Playwright, React production bundles, embedded PostgreSQL. **npm run build** completed type checking and both Vite builds. **npm test** exited 0 after all six suites. All customer inputs were fictional. Tests use separate databases and do not change the owner’s price list.

| Area | Executed observation |
|---|---|
| Public routes | 29 server-rendered information pages and 10 other routes including account, booking and studio pages returned 200. Checked the generated sitemap, private robots rule and a custom 404. |
| Links | 854 distinct same-origin link paths collected from the rendered pages returned 200, including downloadable logo files. This checks destinations, not external publishers or every possible click. |
| Sizes | 360, 820 and 1366 CSS pixels for the 39 routes and all 110 Website Studio samples with reduced motion. No document-level horizontal overflow or captured browser errors. |
| Prices | All seven single prices and both three and six session courses matched. One simulated owner price edit appeared on the rendered tariff and booking form. Verified admin-applied layout defaults and the Plain texture in a clean browser state. |
| Customer journey | Selected PRP from the £500 price, checked invalid email handling and the review time against the receipt. Opened the private link in a separate browser context, confirmed the fragment was cleared, rescheduled and cancelled. The isolated clinic suite additionally aborted the confirmation response after server success and recovered the reservation after reload. |
| Integrity | Concurrent contenders for one slot yielded one success and one conflict. Tested replay, overlap, same customer across providers, chair capacity, disabled dates, blocks, consultation, package totals, stale state, deadline and both 2026 London clock changes. A second suite ran the schema under a non-superuser migration owner, confirmed the availability view and checked SQL-level exclusion and row isolation. |
| Administration | Verified denied access, origin checks, incorrect password, sign-in, reception restrictions, MFA enrolment and login, idle expiry, sign-out, expired booking code, staff attribution, saved hours and website updates. A separate walkthrough used the generated local credentials, opened all nine admin modules and signed out. |
| Identity | 100 distinct icon SVG constructions and 400 alpha-channel PNGs. Filters, comparison, favourites, retained preferences, feedback export, brand controls and reset checked. Minimum of 40 tested solid-colour contrast pairs was 5.30 to 1. |
| Illustration | 70 layout checks over seven guides and five presentations at 320 and 1280 pixels. 58 keyboard magnifier cycles, comparison and apply passed. The science review records remaining clinical checks. |
| Studio | Applied and compared homepage variants, switched preview width, rated, saved and exported decisions and checked the JSON values. The sample browser traversed all component choices. |
| Accessibility | Automated axe checks reported zero violations in ten integrated views, seven isolated booking and staff states and two isolated science states. Some screens overlap. No claim of full WCAG conformance. |
| Recovery | Stopped the presentation process, verified the persistent store and created an encrypted backup. Restored into an empty rehearsal directory and verified 3 orders, 0 enrolled authenticators and 7 services. Restarted with the Windows launcher and repeated the staff walkthrough. |
| Packages | npm audit with development dependencies omitted reported zero known vulnerabilities at the time of the check. This is a dependency advisory result only. |

## Changes after review

- A booking preview initially opened the management form. Corrected its routing and added an assertion for the booking panel in every variant.
- The label locator for a native select did not match Playwright’s text extraction. The test now targets the accessible combobox name. The choice and export checks passed.
- Reduced the use of booking details in navigation, fixed cross-role visibility of busy intervals and tested both the API and actual database constraint. A same-page private link now loads when just the fragment changes.
- Compared the hero, booking, treatment and presentation pages visually. Checked the admin, sample comparison and science views separately. Added narrow-screen differences to the alternative compositions. Changed the price button to label the single visit explicitly.
- A local first view of Champagne Bloom transferred about 461 kB of browser resources and reported 1,996 ms largest contentful paint and zero cumulative layout shift. This is a single unthrottled loopback observation from qa/walkthrough.mjs. It cannot predict real network or device performance.

## What remains unverified

No hosted CI run, production domain, managed PostgreSQL service, cross-worker load test, real mail provider, payment provider, external accessibility audit, assistive technology user trial, physical phone lab, Apple Safari run or Lighthouse score. The mobile checks use emulated viewports. Firefox and WebKit checks cover selected homepage interactions. Production security, clinical review and legal clearance are independent gates.

## Repeat

Follow [the build guide](/reports/deployment). Full checks are in server/test.ts, server/rls.ts, server/browser.ts, scripts/brand-check.mjs, src/science/check.mjs and qa/check.ts. Run **node qa/walkthrough.mjs** only against the original local fictional demo with the generated password and no MFA enrolment. This last script signs in and out and writes private screenshots under .qa. Never run it with patient records. The retained summary and final run output are in the qa folder.
