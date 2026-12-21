export type TreatmentKey = 'prp' | 'pn' | 'exosomes' | 'keravive' | 'skinpen' | 'standard' | 'platinum'

export const treatmentPhoto = (id: string) =>
  ['prp', 'pn', 'exosomes', 'keravive', 'skinpen', 'standard', 'platinum'].includes(id)
    ? `/pictures/treatments/${id}.webp`
    : `/pictures/${id}.webp`

export const SITE_COPY = {
  homeWelcomeHeading: 'Start with a clear conversation.',
  homeWelcomeBody:
    'You don’t need to know treatment names before you visit. We’ll look at what’s bothering you, explain what the research actually supports, and give you room to decide.',
  homeFounderHeading: 'Hi, I’m Zain, the founder of PharmaRegen.',
  homeFounderBody:
    'I’m a pharmacist running a clinic built around honest conversations, clear prices and unhurried consultations. If you’re unsure where to start — or want to check whether a treatment is right for you — we’ll talk through it properly before you decide.',
  homeFounderCta: 'Meet Zain',
  homeCtaHeading: 'Ready to talk it through?',
  homeCtaBody: 'Booking a consultation never commits you to treatment. Ask your questions first.',
  treatmentsHeading: 'Our treatments',
  treatmentsSubline:
    'Seven treatments across hair, scalp and skin care. Check what each appointment involves, read the evidence and see provisional prices up front.',
  scienceHeading: 'How each treatment works',
  scienceSubline:
    'Start with a plain-English summary, then look closer at the proposed process and what clinical studies have found so far.',
  pricingHeading: 'Treatment prices',
  pricingSubline:
    'Provisional prices in pounds. Single sessions are always available — multi-visit courses simply show the total upfront.',
}

export const SCIENCE_LAYERS: Record<
  TreatmentKey,
  {
    plainSummary: string
    mechanismNote: string
    glossary: { term: string; meaning: string }[]
  }
> = {
  prp: {
    plainSummary:
      'A small sample of your own blood is spun to separate a platelet-rich layer, which is then placed into the scalp. It uses your own blood rather than a synthetic filler.',
    mechanismNote:
      'The diagram shows the proposed signalling steps around hair follicles. It does not guarantee hair regrowth for every person.',
    glossary: [
      { term: 'Autologous', meaning: 'Taken from your own body rather than a donor or synthetic product.' },
      { term: 'Platelets', meaning: 'Small blood cells involved in normal tissue repair.' },
    ],
  },
  pn: {
    plainSummary:
      'Polynucleotides are purified DNA fragments used in skin and scalp treatments. Because products differ, the exact formulation and expected outcome matter during assessment.',
    mechanismNote:
      'Illustrations show how researchers discuss cellular signalling — human scalp trial evidence is still developing.',
    glossary: [
      { term: 'Polynucleotides', meaning: 'Chains of purified nucleic acid fragments used in regenerative aesthetics.' },
    ],
  },
  exosomes: {
    plainSummary:
      'Exosomes are tiny packets that cells use to share signals. In PharmaRegen this listing stays information-only until the specific product and treatment area are confirmed.',
    mechanismNote:
      'Laboratory diagrams describe cellular messaging, not proven regrowth or skin outcomes for an unconfirmed clinic product.',
    glossary: [
      { term: 'Exosomes', meaning: 'Microscopic extracellular vesicles studied for cell-to-cell signalling.' },
    ],
  },
  keravive: {
    plainSummary:
      'A multi-step scalp facial that cleanses away oil and buildup, hydrates the scalp surface and pairs with a take-home spray. It cares for scalp condition, not diagnosed hair loss.',
    mechanismNote:
      'Clean, hydrated skin straight after a facial is different from proving long-term hair growth.',
    glossary: [
      { term: 'Scalp facial', meaning: 'A surface cleansing and hydration treatment rather than an injectable hair treatment.' },
    ],
  },
  skinpen: {
    plainSummary:
      'A medical microneedling device makes tiny, controlled channels in the upper skin to trigger a natural healing response. Often discussed for texture and acne scarring.',
    mechanismNote:
      'The diagram illustrates the surface healing sequence; individual skin response and downtime vary.',
    glossary: [
      { term: 'Microchannels', meaning: 'Very fine, temporary openings created on the outer skin surface.' },
      { term: 'Dermis', meaning: 'The deeper structural layer of skin beneath the outer surface.' },
    ],
  },
  standard: {
    plainSummary:
      'A guided, non-invasive facial that uses gentle vacuum cleansing, exfoliation and hydrating serums in one appointment with minimal downtime.',
    mechanismNote:
      'Focuses on temporary surface cleanliness and hydration rather than permanent structural change.',
    glossary: [
      { term: 'Exfoliation', meaning: 'Removing dead skin cells from the outermost surface layer.' },
    ],
  },
  platinum: {
    plainSummary:
      'Builds on the Standard HydraFacial with additional steps such as lymphatic drainage, tailored booster serums and LED light therapy in a longer appointment.',
    mechanismNote:
      'More steps mean a longer visit — ask what each extra step adds for your own skin before paying more.',
    glossary: [
      { term: 'Lymphatic drainage', meaning: 'Gentle rhythmic massage intended to reduce temporary surface puffiness.' },
      { term: 'LED light therapy', meaning: 'Non-heating light exposure used alongside cosmetic facial steps.' },
    ],
  },
}
