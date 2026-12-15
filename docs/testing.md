# Test evidence

Private verification log for 15 December 2026. See the [security assessment](/reports/security) and [release decision](/reports/launch) for scope. This page records the automated and visual checks in the private build.

## Final local run

### Organic Assembly and navigation

Chromium rendered the original P016 geometry at 1440, 820 and 390 CSS pixels. The three final paths in both leaves concatenated exactly to the supplied SVG path. The wordmark centre measured 37.5% of viewport height. We inspected intermediate frames, corrected early clipping and measured 2.38 seconds from the first gradient animation event to the end of the arrow entrance on mobile. The tagline started 300 ms after the wordmark. Returning from Pricing in the same tab showed the finished scene. Reduced motion and blocked session storage both displayed the static design. An early tap on Book appointment reached the treatment selector.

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

No hosted CI run, production domain, managed PostgreSQL service, cross-worker load test, real mail provider, payment provider, external accessibility audit, assistive technology user trial, physical phone lab, Safari or Firefox run, or Lighthouse score. The mobile checks use responsive Chromium viewports. Tests cover representative interactions, not every combination of identity, content and viewport. Production security, clinical review and legal clearance are independent gates.

## Repeat

Follow [the build guide](/reports/deployment). Full checks are in server/test.ts, server/rls.ts, server/browser.ts, scripts/brand-check.mjs, src/science/check.mjs and qa/check.ts. Run **node qa/walkthrough.mjs** only against the original local fictional demo with the generated password and no MFA enrolment. This last script signs in and out and writes private screenshots under .qa. Never run it with patient records. The retained summary and final run output are in the qa folder.
