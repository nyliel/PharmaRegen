export type DesignId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J'
export type TreatmentId = 'prp' | 'pn' | 'exosomes' | 'keravive' | 'skinpen' | 'standard' | 'platinum'

export const DESIGN_IDS: DesignId[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
export const TREATMENT_IDS: TreatmentId[] = ['prp', 'pn', 'exosomes', 'keravive', 'skinpen', 'standard', 'platinum']

export type DesignMeta = {
  id: DesignId
  name: string
  shortName: string
  tagline: string
  theme: 'light' | 'dark'
  layoutSummary: string
  backgroundSummary: string
  animationSummary: string
  artDirection: string
  strengths: string[]
  tradeoffs: string[]
}

export const DESIGNS: Record<DesignId, DesignMeta> = {
  A: {
    id: 'A',
    name: 'Clinical Biotech Minimalism',
    shortName: 'Biotech',
    tagline: 'Airy clinical clarity with spacious architectural cards',
    theme: 'light',
    layoutSummary: 'Editorial intro, segmented controls, generous 2-column grid with concise clinical tags',
    backgroundSummary: 'Alabaster-to-pale-mint diffused studio field with soft emerald zenith glow',
    animationSummary: 'Calm floating drift & soft specular sweep',
    artDirection: 'Frosted borosilicate glass & translucent teal hydrogel on alabaster/mint sweep',
    strengths: ['High clinical credibility and legibility', 'Scans effortlessly across desktop and mobile', 'Strong WCAG contrast throughout'],
    tradeoffs: ['More measured than editorial or bento concepts', 'Familiar 2-column rhythm']
  },
  B: {
    id: 'B',
    name: 'Immersive Bento Grid',
    shortName: 'Bento',
    tagline: 'Asymmetric 12-column editorial tiles anchored by flagship treatments',
    theme: 'light',
    layoutSummary: 'Asymmetric 12-column bento spanning featured PRP/Platinum tiles and inline compare module',
    backgroundSummary: 'Cool stone canvas with diagonal petrol-and-aqua ambient caustic bands',
    animationSummary: 'Diagonal caustic shimmer with tactile subtle scale depth',
    artDirection: 'Edge-to-edge macro sculptural 3D forms with diagonal caustic light shafts',
    strengths: ['Immediate visual hierarchy and modern energy', 'Strong storytelling without excess vertical scroll', 'Great contrast between featured and secondary treatments'],
    tradeoffs: ['Dense bento crops require well-framed imagery', 'Reorder shifts on smaller screens']
  },
  C: {
    id: 'C',
    name: 'Liquid Glass',
    shortName: 'Liquid Glass',
    tagline: 'Frosted refractive panels suspended over luminous aqua-petrol depth',
    theme: 'light',
    layoutSummary: 'Floating frosted filter dock with staggered horizontal glass cards & expandable clinical quick-view',
    backgroundSummary: 'Rich layered aqua-to-petrol radial horizon behind clean translucent surfaces',
    animationSummary: 'Soft refractive sheen glide & buoyant vertical suspension',
    artDirection: 'Ultra-clear optical crystal, luminous aqua/mint refraction, floating liquid lenses',
    strengths: ['Feels unmistakably Apple/visionOS-inspired', 'Expands clinical summaries inline before navigating', 'Honours elevation-based frosted blur budget'],
    tradeoffs: ['Translucent chrome needs careful contrast checking', 'Slightly softer edges than clinical lab mode']
  },
  D: {
    id: 'D',
    name: 'Luxury Editorial',
    shortName: 'Editorial',
    tagline: 'Oversized display typography and alternating numbered chapters',
    theme: 'light',
    layoutSummary: 'Alternating 58/42 image-and-copy chapters numbered 01–07 with generous gallery pacing',
    backgroundSummary: 'Warm stone parchment washed by muted forest-petrol side light gradients',
    animationSummary: 'Slow cinematic reveal & subtle horizontal drift on pointer',
    artDirection: 'Gallery-lit sculptural still life, raking side light, matte porcelain & blown glass',
    strengths: ['Highest perceived luxury and calm confidence', 'Every treatment receives bespoke editorial focus', 'Excellent for patient reading and consideration'],
    tradeoffs: ['Longer page height than grid or lab views', 'Users comparing prices side by side scroll further']
  },
  E: {
    id: 'E',
    name: 'Dark Emerald',
    shortName: 'Dark Emerald',
    tagline: 'Deep obsidian-emerald sanctuary with luminous rim-lit imagery',
    theme: 'dark',
    layoutSummary: 'Illuminated Hair and Skin chapters with rim-lit glass cards on deep emerald ground',
    backgroundSummary: 'Deep #0F1F1D obsidian-emerald field with subtle petrol/aqua zenith pools',
    animationSummary: 'Slow bioluminescent pulse & gentle depth parallax',
    artDirection: 'Bioluminescent translucent forms in velvety obsidian-emerald with mint rim light',
    strengths: ['Dramatic, unforgettable differentiation from competitors', 'Makes translucent mint/aqua visuals glow effortlessly', 'Maintains crisp >= 10:1 light-on-dark typography'],
    tradeoffs: ['Distinct shift from the light landing-page top corners', 'May feel bolder than traditional UK medical clinics expect']
  },
  F: {
    id: 'F',
    name: 'Organic Biomorphic',
    shortName: 'Biomorphic',
    tagline: 'Soft curved frames, staggered rhythm and fluid botanical-science forms',
    theme: 'light',
    layoutSummary: 'Staggered two-column organic wave layout with arch/pill image masks and rounded pricing chips',
    backgroundSummary: 'Soft layered sage-mint, daybreak aqua and pearl fluid contour fields',
    animationSummary: 'Breathing organic drift & slow undulating SVG overlays',
    artDirection: 'Fluid biomorphic membranes and silky organic curves in mint-to-teal gradients',
    strengths: ['Warmest and most approachable scientific direction', 'Avoids boxy grid fatigue completely', 'Echoes hair/skin renewal subtly without cliché leaves'],
    tradeoffs: ['Soft organic masks slightly crop wide landscape edges', 'Less rigid for quick tabular scanning']
  },
  G: {
    id: 'G',
    name: 'Immersive Treatment Gallery',
    shortName: 'Gallery',
    tagline: 'Exhibition spotlight stage with interactive visual filmstrip',
    theme: 'light',
    layoutSummary: 'Full-width Spotlight Stage driven by interactive treatment filmstrip + exhibition index',
    backgroundSummary: 'Gallery alabaster with wide calm petrol-horizon pedestal glow',
    animationSummary: 'Cross-dissolve exhibition transitions & smooth lens parallax',
    artDirection: 'Wide cinematic macro depth-of-field compositions with layered spatial planes',
    strengths: ['Imagery takes true centre stage above the fold', 'Zero scroll needed to preview every treatment in full scale', 'Ideal for patients exploring visually first'],
    tradeoffs: ['Requires clicking/arrowing through the filmstrip to inspect details', 'Secondary index below repeats treatment list']
  },
  H: {
    id: 'H',
    name: 'Modern Scientific Laboratory',
    shortName: 'Science Lab',
    tagline: 'Structured specimen dossier with precision metadata and pricing matrix',
    theme: 'light',
    layoutSummary: 'Clinical dossier header + numbered PR-01..PR-07 rows with duration, 1/3/6 pricing columns & optical frames',
    backgroundSummary: 'Crisp platinum-stone wash with restrained collimated teal coordinate glow',
    animationSummary: 'Micro-grid optical shimmer & crisp mechanical hover settle',
    artDirection: 'Precision optical-microscopy crystalline glass microstructures on platinum-stone',
    strengths: ['Fastest way to compare prices, durations, and suitability', 'Signals pharmacist-led clinical rigour immediately', 'Zero wasted space; works seamlessly for booking intent'],
    tradeoffs: ['More structured and utilitarian than emotional galleries', 'Smaller per-row image footprint on desktop']
  },
  I: {
    id: 'I',
    name: 'Atmospheric Minimalism',
    shortName: 'Atmospheric',
    tagline: 'Expansive diffused light fields and quiet borderless compositions',
    theme: 'light',
    layoutSummary: 'Quiet horizon opening followed by spacious borderless two-part compositions with hairline rules',
    backgroundSummary: 'Ultra-wide soft diffused mist shifting gradually from pearl to pale mint to petrol',
    animationSummary: 'Whisper-slow ambient float & soft radial mist drift',
    artDirection: 'Ethereal soft-focus translucent silhouettes emerging from pale mint & stone mist',
    strengths: ['Calmest, most refined breathing room of all ten concepts', 'Effortlessly premium without heavy UI chrome', 'Blends naturally with the minimalist landing page'],
    tradeoffs: ['Subtle borders rely on spacing for grouping', 'Less overtly energetic than Bento or Gallery']
  },
  J: {
    id: 'J',
    name: 'Signature Brand Experience',
    shortName: 'Signature',
    tagline: 'Direct continuation of the PharmaRegen Trace Lab horizon & dual-ribbon language',
    theme: 'light',
    layoutSummary: 'Petrol/Daybreak horizon intro with Trace Lab ribbon watermark, Hair/Skin portals, featured anchor & curated rows',
    backgroundSummary: 'Authoritative PharmaRegen radial Petrol/Daybreak horizon transitioning into airy stone & barrier footer',
    animationSummary: 'Synchronized ribbon-ease settle, gentle water/strand motion & fine-pointer parallax',
    artDirection: 'Dual flowing translucent glass ribbons echoing the Trace Lab mark in Petrol/Daybreak light',
    strengths: ['Strongest seamless continuity from the landing page', 'Unmistakably bespoke to PharmaRegen’s Trace Lab identity', 'Balances atmospheric spectacle with fast clinical discovery'],
    tradeoffs: ['Taller opening horizon before the first individual card', 'Closely mirrors landing-page drama rather than quiet catalog']
  }
}

export const TREATMENT_DIRECTION: Record<TreatmentId, { code: string; label: string; direction: string }> = {
  prp: {
    code: 'PR-01',
    label: 'Platelet-rich plasma (PRP)',
    direction: 'Translucent fluid plasma-inspired structures, suspended organic cellular discs & drifting micro-particles.'
  },
  pn: {
    code: 'PR-02',
    label: 'Polynucleotide hair treatment',
    direction: 'Intertwined translucent molecular ribbons, flowing nucleotide-inspired strands & organic geometry.'
  },
  exosomes: {
    code: 'PR-03',
    label: 'Exosomes with microneedling',
    direction: 'Microscopic translucent double-membrane vesicle spheres, layered glass shells & suspended particles.'
  },
  keravive: {
    code: 'PR-04',
    label: 'HydraFacial Keravive',
    direction: 'Flowing silky hair-like fibres, delicate organic strands & calm scalp-inspired fluid movement.'
  },
  skinpen: {
    code: 'PR-05',
    label: 'Facial microneedling with SkinPen',
    direction: 'Abstract layered dermal-inspired glass surfaces, fine geometric microchannels & precision refraction.'
  },
  standard: {
    code: 'PR-06',
    label: 'HydraFacial Standard',
    direction: 'Translucent pure water droplets, smooth liquid surface waves & soft aqua hydration ripples.'
  },
  platinum: {
    code: 'PR-07',
    label: 'HydraFacial Platinum',
    direction: 'Layered pearlescent liquid structures, refined platinum-silver highlights & intricate fluid sculpture.'
  }
}

export type CompositionConfig = {
  layout: DesignId
  background: DesignId
  animation: DesignId
  images: Record<TreatmentId, DesignId>
  animationsEnabled: boolean
}

export function presetFor(id: DesignId, animationsEnabled = true): CompositionConfig {
  return {
    layout: id,
    background: id,
    animation: id,
    images: {
      prp: id,
      pn: id,
      exosomes: id,
      keravive: id,
      skinpen: id,
      standard: id,
      platinum: id
    },
    animationsEnabled
  }
}

export const AI_GENERATED_SLOTS = new Set([
  'A-prp', 'A-pn', 'A-keravive',
  'B-prp', 'B-pn', 'B-exosomes',
  'C-prp', 'C-pn',
  'D-prp', 'D-pn', 'D-exosomes',
  'E-prp', 'E-pn', 'E-exosomes'
])

export function assetSource(design: DesignId, treatment: TreatmentId): 'ai' | 'procedural' {
  return AI_GENERATED_SLOTS.has(`${design}-${treatment}`) ? 'ai' : 'procedural'
}

export function imageUrl(design: DesignId, treatment: TreatmentId) {
  return `/explorations/treatments/${design}/${treatment}.webp`
}

export function isDesignId(v: string | null | undefined): v is DesignId {
  return !!v && DESIGN_IDS.includes(v as DesignId)
}

export function encodeConfig(config: CompositionConfig): string {
  const p = new URLSearchParams()
  p.set('layout', config.layout)
  p.set('bg', config.background)
  p.set('anim', config.animation)
  p.set('motion', config.animationsEnabled ? '1' : '0')
  p.set('imgs', TREATMENT_IDS.map(t => config.images[t]).join(''))
  return p.toString()
}

export function decodeConfig(search: string, fallback: DesignId = 'A'): CompositionConfig {
  const p = new URLSearchParams(search)
  const rawLayout = p.get('layout')
  const rawBg = p.get('bg')
  const rawAnim = p.get('anim')
  const layout: DesignId = isDesignId(rawLayout) ? rawLayout : fallback
  const background: DesignId = isDesignId(rawBg) ? rawBg : layout
  const animation: DesignId = isDesignId(rawAnim) ? rawAnim : layout
  const animationsEnabled = p.get('motion') !== '0'
  const rawImgs = p.get('imgs') || ''
  const images = {} as Record<TreatmentId, DesignId>
  TREATMENT_IDS.forEach((t, i) => {
    const ch = rawImgs[i]
    images[t] = isDesignId(ch) ? ch : layout
  })
  return { layout, background, animation, images, animationsEnabled }
}

const STORAGE_KEY = 'pr-treatments-lab'

export function loadSavedConfig(): CompositionConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return presetFor('J')
    const parsed = JSON.parse(raw) as Partial<CompositionConfig>
    const layout = isDesignId(parsed.layout) ? parsed.layout : 'J'
    const base = presetFor(layout, parsed.animationsEnabled !== false)
    if (isDesignId(parsed.background)) base.background = parsed.background
    if (isDesignId(parsed.animation)) base.animation = parsed.animation
    if (parsed.images && typeof parsed.images === 'object') {
      for (const t of TREATMENT_IDS) {
        if (isDesignId(parsed.images[t])) base.images[t] = parsed.images[t]
      }
    }
    return base
  } catch {
    return presetFor('J')
  }
}

export function saveConfig(config: CompositionConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
  } catch {
    /* Storage optional */
  }
}

export function preselectBooking(t: string, n: string) {
  return () => {
    try {
      sessionStorage.setItem('pr-choice', JSON.stringify({ t, n }))
    } catch {
      /* Booking still offers manual selection */
    }
  }
}
