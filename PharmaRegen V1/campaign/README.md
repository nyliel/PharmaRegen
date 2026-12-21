# PharmaRegen • The science of renewal

Open [the local studio](index.html) in a desktop browser. Select an ad for the full PNG, switch formats in place or step through the carousel with the arrow keys. Actual pixels displays the PNG at one source pixel per CSS pixel at 100% browser zoom. Display widths are CSS pixels. Scroll horizontally to compare when the row is wider than the screen.

- [Contact sheet](contact-sheet.png) and [five-page portrait carousel](carousel.pdf)
- [Caption drafts and release checks](captions.html) and [two-pass assessment](review/assessment.md)
- [Portrait](exports/portrait/), [square](exports/square/), [story](exports/story/) and [master](exports/master/) contain a PNG and WebP per concept.
- [Artboard](source/art.html), [editable copy and placement](source/art.js), [typography, lighting and masks](source/art.css), [original image prompts](source/prompts.md), [local assets](assets/) and [contact sheet source](source/sheet.html)

## Edit and rebuild

The source is HTML, CSS and JavaScript. Open source/art.html?id=3&format=portrait at 1080 × 1350 CSS pixels in Chromium for the PRP composition. Choose id 1–5 and portrait, square or story with the corresponding viewport. Edit the photo, brand SVG, type and notes independently. The artwork uses 1080 design units. In art.js each at() lists portrait, square and vertical values in that order. The master uses the portrait composition with a device scale of 2. Source photos are 1122 × 1402. Their pixels are resampled at larger sizes. Text, rules, glass, gradient and logo are rendered directly at output size.

Run these from the PharmaRegen project root with its installed Node, Playwright Chromium and Sharp. Rendering replaces the campaign outputs. It does not build or start the website.

```sh
node campaign/render.mjs --proof
node campaign/render.mjs
node campaign/check.mjs
```

The first command writes proofs in review. The second writes 40 final stills, the combined sheet and PDF. The third checks gallery controls, links and the PDF page count. If changing the copy, update the corresponding image descriptions in studio.js and review captions.html again.

## Brand sources

The live project files, local QA reference and clinic science artwork supplied the identity. Only the editorial reference arrived as a separate picture. The site uses Google Sans Flex for both body and display, ROND 36 for body and 480 / ROND 46 for its home signature. This campaign adds the installed OFL Cormorant Garamond regular and italic. Both licences are in assets. The undistorted white artwork is public/identity/P016/reverse.svg. The glass watermark is a static render of src/TurningLeaf.tsx with its horizon edge.

The unmodified locked-identity.css supplies all ten horizon stops and the portrait arc. The site uses a radial CSS background with a 1420 ms expansion and no WebGL shader. Artwork uses the resting frame, the grain.png overlay at 5% for a 1080-wide layout, and separate lighting masks for readability. The website reduces grain to 3.5% at mobile viewport widths. Palette values are #FFFFFF, #EFE1D1, #D6B898, #B58A60, #90613C, #70492D and #362519. Glass draws on the white navigation rim and frosted tint. The PRP and molecular compositions interpret the suspension and strand illustrations in src/BloomArt.tsx and src/science as static concepts.

## Release status

Internal review. No ad has been published. Project catalogue defaults in server/rules.ts include PRP, polynucleotide scalp treatment, Keravive, SkinPen and two HydraFacial tiers. Exosomes are disabled by default. These treatment amounts do not establish a consultation price. Standalone booking is closed in src/clinic/Booking.tsx and src/Bloom.tsx routes consultation enquiries to /contact. Live availability, fees, provider status and approval must be confirmed before publication.
