type Source = { title: string; url: string }
export type Treatment = {
  intro: string
  experience: string
  benefits: string
  evidence: string
  risks: string
  recovery: string
  suitability: string
  sources: Source[]
}

const paper = (id: number, title: string): Source => ({ title, url: 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/' })
const micro = { title: 'FDA · Microneedling risks and combinations (US)', url: 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices' }
const syndeo = { title: 'Hydrafacial · Syndeo instructions, p. 4', url: 'https://assets.contentstack.io/v3/assets/blt504d36ed00347088/bltb525dd6a28b8f44f/6467cea26bb6f7508ae86f6c/PN_1900104-D_Syndeo_IFU_English%28en%29.pdf#page=4' }
const facial = {
  risks: 'Skin may feel tight or irritated and can look red. A reaction to a serum is possible.',
  recovery: 'Irritation often settles within a few days. Seek medical advice if it gets worse.',
  suitability: 'Wait for an active infection, open sore or sunburn to heal. Mention acne, allergies, autoimmune conditions, pregnancy, breastfeeding and recent procedures before considering a facial.',
  sources: [
    { title: 'Hydrafacial · Treatment options', url: 'https://www.hydrafacial.com/pages/the-treatment' },
    paper(19146604, 'Hydradermabrasion · Small controlled trial'),
    paper(36569524, 'Clarifying protocol · Open study'),
    syndeo
  ]
}

export const treatments: Record<string, Treatment> = {
  prp: {
    intro: 'A clinician takes a small sample of your blood and separates out plasma rich in platelets. Researchers are studying how signals from those platelets might affect hair follicles.',
    experience: 'After the blood draw, the clinician prepares the plasma and gives a series of small scalp injections. These can sting.',
    benefits: 'Some people with pattern hair loss may see an increase in the number of hairs in a given area. We know less about changes in the thickness of each hair.',
    evidence: 'A review of randomised trials found a possible increase in hair density. Results varied widely, and some trials found no clear benefit. There is no clear evidence that PRP works better than topical minoxidil.',
    risks: 'Tenderness, bruising or bleeding can follow the injections. Infection is possible even when the plasma comes from your own blood.',
    recovery: 'Soreness can last a few days. Any change in density takes time to assess, usually several months. Some people see no visible change.',
    suitability: 'Ask a GP to check the cause of hair loss first. An infected scalp, a platelet disorder or medicines that affect bleeding may rule out injections. Discuss medicines with your prescriber before making any changes.',
    sources: [
      paper(30882509, 'PRP · Example treatment schedule'),
      paper(39013743, 'PRP and hair density · Systematic review'),
      paper(27608205, 'PRP in women · Placebo-controlled trial'),
      paper(41219547, 'PRP and minoxidil · Comparative review'),
      { title: 'Johns Hopkins · Procedure and risks', url: 'https://www.hopkinsmedicine.org/health/treatment-tests-and-therapies/plateletrich-plasma-prp-treatment' },
      { title: 'PRP · Platelets, follicles and safety', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8922312/' }
    ]
  },
  pn: {
    intro: 'Polynucleotides are chains of molecules called nucleotides. Researchers are investigating whether injecting purified DNA fragments into the scalp can help people with pattern hair loss.',
    experience: 'In studies, clinicians made small injections into the scalp. You may feel a series of brief stings. The exact product still needs checking.',
    benefits: 'Researchers have recorded changes in hair thickness and density in small studies. It is too early to say how likely you are to notice a difference.',
    evidence: 'One study followed 28 people after scalp injections. Without a comparable untreated group, we cannot tell how much of the change came from the injections. Products vary, even when their names sound alike.',
    risks: 'Injection sites may swell or feel sore. Bruising, infection and reactions to ingredients are possible. We have limited long-term safety information for scalp use.',
    recovery: 'Local reactions can be short-lived. Scalp recovery time and when you might see a benefit remain uncertain.',
    suitability: 'Discuss the cause of hair loss first. Ask where the ingredients come from, particularly if you have a fish allergy. A clinician should check for scalp infection and review your medicines and the product label.',
    sources: [
      paper(39951159, 'Scalp injections · Prospective study'),
      paper(43064019, 'Injectable polynucleotides · Evidence and safety'),
      { title: 'PN and PDRN · Molecular differences', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11764130/' }
    ]
  },
  exosomes: {
    intro: 'Cells release tiny sacs called vesicles. Exosomes are one type. Scientists are studying whether the signals these sacs carry could influence hair growth.',
    experience: 'Some studies combined a preparation with microneedling, which makes tiny openings in the skin. The intended area, device and product for this proposed service remain unconfirmed.',
    benefits: 'Some small studies report higher hair counts. We cannot predict whether adding any particular preparation to microneedling would make a visible difference.',
    evidence: 'Early research uses different sources, devices and techniques. It can be difficult to separate the effects of needling from those of the preparation. Long-term safety is uncertain.',
    risks: 'Needling can cause bleeding, infection or pigment changes. Breaking the skin can change exposure to ingredients. Risks depend on what is in the preparation and how it is used.',
    recovery: 'Redness and sensitivity can follow needling. There is no reliable timetable for recovery or results with this proposed combination.',
    suitability: 'For information only. The source, quality, lawful supply and intended use of both the product and device need to be verified before a clinician can assess suitability.',
    sources: [
      paper(38326288, 'MISEV2023 · Identifying extracellular vesicles'),
      paper(42377704, 'Vesicles and hair growth · Systematic review'),
      paper(41037530, 'Combination study · Radiofrequency microneedling'),
      micro
    ]
  },
  keravive: {
    intro: 'Keravive is a scalp facial. The handpiece helps lift oil and loose skin from around the base of the hair before a hydrating solution goes on.',
    experience: 'A practitioner parts the hair and moves a suction tip over the scalp. The manufacturer also describes a home spray. Check what the clinic includes.',
    benefits: 'The aim is a clean, hydrated scalp. You may notice a difference in how it feels after the session.',
    evidence: 'The manufacturer describes the cleansing steps. We found little independent clinical evidence that this specific service changes hair growth or treats hair loss.',
    risks: 'Suction or ingredients may cause temporary irritation or redness. Ask to see the ingredient list if you have allergies.',
    recovery: 'Scalp sensitivity may linger. Ask when to wash your hair and use styling products, as the advice depends on the solution.',
    suitability: 'An inflamed, broken or infected scalp needs assessment first. For new or unexplained hair loss, start with a GP.',
    sources: [
      { title: 'Hydrafacial · Keravive steps', url: 'https://www.hydrafacial.com/blogs/articles/how-to-support-scalp-health-with-hydrafacial' },
      syndeo,
      { title: 'NHS · Hair loss', url: 'https://www.nhs.uk/symptoms/hair-loss/' }
    ]
  },
  skinpen: {
    intro: 'SkinPen uses fine needles to make tiny channels in the skin. As they heal, the skin remodels collagen, a protein that helps give it structure.',
    experience: 'A clinician may apply numbing cream before moving a pen with a fresh needle cartridge across the skin. You may feel a prickling sensation and see small spots of blood.',
    benefits: 'Microneedling may soften the appearance of some indented acne scars. The type of scar matters, and scars may remain visible.',
    evidence: 'Clinical studies support microneedling for some acne scars, although devices and routines differ. A clinician needs to check the exact model and its intended use.',
    risks: 'Soreness, swelling and flaking can occur. Less common problems include infection, a cold sore flare, lasting changes in skin colour or scarring.',
    recovery: 'Allow several days for redness or sensitivity to settle. Changes to scars can develop over weeks to months.',
    suitability: 'Active infection, open sores or inflamed acne need assessment first. Mention bleeding problems, raised scars, metal or anaesthetic allergies, isotretinoin use, pregnancy and breastfeeding.',
    sources: [
      { title: 'SkinPen · Acne scar study schedule', url: 'https://elite.skinpen.com/wp-content/uploads/2024/11/P5SP223.00_SP_Elite_System_Patient_Labeling_11x13.5_20240905_lowres.pdf' },
      paper(35426044, 'Acne scars · Systematic review of trials'),
      paper(34596936, 'Acne scars · Before and after study'),
      { title: 'American Academy of Dermatology · Recovery', url: 'https://www.aad.org/public/cosmetic/scars-stretch-marks/microneedling-fade-scars' },
      { title: 'SkinPen Precision · US instructions', url: 'https://skinpen.com/wp-content/uploads/2023/01/SkinPen_IFU_20220215.pdf#page=5' },
      micro
    ]
  },
  standard: {
    ...facial,
    intro: 'A facial that uses flowing liquid and gentle suction to exfoliate the surface of the skin and lift away debris. A serum helps hydrate the skin.',
    experience: 'You may notice a light pulling sensation as the tip moves across your face. Standard is the clinic’s working name. The exact solutions still need confirming.',
    benefits: 'Your skin may feel smoother or more hydrated afterwards. How long that lasts varies.',
    evidence: 'Small studies of related facials suggest short-term cosmetic changes. They tested specific routines and serums, so they tell us little about lasting effects from a single Standard facial.'
  },
  platinum: {
    ...facial,
    intro: 'Platinum builds on the core HydraFacial steps. The manufacturer also describes lymphatic drainage, a targeted serum and LED light.',
    experience: 'Alongside cleansing, suction and hydration, you may feel a light massage and spend time under a light panel. Confirm the included stages before deciding.',
    benefits: 'You may notice a smoother feel soon afterwards. The extra stages offer a choice of products and techniques.',
    evidence: 'We found limited independent evidence comparing Platinum directly with Standard. The additional steps do not guarantee a greater or longer-lasting effect.',
    suitability: facial.suitability + ' For LED, also flag light sensitivity and medicines that affect it.'
  }
}
