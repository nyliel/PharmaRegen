import type { DesignId, TreatmentId } from '../treatments-lab/config'

export type TreatmentsConceptId = 'original' | 'T1' | 'T2' | 'T3' | 'T4' | 'T5' | 'T6'
export type ScienceConceptId = 'original' | 'S1' | 'S2' | 'S3' | 'S4' | 'S5'
export type PricingConceptId = 'original' | 'P1' | 'P2' | 'P3' | 'P4'
export type AboutConceptId = 'original' | 'A1' | 'A2' | 'A3' | 'A4'
export type HomepageConceptId = 'original' | 'H1' | 'H2' | 'H3'

export type BackgroundId = 'liquid-glass' | 'biomorphic' | 'atmospheric' | 'signature'
export type GlassMaterialId = 'refined-lit' | 'frosted-crystal' | 'soft-organic' | 'architectural'
export type FooterMode = 'seamless-wave' | 'legacy-seam'
export type NavMode = 'optimised' | 'legacy'
export type CopyMode = 'humanised' | 'original'

export type PreviewRoute =
  | '/'
  | '/treatments'
  | '/science'
  | '/pricing'
  | '/about'
  | '/booking'
  | `/treatments/${TreatmentId}`

export type StudioConfig = {
  homepage: HomepageConceptId
  treatments: TreatmentsConceptId
  science: ScienceConceptId
  pricing: PricingConceptId
  about: AboutConceptId
  background: BackgroundId
  glassMaterial: GlassMaterialId
  footerMode: FooterMode
  navMode: NavMode
  copyMode: CopyMode
  motion: boolean
  images: Record<TreatmentId, DesignId>
}

export const STORAGE_KEY = 'pr-ux-studio-v2'

export const DEFAULT_IMAGES: Record<TreatmentId, DesignId> = {
  prp: 'C',
  pn: 'F',
  exosomes: 'C',
  keravive: 'F',
  skinpen: 'A',
  standard: 'C',
  platinum: 'J',
}

export const RECOMMENDED_CONFIG: StudioConfig = {
  homepage: 'H1',
  treatments: 'T3',
  science: 'S3',
  pricing: 'P4',
  about: 'original',
  background: 'atmospheric',
  glassMaterial: 'refined-lit',
  footerMode: 'seamless-wave',
  navMode: 'optimised',
  copyMode: 'humanised',
  motion: true,
  images: { ...DEFAULT_IMAGES },
}

export type ConceptMeta<T extends string> = {
  id: T
  shortName: string
  name: string
  summary: string
  strengths: string[]
  tradeoffs: string[]
}

export const TREATMENTS_CONCEPTS: ConceptMeta<TreatmentsConceptId>[] = [
  {
    id: 'original',
    shortName: 'Original',
    name: 'Existing Treatments Page',
    summary: 'Preserved baseline fallback page with plain background and 3-column grid.',
    strengths: ['Familiar and lightweight', 'Exact production reference'],
    tradeoffs: ['Plain background feels disconnected from homepage', 'Search bar adds friction for 7 items'],
  },
  {
    id: 'T1',
    shortName: 'T1 Glass',
    name: 'Refined Liquid Glass',
    summary: 'Evolved favourite Design C with restrained glass hierarchy, clean horizontal desktop cards and seamless footer blending.',
    strengths: ['Calm, luxurious glass depth', 'Inline quick-read details before leaving page', 'Fixes Design C footer seam'],
    tradeoffs: ['Slightly taller than T4 compact rows'],
  },
  {
    id: 'T2',
    shortName: 'T2 Biomorphic',
    name: 'Liquid Glass × Biomorphic',
    summary: 'Translucent cards framed by soft asymmetric organic masks over a gentle sage-aqua contour backdrop.',
    strengths: ['Warm, approachable scientific tone', 'Distinct from generic box grids'],
    tradeoffs: ['Curved crops trim outer image corners slightly'],
  },
  {
    id: 'T3',
    shortName: 'T3 Atmospheric',
    name: 'Liquid Glass × Atmospheric',
    summary: 'Design I serene atmospheric washes paired with compact horizontal glass bands for faster discovery.',
    strengths: ['~45% less vertical scroll than Design I', 'Effortless blend into animated cellular footer'],
    tradeoffs: ['Images sit slightly smaller beside text on desktop'],
  },
  {
    id: 'T4',
    shortName: 'T4 Compact',
    name: 'Compact Clinical Luxury',
    summary: 'Scan-first clinical layout with inline single/3/6-session prices, durations and quick-compare toggles.',
    strengths: ['Fastest price & option comparison', 'Least scrolling on desktop and tablet'],
    tradeoffs: ['Imagery plays a supporting rather than hero role'],
  },
  {
    id: 'T5',
    shortName: 'T5 Discovery',
    name: 'Patient-Led Discovery',
    summary: 'Non-diagnostic concern entry (thinning hair, scalp care, skin texture, hydration) with all 7 treatments always visible below.',
    strengths: ['Zero medical jargon required to start', 'Never forces a quiz or auto-recommends'],
    tradeoffs: ['Adds one compact concern row above the full list'],
  },
  {
    id: 'T6',
    shortName: 'T6 Signature',
    name: 'Signature Hybrid',
    summary: 'Curated Hair & Skin chapters uniting Liquid Glass surfaces, organic curves, atmospheric depth and direct Science/Pricing links.',
    strengths: ['Strongest overall PharmaRegen brand continuity', 'Balances imagery, clarity and scannability'],
    tradeoffs: ['Rich composition benefits most from full viewport width'],
  },
]

