type Stage = [scene: string, title: string, description: string, x: number, y: number, label: string, detail: string]

const follicle: Stage = ['follicle','At the hair root','The bulb is the rounded end of the root. Cells here respond to signals that influence the hair cycle.',419,333,'Dermal papilla','This cluster of cells sits inside the base of the bulb. It helps regulate growth. A change in cell activity in a laboratory may have no visible effect on hair.']
const cleanse: Stage = ['wash','Cleanse & exfoliate','Liquid flows across the skin. The tip helps loosen dead cells at the surface.',290,123,'Outer layer','This layer forms part of the skin’s barrier. Exfoliation and some solutions can cause irritation, especially on sensitive skin.']
const extract: Stage = ['suction','Lift away debris','Gentle suction helps remove loose material and excess oil.',320,97,'Suction tip','The illustration follows the flow back into the handpiece. It shows a surface treatment and makes no prediction about pore size.']
const hydrate: Stage = ['hydrate','Apply serum','A practitioner applies a hydrating solution to the surface of the skin.',320,67,'Hydrating solution','Ingredients differ between protocols. Ask what will touch your skin and tell the practitioner about allergies or past reactions.']
const channels: Stage = ['channels','Temporary channels','The fine openings trigger a local response as the skin starts to repair itself.',319,201,'A channel','These openings disrupt the skin barrier for a time. Products suitable for intact skin can behave differently after microneedling.']
export const stages:Record<string,Stage[]> = {
  prp:[
    ['draw','A blood sample','A clinician takes a small blood sample from your arm. It contains platelets, tiny fragments that help blood to clot.',458,194,'A platelet','The small gold shapes represent platelets. The larger red discs carry oxygen. The liquid around these cells is called plasma.'],
    ['spin','In the centrifuge','A machine spins the sample to separate parts of the blood according to their density.',320,95,'Sample tube','This is a view from above. The tubes sit in a rotating holder. The final concentration varies with the equipment and preparation method.'],
    ['separate','Preparing the plasma','The denser red cells collect towards the bottom of the tube. The clinician takes a portion of plasma rich in platelets.',227,187,'Plasma fraction','The enlargement shows platelets in plasma. Their distribution varies. The drawing simplifies the layers and cannot tell us how concentrated a sample is.'],
    ['inject','Across the scalp','The clinician injects the prepared plasma into the scalp near the hair follicles.',320,210,'Injection site','Hair grows inside a sleeve of tissue called a follicle. The drawing shows the surrounding tissue. Position and depth are illustrative.'],
    ['release','What platelets release','When activated, platelets release proteins that can send signals to nearby cells.',407,218,'Signalling proteins','These include growth factors such as PDGF. Researchers are studying whether these signals can influence cells near the root of a hair.'],
    follicle
  ],
  pn:[
    ['strand','A chain of building blocks','The word polynucleotide means many linked nucleotides. Some injectable products contain purified fragments of DNA.',317,162,'One nucleotide','The pentagon represents a sugar, the small circle a phosphate and the coloured bar a base. This shows one strand. The length and composition of the fragments vary.'],
    ['inject','Scalp injections','Some studies have tested small injections into the skin around the hair follicles.',319,205,'Studied area','Clinical papers sometimes use PN and PDRN for different preparations. Results for one product cannot automatically be applied to another.'],
    ['matrix','What might happen next','Researchers are exploring how these chains interact with water and the material around cells.',320,203,'A connective tissue cell','The gold lines represent fragments near a fibroblast, a cell that makes structural proteins. Effects on tissue repair are under investigation. The picture does not show a proven route to regrowth.'],
    follicle
  ],
  exosomes:[
    ['vesicle','Inside a vesicle','Cells can release tiny sacs wrapped in a double layer of lipids. Some carry proteins or genetic material such as RNA.',474,202,'Lipid membrane','The pairs of circles represent the two faces of the membrane. Exosomes form inside compartments within cells. An ingredient name alone cannot establish how a particle formed.'],
    ['binding','A possible signal','A vesicle can interact with proteins on another cell’s surface. Researchers study how the cell responds.',320,208,'Contact with a cell','One possibility is that a protein on a vesicle binds to a receptor on the receiving cell. A biological signal can have different effects in different tissues.'],
    ['uptake','A cell can take it in','Here the cell membrane folds around a vesicle. What happens to its contents varies.',319,266,'Uptake in progress','This process is called endocytosis. Taking in a vesicle does not guarantee that its contents will reach a particular part of the cell or produce a useful effect.'],
    ['channels','An open question','Some studies combine a preparation with microneedling. We still need to know what each part contributes to any change.',317,198,'Disrupted skin barrier','A tiny opening in skin is very different from a cell taking in a vesicle. Product identity, safety and the intended treatment area all need checking.']
  ],
  keravive:[
    ['scalp','At the scalp','The tip moves over the scalp between the hairs. Oil from glands near the follicles can collect on the surface.',390,199,'Oil gland','Sebaceous glands release an oil called sebum into the upper part of a follicle. Scalp care focuses on the area around its opening.'],
    ['lift','Cleanse & exfoliate','Liquid and suction help loosen and lift excess oil and flakes from the surface.',317,89,'Above the follicle','The tip works at the surface. Removing loose material here does not show that a follicle will produce more hair.'],
    ['mist','Hydrate the scalp','A solution goes onto the scalp. The manufacturer also describes a spray for use at home.',319,64,'Scalp solution','Confirm which ingredients and home products are included. A change in how the scalp feels is different from a measured change in hair growth.']
  ],
  skinpen:[
    ['needles','Through the surface','Fine needles pass through the outer layer of skin, the epidermis, into the supporting layer below.',363,230,'The dermis','This deeper layer contains collagen fibres, small vessels and other structures. The drawing exaggerates the width of the needles for clarity.'],
    channels,
    ['repair','As skin heals','Cells called fibroblasts help make and reorganise collagen over time. The extent of any visible change varies.',319,264,'A fibroblast','The lines below the cell stand for fibres in the tissue. A change in how the fibres are arranged can affect scar texture. This illustration cannot predict a result.']
  ],
  standard:[cleanse,extract,hydrate],
  platinum:[
    ['drain','Lymphatic drainage','The manufacturer describes a gentle suction massage before the core facial.',321,108,'Massage tip','The diagram marks where the tip touches the face. It does not imply that the treatment removes toxins or treats a medical condition.'],
    cleanse,extract,
    ['boost','A targeted booster','A practitioner can choose an extra serum based on your skin and the ingredients you tolerate.',319,64,'Booster','Ask which ingredients would be used, what effects to expect and whether those effects have been tested in people with similar skin.'],
    ['light','LED light','The manufacturer describes a light therapy stage. The light and equipment vary by protocol.',341,62,'Light panel','This drawing shows where light falls. It does not specify a wavelength or a treatment dose. Ask about light sensitivity and eye protection.'],
    hydrate
  ]
}
export const labels = {prp:'Platelet-rich plasma',pn:'Polynucleotides',exosomes:'Exosomes',keravive:'Keravive',skinpen:'SkinPen',standard:'HydraFacial Standard',platinum:'HydraFacial Platinum'}
export const formats = ['Guided plate','Filmstrip','Chapter index','Atlas','Reading trail']
