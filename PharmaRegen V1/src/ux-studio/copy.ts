import type { TreatmentId } from '../treatments-lab/config'

export type CopyPack = {
  homeHeroSubline: string
  homeWelcomeHeading: string
  homeWelcomeBody: string
  homeCtaHeading: string
  homeCtaBody: string
  treatmentsHeading: string
  treatmentsSubline: string
  scienceHeading: string
  scienceSubline: string
  pricingHeading: string
  pricingSubline: string
  aboutHeading: string
  aboutSubline: string
}

export const COPY_PACKS: Record<'humanised' | 'original', CopyPack> = {
  humanised: {
    homeHeroSubline: 'Hair, scalp and skin treatments in a pharmacist-led clinic.',
    homeWelcomeHeading: 'Start with a clear conversation.',
    homeWelcomeBody:
      'You don’t need to know treatment names before you visit. We’ll look at what’s bothering you, explain what the research actually supports, and give you room to decide.',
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
    aboutHeading: 'Hi, I’m Zain, the founder of PharmaRegen.',
    aboutSubline:
      'Proposed founder statement for Zain Ghaffar’s review before publication.',
  },
  original: {
    homeHeroSubline: 'The science of renewal.',
    homeWelcomeHeading: 'Your skin. Your hair. Your individuality.',
    homeWelcomeBody:
      'We start by listening to what matters to you. Together, we look at the evidence, what treatment might change and how it would fit into your life.',
    homeCtaHeading: 'Let’s talk about you.',
    homeCtaBody: 'Have a question before you book? Contact the clinic to arrange a consultation.',
    treatmentsHeading: 'Treatments for hair, scalp and skin',
    treatmentsSubline:
      'Calm, informed choices. Compare guides, durations and clinical evidence across every treatment.',
    scienceHeading: 'Beneath the surface',
    scienceSubline:
      'Explore a treatment step by step. A diagram shows how a process may work. Clinical studies help us understand what difference it might make.',
    pricingHeading: 'Treatment prices and packages',
    pricingSubline:
      'Provisional prices in pounds. Package prices show the total for all visits. Choose a price to see times.',
    aboutHeading: 'Start with a conversation',
    aboutSubline:
      'You may already have a treatment in mind. You may simply have noticed a change in your skin or hair and want to understand it.',
  },
}

export type CopyComparisonItem = {
  area: string
  original: string
  humanised: string
  reason: string
}

export const COPY_COMPARISONS: CopyComparisonItem[] = [
  {
    area: 'Homepage subline',
    original: 'The science of renewal.',
    humanised: 'Hair, scalp and skin treatments in a pharmacist-led clinic.',
    reason: 'Tells a first-time Google visitor what PharmaRegen actually offers within two seconds.',
  },
  {
    area: 'Homepage welcome',
    original: 'Your skin. Your hair. Your individuality.',
    humanised: 'Start with a clear conversation.',
    reason: 'Replaces abstract triad slogan with a concrete, reassuring patient expectation.',
  },
  {
    area: 'Treatments eyebrow',
    original: '— PHARMAREGEN TREATMENTS',
    humanised: '(Removed — heading stands on its own)',
    reason: 'Eliminates generic uppercase dashed eyebrow clutter.',
  },
  {
    area: 'Treatments subline',
    original: 'Calm, informed choices.',
    humanised: 'Seven treatments across hair, scalp and skin care. Check what each appointment involves, read the evidence and see provisional prices up front.',
    reason: 'Replaces polished slogan with what a patient can actually do on the page.',
  },
  {
    area: 'Science heading',
    original: 'Beneath the surface',
    humanised: 'How each treatment works',
    reason: 'Direct, plain-English phrasing with clear information scent.',
  },
  {
    area: 'Pricing heading',
    original: 'Treatment prices and packages',
    humanised: 'Treatment prices',
    reason: 'Shorter and avoids implying packages are expected; single sessions stay front and centre.',
  },
  {
    area: 'About opening',
    original: 'Start with a conversation',
    humanised: 'Hi, I’m Zain, the founder of PharmaRegen.',
    reason: 'Personal, first-person pharmacist introduction instead of anonymous clinic boilerplate.',
  },
]

export const CONCERN_GROUPS = [
  {
    id: 'thinning',
    label: 'Thinning hair',
    note: 'Check what your GP should rule out first, then compare clinic options.',
    ids: ['prp', 'pn', 'exosomes'] as TreatmentId[],
  },
  {
    id: 'scalp',
    label: 'Scalp buildup or dryness',
    note: 'A scalp facial focuses on cleansing and hydration rather than hair regrowth.',
    ids: ['keravive'] as TreatmentId[],
  },
  {
    id: 'texture',
    label: 'Skin texture & scarring',
    note: 'Compare appointment steps, recovery time and single or course costs.',
    ids: ['skinpen'] as TreatmentId[],
  },
  {
    id: 'hydration',
    label: 'Dull or dehydrated skin',
    note: 'See exactly what’s included in Standard versus Platinum before choosing.',
    ids: ['standard', 'platinum'] as TreatmentId[],
  },
]

export const SCIENCE_LAYERS: Record<
  TreatmentId,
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

export const FOUNDER_DRAFT = {
  greeting: 'Hi, I’m Zain, the founder of PharmaRegen.',
  titlePending: 'Founder & Pharmacist · Independent Prescribing annotation pending live GPhC verification',
  draftNotice:
    'Proposed founder draft — Zain Ghaffar must review, edit the bracketed prompts and verify live GPhC register status before publication.',
  sections: [
    {
      heading: 'Who I am',
      body: 'I’m a registered pharmacist and the founder of PharmaRegen. Public records link me with an MPharm from the University of Sunderland and an Independent Prescribing certificate from the University of Birmingham — both status details and my live GPhC annotation will be linked directly here once verified on the register.',
    },
    {
      heading: 'Why I started PharmaRegen',
      body: '[Draft prompt for Zain: add two or three natural sentences in your own words about what made you start PharmaRegen and what you wanted patients to find here.]',
      isPrompt: true,
    },
    {
      heading: 'How I approach treatments',
      body: 'Good care starts with listening properly and being straight about what the evidence shows. A diagram or marketing claim never guarantees a result. If a treatment isn’t suitable — or if you’d be better off checking in with your GP first — I’ll tell you plainly.',
    },
    {
      heading: 'What I want you to experience',
      body: 'Calm appointments, upfront prices and zero pressure to buy a course. Booking a consultation just gives you time to ask questions, check side effects and decide in your own time.',
    },
    {
      heading: 'My vision for PharmaRegen',
      body: '[Draft prompt for Zain: share your own aims for the clinic over the next few years.]',
      isPrompt: true,
    },
    {
      heading: 'What to expect when we meet',
      body: 'We’ll go through what you’ve noticed, your health history and any medicines you take. You’ll leave with a clear picture of likely benefits, risks, costs and alternatives — including doing nothing — before choosing whether to go ahead.',
    },
  ],
  credentials: [
    { label: 'Name', value: 'Zain Ghaffar (confirm exact register spelling)', status: 'Pending confirmation' },
    { label: 'Role', value: 'Founder of PharmaRegen', status: 'Confirmed by owner' },
    { label: 'Degree', value: 'MPharm, University of Sunderland (public record)', status: 'Pending confirmation' },
    { label: 'GPhC registration', value: 'No. 2233230 cited publicly — live register check required', status: 'Verification pending' },
    { label: 'Independent Prescribing', value: 'University of Birmingham certificate cited — live GPhC annotation required', status: 'Verification pending' },
  ],
}