export const SCIENCE_CONCEPTS: ConceptMeta<ScienceConceptId>[] = [
  {
    id: 'original',
    shortName: 'Original',
    name: 'Existing Science Page',
    summary: 'Preserved baseline dropdown selector with existing anatomical diagram.',
    strengths: ['Simple single-column reading'],
    tradeoffs: ['Dense text block without layered disclosure', 'No magnifier or direct pricing link'],
  },
  {
    id: 'S1',
    shortName: 'S1 Glass',
    name: 'Liquid Glass Clinical Explorer',
    summary: 'Frosted treatment switcher rail, luminous glass diagram stage and tabbed 3-layer explanation panel.',
    strengths: ['Clear visual hierarchy', 'Easy switching across all 7 treatments'],
    tradeoffs: ['Tabs hide secondary layers until clicked'],
  },
  {
    id: 'S2',
    shortName: 'S2 Journey',
    name: 'Interactive Treatment Journey',
    summary: 'Step-by-step narrative with progress indicator, prev/next treatment controls and appointment takeaways.',
    strengths: ['Ideal for first-time patients reading carefully', 'Connects science to what happens in clinic'],
    tradeoffs: ['Takes more clicks to jump straight to references'],
  },
  {
    id: 'S3',
    shortName: 'S3 Biomorphic',
    name: 'Biomorphic Science',
    summary: 'Soft organic backdrop and curved specimen frame surrounding the existing animated clinical SVG.',
    strengths: ['Calm, reassuring clinical aesthetic', 'Strongest visual harmony with T2'],
    tradeoffs: ['Slightly softer framing than clinical workbench S4'],
  },
  {
    id: 'S4',
    shortName: 'S4 Compact',
    name: 'Compact Evidence Explorer',
    summary: 'Above-the-fold split workbench: diagram left, 3-layer accordions and primary references right.',
    strengths: ['Minimal scrolling', 'Fastest route to evidence & limitations'],
    tradeoffs: ['Higher information density on smaller laptops'],
  },
  {
    id: 'S5',
    shortName: 'S5 Signature',
    name: 'Signature Science Experience',
    summary: 'Atmospheric stage with zoom magnifier, glossary chips, explicit mechanism-vs-outcome panel and onward links.',
    strengths: ['Clearest ethical distinction between animation & proof', 'Best overall educational flow'],
    tradeoffs: ['Slightly taller than S4 compact workbench'],
  },
]

