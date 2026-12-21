export type AboutZId = 'original' | 'Z1' | 'Z2' | 'Z3' | 'Z4' | 'Z5' | 'Z6' | 'Z7' | 'Z8'
export type CopyOpeningId = 'warm' | 'clinical' | 'editorial'
export type PortraitFrameId = 'mist' | 'arch' | 'monograph'
export type SignatureStyleId = 'italic' | 'reveal' | 'monogram' | 'minimal'

export const ABOUT_Z_CONCEPTS: {
  id: AboutZId
  short: string
  name: string
  summary: string
}[] = [
  { id: 'original', short: 'Original', name: 'Current Public About', summary: 'Existing live page kept unchanged until a new concept is approved.' },
  { id: 'Z1', short: 'Z1 Intro', name: 'The Personal Introduction', summary: 'Asymmetric full-width portrait stage with natural scale and intimate first-person narrative.' },
  { id: 'Z2', short: 'Z2 Letter', name: 'The Founder’s Letter', summary: 'Unboxed long-form editorial letter with marginalia notes and unhurried typographic cadence.' },
  { id: 'Z3', short: 'Z3 Story', name: 'The Founder Story', summary: 'Scroll-paced narrative chapters anchored beside a sticky portrait column (zero invented milestones).' },
  { id: 'Z4', short: 'Z4 Portrait', name: 'The Portrait Experience', summary: 'Monumental portrait composition with overlapping serif headline and asymmetric side columns.' },
  { id: 'Z5', short: 'Z5 Philosophy', name: 'The Clinical Philosophy', summary: 'Principle-led editorial spread foregrounding honest evidence, GP-first ethos and saying no.' },
  { id: 'Z6', short: 'Z6 Dialogue', name: 'The Conversation', summary: 'Natural Q&A dialogue answering what patients genuinely ask before booking — not a dull FAQ.' },
  { id: 'Z7', short: 'Z7 Atmospheric', name: 'Atmospheric Founder Experience', summary: 'Content breathing directly over Petrol/Daybreak biomorphic washes with sculptural portrait framing.' },
  { id: 'Z8', short: 'Z8 Signature', name: 'The Signature Founder Experience', summary: 'Editorial thesis, monumental portrait split, 3-principle manifesto, dialogue pullout and signature sign-off.' },
]

export const COPY_OPENINGS: Record<CopyOpeningId, { label: string; headline: string; lead: string }> = {
  warm: {
    label: 'Direct Warmth',
    headline: 'Hi, I’m Zain, the founder of PharmaRegen.',
    lead: 'I’m a pharmacist who wanted patients to have a calmer, more honest place to talk through hair, scalp and skin treatments — with clear prices and zero pressure to book a course.',
  },
  clinical: {
    label: 'Calm Clinical',
    headline: 'I’m Zain Ghaffar, pharmacist and founder of PharmaRegen.',
    lead: 'Good aesthetic care starts with a proper clinical conversation. Before we ever talk about a treatment plan, we look at what’s going on, what the evidence actually supports and whether waiting or seeing your GP makes more sense.',
  },
  editorial: {
    label: 'Quiet Editorial',
    headline: 'A calmer place to ask honest questions about your hair and skin.',
    lead: 'PharmaRegen was built around a simple idea: you shouldn’t have to decode medical jargon or sit through a sales pitch just to understand your options.',
  },
}

export const PORTRAIT_FRAMES: { id: PortraitFrameId; label: string; note: string }[] = [
  { id: 'mist', label: 'Architectural Mist', note: 'Soft petrol-to-daybreak gradient frame ready for a 4:5 portrait.' },
  { id: 'arch', label: 'Editorial Arch', note: 'Sculptural arched crop evoking calm architectural clinic interiors.' },
  { id: 'monograph', label: 'Monograph Frame', note: 'Crisp fine-line gallery mat with subtle caption rail.' },
]

export const SIGNATURE_STYLES: { id: SignatureStyleId; label: string }[] = [
  { id: 'italic', label: 'Italic Wordmark' },
  { id: 'reveal', label: 'Stroke Reveal' },
  { id: 'monogram', label: 'Monogram Sign-off' },
  { id: 'minimal', label: 'Minimal Clinical' },
]

export const PHILOSOPHY_PRINCIPLES = [
  {
    number: '01',
    title: 'Evidence before trends',
    body: 'If a treatment has limited human evidence or still needs product confirmation — like exosomes — we say so plainly instead of dressing it up with jargon.',
  },
  {
    number: '02',
    title: 'GP first when it matters',
    body: 'Hair thinning or sudden scalp changes can have underlying medical causes. Sometimes the right clinical advice is to speak with your GP before booking anything in clinic.',
  },
  {
    number: '03',
    title: 'No pressure to book a course',
    body: 'Every treatment has a single-session price. Booking a consultation simply gives you room to ask questions, check side effects and decide in your own time.',
  },
]

