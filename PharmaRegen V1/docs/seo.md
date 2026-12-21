# Search and local discovery

Research date 15 December 2026. The site is deliberately excluded from indexing. This is an intent map, not a forecast of rankings or search volume.

## Search evidence

The [comparison matrix](/reports/competitors) records providers found through UK cost, treatment and location queries, checked directly on their own pages. The sample includes competing service pages, fee lists, clinic profiles and explanatory articles. It suggests that “what happens”, “who is suitable” and “how much altogether” deserve different entry points. No third-party volume or difficulty figures were available.

| Search theme and question | Destination | Competitive observation | Next useful action |
|---|---|---|---|
| Hair PRP cost UK, what happens during PRP | /treatments/prp | [The Wellness](https://www.thewellnesslondon.com/services/prp/hair) leads with treatment stages and an assessment | See the stages, evidence and full course price |
| Hair polynucleotides, what evidence is there | /treatments/pn | [Hair GP](https://hairgp.co.uk/medical/polynucleotide/) puts the decision in a medical context | Read limitations and ask about diagnosis |
| Exosomes for hair, are the products authorised | Hold /treatments/exosomes | [An advertised fee](https://www.exosome.london/prices/) cannot verify product status | Keep private until formally reviewed |
| Keravive scalp facial, does scalp cleansing grow hair | /treatments/keravive and /journal/scalp-care | [Regents Park](https://regentsparkaesthetics.co.uk/treatments/hydrafacial/) separates scalp and facial components | Distinguish cleansing from hair loss care |
| What happens after SkinPen, how long is recovery | /treatments/skinpen | [Dr Ana](https://www.drana.co.uk/sub-treatments/skinpen-medical-microneedling/) has a dedicated service page | Read risks and aftercare |
| HydraFacial Standard steps, Platinum differences | /treatments/standard, /treatments/platinum, /journal/facials | [Leeds Clinic](https://www.leeds-clinic.co.uk/hydrafacial/) shows tiers | Compare actual approved inclusions |
| Hair clinic near me, skin consultation in town | /hair, /skin, /contact | [Vinci Leeds](https://vincihairclinic.com/en/vinci-hair-clinic-leeds/) uses a named location | Add verified directions, access and hours only |
| Treatment package cost, single session price | /pricing | [HH Clinics](https://www.hhclinics.co.uk/hair-clinic-pricing/) illustrates per-session pricing | Show course totals and conditions |
| What to ask before treatment, is the evidence reliable | /preparation, /science, /journal/evidence | Readers need an explanation before a booking action | Cite the applicable study and name its reviewer |

## Implementation

- Public information pages are server-rendered. The same route map provides titles and the XML sitemap. Visible treatment names and descriptions come from the database. Use one HTTPS origin for canonical, social and sitemap URLs at release. Private pages must keep their indexing restrictions. Prevent access to unapproved material server-side.
- Each treatment has one primary destination. Link from the relevant category, price, comparison and article. Use meaningful link labels, update old URLs with permanent redirects if slugs ever change, and avoid indexing filter combinations. Do not publish copied location pages.
- Structured data currently describes pages, articles and treatment references. Complete the real organisation identity, physical location, logo, hours, author, reviewer and review dates after verification. Validate markup against the visible content. Use no fabricated reviews or aggregate ratings.
- Review crawl access, HTTPS, 404s, redirects and canonical consistency against [Google Search technical requirements](https://developers.google.com/search/docs/essentials/technical). The private build disallows all robots and sends noindex headers. Remove both restrictions selectively at public release. Robots rules provide no privacy protection.
- Local fonts and responsive WebP keep the first view independent of third-party requests. The application loads the clinic, studios and drawings separately. Use [Core Web Vitals](https://web.dev/articles/vitals) as field targets at the 75th percentile by device. Aim for LCP within 2.5 seconds, INP within 200 ms and CLS no more than 0.1. Review on real devices after release. Local measurements cannot establish field performance.

## Local launch

Verify the physical address, service area, signage, public phone, correct business name, eligibility, opening hours, holiday exceptions and accessible entrance. Obtain owner access to an existing Google Business Profile before creating anything new. Pick the most accurate available category, use the real trading name, add genuine photographs and a booking link with no appointment parameters. Keep directory details consistent. [Google’s local guidance](https://support.google.com/business/answer/7091?hl=en-GB) covers relevance, distance and prominence.

After approval, verify Search Console, submit only the approved canonical pages, inspect a treatment URL on mobile and schedule a monthly coverage review. Compare query groups and published URLs, never user-level booking histories. Review titles for a mismatch if patients arrive with an incorrect expectation. Withhold paid campaigns until the owner separately approves spend and clinical advertising review is complete.