export const PRICING_CONCEPTS: ConceptMeta<PricingConceptId>[] = [
  {
    id: 'original',
    shortName: 'Original',
    name: 'Existing Pricing Page',
    summary: 'Preserved baseline flat table on plain Daybreak background.',
    strengths: ['Simple, direct numbers'],
    tradeoffs: ['No hair/skin grouping', 'Disconnected visually from Liquid Glass pages'],
  },
  {
    id: 'P1',
    shortName: 'P1 Glass',
    name: 'Liquid Glass Pricing',
    summary: 'Two translucent glass ledgers grouped by Hair & scalp and Skin & face with clear per-session labels.',
    strengths: ['Instant category clarity', 'Clean visual pairing with T1 & H2'],
    tradeoffs: ['Two grouped tables scroll slightly further on phone'],
  },
  {
    id: 'P2',
    shortName: 'P2 Biomorphic',
    name: 'Biomorphic Pricing',
    summary: 'Soft curved cards grouped by concern with included consultation notes and zero retail hype.',
    strengths: ['Approachable for first-time patients', 'Clear separation of Exosomes info-only status'],
    tradeoffs: ['Less compact for fast row-to-row scanning'],
  },
  {
    id: 'P3',
    shortName: 'P3 Compact',
    name: 'Compact Transparent Pricing',
    summary: 'Single-screen scannable comparison matrix with inline category filter and upfront policy summary.',
    strengths: ['Fastest price comparison on desktop', 'Zero decorative clutter'],
    tradeoffs: ['Functional tone rather than editorial warmth'],
  },
  {
    id: 'P4',
    shortName: 'P4 Signature',
    name: 'Signature Hybrid Pricing',
    summary: 'Atmospheric header, grouped Liquid Glass ledger and honest "Before you book" policy panel.',
    strengths: ['Balances clarity, reassurance and luxury', 'Strongest cross-links to Science & Guides'],
    tradeoffs: ['Policy panel sits cleanly below prices on mobile'],
  },
]

export const ABOUT_CONCEPTS: ConceptMeta<AboutConceptId>[] = [
  {
    id: 'original',
    shortName: 'Original',
    name: 'Existing About Page',
    summary: 'Preserved baseline generic clinic overview without founder introduction.',
    strengths: ['Concise placeholder'],
    tradeoffs: ['Doesn’t show who is behind PharmaRegen'],
  },
  {
    id: 'A1',
    shortName: 'A1 Founder',
    name: 'Personal Founder Introduction',
    summary: 'Warm 2-column introduction centred on Zain Ghaffar’s portrait placeholder and first-person welcome.',
    strengths: ['Human, approachable opening', 'Balanced composition ready for real portrait'],
    tradeoffs: ['Requires Zain’s answers to finish two bracketed prompts'],
  },
  {
    id: 'A2',
    shortName: 'A2 Letter',
    name: 'Premium Founder Letter',
    summary: 'Calm, editorial founder letter on a single glass sheet with animated typographic wordmark sign-off.',
    strengths: ['Distinctive, memorable and unhurried', 'Highest perceived authenticity'],
    tradeoffs: ['Less visual rhythm for fast skimmers'],
  },
  {
    id: 'A3',
    shortName: 'A3 Credibility',
    name: 'Clinical Credibility',
    summary: 'Foregrounds verified vs pending credentials framework, clinical philosophy and consultation standards.',
    strengths: ['Directly answers sceptical patients’ questions', 'Honest GPhC verification placeholders'],
    tradeoffs: ['More structured than letter concept A2'],
  },
  {
    id: 'A4',
    shortName: 'A4 Signature',
    name: 'Signature Founder Experience',
    summary: 'Liquid Glass × Biomorphic synthesis pairing portrait frame, personal story, standards and typographic sign-off.',
    strengths: ['Strongest tie-in with wider design system', 'Clear onward path to consultation'],
    tradeoffs: ['Fullest layout of the four About options'],
  },
]

export const HOMEPAGE_CONCEPTS: ConceptMeta<HomepageConceptId>[] = [
  {
    id: 'original',
    shortName: 'Original',
    name: 'Unchanged Homepage (Bloom)',
    summary: 'Current live landing page with ChampagneHorizon, TurningLeaf and Hair/Skin cards.',
    strengths: ['Strongest existing visual identity'],
    tradeoffs: ['Laggy navbar, visible footer seam, flatter inner blocks'],
  },
  {
    id: 'H1',
    shortName: 'H1 Harmonise',
    name: 'Minimal Harmonisation',
    summary: 'Preserves existing homepage verbatim while adding optimised navbar, seamless footer and humanised headings.',
    strengths: ['Lowest risk, keeps 100% of current homepage feel', 'Immediate speed & seam improvements'],
    tradeoffs: ['Lower glass continuity with redesigned inner pages'],
  },
  {
    id: 'H2',
    shortName: 'H2 Liquid Glass',
    name: 'Liquid Glass Evolution',
    summary: 'Keeps iconic hero and Hair/Skin cards while elevating Research, Finder, Journey and FAQ into refined glass surfaces.',
    strengths: ['Best balance of continuity and upgrade', 'Feels cohesive across all routes'],
    tradeoffs: ['Subtle polish rather than dramatic overhaul'],
  },
  {
    id: 'H3',
    shortName: 'H3 Signature',
    name: 'Signature Hybrid',
    summary: 'Adds selected treatment imagery previews and a concise founder trust strip introducing Zain Ghaffar.',
    strengths: ['Strongest trust & brand storytelling from the first visit'],
    tradeoffs: ['Depends on Zain approving founder copy & portrait'],
  },
]