export const CONVERSATION_QA = [
  {
    q: 'Who is behind PharmaRegen?',
    a: 'I’m Zain Ghaffar, a pharmacist and the founder of PharmaRegen. I run the clinic around direct, honest consultations rather than rushed sales appointments.',
  },
  {
    q: 'What is your approach to treatment?',
    a: 'We start with what you’ve noticed and what you’re hoping for — never a menu pushed at you. If an option doesn’t fit, or if doing nothing is sensible, I’ll tell you straight.',
  },
  {
    q: 'What can I expect from a consultation?',
    a: 'We review your medical history, any medicines you take, realistic outcomes, possible side effects and exact costs upfront. You leave with clear notes and time to decide.',
  },
  {
    q: 'How do you decide whether a treatment is appropriate?',
    a: 'Every decision is based on a face-to-face clinical assessment, the strength of published evidence and your own comfort with risks, recovery time and ongoing care.',
  },
]

export const STORY_CHAPTERS = [
  {
    label: 'The starting point',
    heading: 'Clear answers should come before a booking.',
    body: 'Too many aesthetics websites hide prices behind enquiry forms or lean on technical language that makes patients feel out of their depth. PharmaRegen starts from the opposite habit: put the facts, limitations and prices in plain English.',
  },
  {
    label: 'The consultation room',
    heading: 'Unhurried space to think things through.',
    body: 'When you visit, we talk through what you’ve tried, what concerns you and what a realistic change looks like. There’s no countdown timer and no expectation that you say yes on the day.',
  },
  {
    label: 'Looking ahead',
    heading: 'Careful, evidence-led care that earns trust slowly.',
    body: 'Rather than chasing every new cosmetic trend, PharmaRegen focuses on a tight set of treatments with transparent guides, honest caveats and straightforward follow-up.',
  },
]

export const REFERENCE_BOARD = [
  { name: 'Dr. Barbara Sturm', cat: 'Molecular skincare', url: 'https://www.drsturm.com/about/', img: '/explorations/references/dr-barbara-sturm.webp', note: 'Founder scientific philosophy & calm tone' },
  { name: 'Aesop', cat: 'Editorial philosophy', url: 'https://www.aesop.com/uk/r/about/', img: '/explorations/references/aesop.webp', note: 'Unhurried typographic cadence & generous margins' },
  { name: 'The Ordinary / DECIEM', cat: 'Transparency', url: 'https://theordinary.com/en-gb/about-us.html', img: '/explorations/references/the-ordinary.webp', note: 'Plain-spoken honesty against industry opacity' },
  { name: 'Apple Leadership', cat: 'Portrait restraint', url: 'https://www.apple.com/uk/leadership/', img: '/explorations/references/apple-leadership.webp', note: 'Consistent portrait framing & zero badge clutter' },
  { name: 'Patagonia', cat: 'Founder letter', url: 'https://eu.patagonia.com/gb/en/ownership/', img: '/explorations/references/patagonia.webp', note: 'Direct first-person letter signals integrity' },
  { name: 'Dr David Jack', cat: 'UK doctor-led clinic', url: 'https://drdavidjack.com/pages/about-us', img: '/explorations/references/dr-david-jack.webp', note: 'Personal medical founder voice & calm imagery' },
  { name: 'FaceGym', cat: 'Founder-led studio', url: 'https://facegym.com/pages/our-story', img: '/explorations/references/facegym.jpg', note: 'Origin story anchored on one clear insight' },
  { name: 'Lanserhof', cat: 'Regenerative medicine', url: 'https://lanserhof.com/en/', img: '/explorations/references/lanserhof.jpg', note: 'Calm medical luxury without feeling sterile' },
  { name: 'Regents Park Aesthetics', cat: 'UK clinic', url: 'https://www.regentsparkaesthetics.co.uk/about/', img: '/explorations/references/regents-park.jpg', note: 'Clear accountability & clinical warmth' },
  { name: 'Dr Sophie Shotter', cat: 'UK aesthetic doctor', url: 'https://www.drsophieshotter.com/about/', img: '/explorations/references/dr-sophie-shotter.jpg', note: 'Approachable personal framing + credibility' },
  { name: 'SkinCeuticals UK', cat: 'Clinical skincare', url: 'https://www.skinceuticals.co.uk/', img: '/explorations/references/skinceuticals-root.jpg', note: 'Research-first hierarchy' },
  { name: 'Augustinus Bader', cat: 'Biomedical skincare', url: 'https://augustinusbader.com/uk/en/', img: '/explorations/references/augustinus-bader.jpg', note: 'Measured research provenance' },
  { name: '111SKIN', cat: 'Surgeon-founded', url: 'https://111skin.com/', img: '/explorations/references/111skin.jpg', note: 'Bridges clinical origin & patient language' },
  { name: 'Melanie Grant', cat: 'Luxury skin studio', url: 'https://www.melaniegrant.com/', img: '/explorations/references/melanie-grant.jpg', note: 'Quiet editorial pacing & visual restraint' },
  { name: 'Nothing', cat: 'Modern manifesto', url: 'https://nothing.tech/', img: '/explorations/references/nothing.jpg', note: 'Direct, modern anti-status-quo tone' },
  { name: 'Rejuvence Clinic', cat: 'UK clinic', url: 'https://rejuvenceclinic.co.uk/about-us/', img: '/explorations/references/rejuvence.jpg', note: 'Practitioner transparency upfront' },
  { name: 'Dr Ana Clinic', cat: 'UK clinic', url: 'https://www.drana.co.uk/about/', img: '/explorations/references/dr-ana.jpg', note: 'Warm conversational consultation framing' },
]