export const BACKGROUNDS: { id: BackgroundId; label: string; note: string }[] = [
  { id: 'liquid-glass', label: 'Liquid Glass', note: 'Luminous aqua-petrol horizon wash' },
  { id: 'biomorphic', label: 'Biomorphic', note: 'Soft layered sage-mint organic contours' },
  { id: 'atmospheric', label: 'Atmospheric', note: 'Serene airy mist transitioning smoothly into petrol' },
  { id: 'signature', label: 'Signature Hybrid', note: 'Balanced Daybreak, muted aqua and soft petrol depth' },
]

export const GLASS_MATERIALS: { id: GlassMaterialId; label: string; note: string }[] = [
  { id: 'refined-lit', label: 'Refined Lit', note: 'Specular hairline rim with crisp legibility' },
  { id: 'frosted-crystal', label: 'Frosted Crystal', note: 'Slightly cooler satin translucency' },
  { id: 'soft-organic', label: 'Soft Organic', note: 'Warmer daybreak tint with softer radii' },
  { id: 'architectural', label: 'Architectural', note: 'Defined crisp borders & structured corners' },
]

export function loadStudioConfig(): StudioConfig {
  try {
    const q = new URLSearchParams(window.location.search)
    const raw = localStorage.getItem(STORAGE_KEY)
    const saved = raw ? (JSON.parse(raw) as Partial<StudioConfig>) : {}
    return {
      ...RECOMMENDED_CONFIG,
      ...saved,
      homepage: (q.get('h') as HomepageConceptId) || saved.homepage || RECOMMENDED_CONFIG.homepage,
      treatments: (q.get('t') as TreatmentsConceptId) || saved.treatments || RECOMMENDED_CONFIG.treatments,
      science: (q.get('s') as ScienceConceptId) || saved.science || RECOMMENDED_CONFIG.science,
      pricing: (q.get('p') as PricingConceptId) || saved.pricing || RECOMMENDED_CONFIG.pricing,
      about: (q.get('a') as AboutConceptId) || saved.about || RECOMMENDED_CONFIG.about,
      background: (q.get('bg') as BackgroundId) || saved.background || RECOMMENDED_CONFIG.background,
      glassMaterial: (q.get('gm') as GlassMaterialId) || saved.glassMaterial || RECOMMENDED_CONFIG.glassMaterial,
      footerMode: (q.get('fm') as FooterMode) || saved.footerMode || RECOMMENDED_CONFIG.footerMode,
      navMode: (q.get('nm') as NavMode) || saved.navMode || RECOMMENDED_CONFIG.navMode,
      copyMode: (q.get('cm') as CopyMode) || saved.copyMode || RECOMMENDED_CONFIG.copyMode,
      images: { ...DEFAULT_IMAGES, ...(saved.images || {}) },
    }
  } catch {
    return { ...RECOMMENDED_CONFIG, images: { ...DEFAULT_IMAGES } }
  }
}

export function saveStudioConfig(cfg: StudioConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg))
  } catch {
    // Private browsing or storage quota fallback
  }
}

export function configToQuery(cfg: StudioConfig): string {
  const q = new URLSearchParams()
  q.set('h', cfg.homepage)
  q.set('t', cfg.treatments)
  q.set('s', cfg.science)
  q.set('p', cfg.pricing)
  q.set('a', cfg.about)
  q.set('bg', cfg.background)
  q.set('gm', cfg.glassMaterial)
  q.set('fm', cfg.footerMode)
  q.set('nm', cfg.navMode)
  q.set('cm', cfg.copyMode)
  return q.toString()
}
