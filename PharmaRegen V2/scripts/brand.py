"""From repository root, python scripts/brand.py then node scripts/brand-render.mjs"""
import json
from pathlib import Path
from functools import lru_cache
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.roundingPen import RoundingPen

out = Path("public/identity")
src = Path("src/brand")
out.mkdir(exist_ok=True,parents=True)
src.mkdir(exist_ok=True,parents=True)
logos = []
families = ["PR initials","Renewal","Follicles","Cells","Botanical","Clinical","Heritage","Modern","Geometry","Wordmarks"]

def path(d):
    return f'<path d="{d}"/>'

def fill(d):
    return f'<path stroke="none" fill="currentColor" fill-rule="evenodd" d="{d}"/>'

def dot(x,y,r):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="currentColor" stroke="none"/>'

def ring(x,y,r):
    return f'<circle cx="{x}" cy="{y}" r="{r}"/>'

def radial(shape,n):
    return "".join(f'<g transform="rotate({360*i/n:g} 50 50)">{shape}</g>' for i in range(n))

@lru_cache
def font(family,weight,style):
    base = Path('node_modules/@fontsource-variable') / family / 'files'
    face = TTFont(base / f'{family}-latin-wght-{style}.woff2')
    return instantiateVariableFont(face, {'wght':weight})

def lettering(text,size=82,family="cormorant-garamond",weight=600,style="normal",spacing=0):
    face = font(family,weight,style)
    glyphs = face.getGlyphSet()
    pen = SVGPathPen(glyphs)
    scale = size / face['head'].unitsPerEm
    x = 0
    for letter in text:
        glyph = glyphs[face.getBestCmap()[ord(letter)]]
        glyph.draw(TransformPen(RoundingPen(pen),(scale*10,0,0,-scale*10,x*10,0)))
        x += glyph.width * scale + spacing
    return f'<path transform="scale(.1)" d="{pen.getCommands()}"/>', x - spacing

def offset(art,x,y,scale=1):
    return f'<g transform="translate({x:g} {y:g}) scale({scale:g})">{art}</g>'

def logo(name, scores, art, idea, stroke=4, family="cormorant-garamond", weight=600, size=82, spacing=0, caps=False, special=None):
    number = len(logos)+1
    identifier = f"P{number:03}"
    folder = out / identifier
    folder.mkdir(exist_ok=True)
    text,w = lettering("PHARMAREGEN" if caps else "PharmaRegen",size,family,weight,spacing=spacing)
    if special:
        body, first, width = special
    else:
        body, first, width = offset(text,115,51+size*.235), art, round(w)+121
    def svg(colour, ink, icon=False):
        start = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {100 if icon else width} 100" role="img"><title>PharmaRegen · {name}</title>'
        letters = '' if icon else f'<g fill="{ink}">{body}</g>'
        symbol = f'<g color="{colour}" stroke="currentColor" stroke-width="{stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none">{art if icon else first}</g>'
        return start+letters+symbol+'</svg>'
    for variant,text in {
        'logo':svg('#896040','#302720'),
        'black':svg('#000','#000'),
        'reverse':svg('#fff','#fff'),
        'icon':svg('#795337','',True),
        'accent':svg('#000','none')
    }.items():
        (folder / f'{variant}.svg').write_text(text,encoding='utf8')
    logos.append(dict(id=identifier,name=name, family=families[(number-1)//10],idea=idea,scores=[int(x) for x in str(scores)],width=width))

# 1-10  Initials
logo("Frond",8989989,
     fill("M17 10H43C94 6 98 56 49 58C69 67 70 84 91 90C59 95 60 66 41 58V54C78 59 82 10 42 14L37 14V65C37 83 24 88 13 91C23 84 27 74 27 64V23Q27 13 17 12Z M43 48Q42 27 65 23Q62 44 43 48M43 48Q53 35 60 28Q52 39 43 48"),
     "A leaf sits inside the P. Its stem bends back to form the leg of an R.")
logo("Atelier",8687798,path("M18 84V15H49C77 15 78 55 49 55H19M40 85V35H64C91 35 91 65 65 65H41M59 65L81 85"),"Two open bowls share a horizontal stroke.",5)
logo("Cameo",7577877,ring(50,50,42)+path("M34 74V26H53C79 26 79 53 53 53H34M49 53Q68 74 74 71"),"A coin edge frames one stem read two ways.")
logo("Diptych",8799888,fill("M11 12H26Q49 12 49 34T26 56H23V86H11ZM23 22V46H27Q38 46 38 34T27 22ZM56 12Q88 12 88 34Q88 50 72 54L93 86H79L56 49Q76 49 76 34Q76 22 56 22Z"),"A narrow slit separates the two counters. Broad strokes survive low resolution.",family='manrope',size=65)
logo("Ribbon",8666777,path("M17 81C53 17 19 2 16 35C11 73 80 60 80 30C80 0 42 6 41 83M41 57Q67 52 72 74T92 82"),"A single loop joins the initials like a pen signature.")
logo("Spires",7788787,path("M20 89V24L43 9L66 24V43L43 57L21 43M43 86V32L80 52L57 66L78 86"),"Two peaked counters echo an architectural section.",5)
logo("Tandem",7677877,fill("M10 84V14H32C52 14 55 48 32 48H19V84ZM19 20V42H28C41 42 41 20 28 20ZM49 84V25H70C90 25 90 58 71 58L94 84H81L59 54H67C78 54 78 31 67 31H58V84Z"),"Descending cap heights make a small step between the initials.")
logo("Pin",8678877,path("M28 90V31A24 22 0 1 1 52 53H28M52 53L78 82")+dot(52,31,7),"A point at the heart of the counter draws the eye.",7)
logo("Arcade",7666766,path("M12 86V33A20 20 0 0 1 52 33V86M52 34A17 17 0 1 1 69 51H12M52 51L86 86"),"The central pillar of an arcade supports both letters.",5)
logo("Ligature",8787888,fill("M13 12H42Q71 12 71 31T42 50H32V83L41 86H10L21 83V16ZM32 16V46H41Q60 46 60 31T41 16Z")+path("M43 72V31H66C91 31 90 61 66 61H44M60 61Q75 87 92 87"),"A fine R passes through a heavy P.",3)

# 11-20  Renewal
logo("Tide",7788787,path("M8 54Q23 17 50 46T92 38M8 71Q23 34 50 63T92 55M22 29Q36 16 50 29T78 29"),"Three waves suggest successive cycles of change.",6)
logo("Eddy",8888888,radial(fill("M50 8C9 7 7 60 41 59C22 50 24 19 50 8"),3),"Three tapered crescents sweep around an open centre.")
logo("Orbit",7677777,path("M48 49C49 32 72 33 69 51C65 84 21 77 21 47C21 3 85 5 87 50Q86 78 58 88")+dot(48,49,5),"An outward spiral opens into a loose circle.",5)
logo("Confluence",8788878,path("M12 15C14 68 86 32 88 85M12 85C12 41 88 59 88 15M50 50V12")+dot(50,84,7),"Two currents converge above a solitary drop.",6)
logo("Afterglow",7576867,radial(path("M50 9Q34 25 50 36"),12)+ring(50,50,8),"Twisting rays turn the centre into a small sun.")
logo("Turning leaf",9888989,fill("M48 6Q6 37 26 66Q22 48 48 26Q70 13 48 6M51 94Q93 63 73 34Q77 52 51 74Q29 87 51 94M61 25Q26 53 39 76Q73 48 61 25"),"A leaf twists between two offset arcs. The open cuts help retain its shape in print.")
logo("Refraction",7667787,path("M12 76L42 12Q51 52 88 76H12M29 76L45 40Q51 60 71 76"),"A folded triangle opens on one side.",5)
logo("Rise",7787877,path("M8 74H92M15 64Q50 64 50 18Q50 64 85 64M20 48Q34 48 38 24M80 48Q66 48 62 24"),"A central crest rises from a level line.",5)
logo("Unfurl",8877888,radial(path("M50 50Q24 32 50 10Q76 32 50 50"),3)+dot(50,50,7),"Three open petals share a pivot.")
logo("Horizon",6788787,path("M10 63H90M20 78H80M24 51A26 26 0 0 1 76 51")+dot(50,47,12),"A half sun hovers above two rules.",6)

# 21-30  Follicles
logo("Root",8888988,fill("M73 5Q41 27 43 63C45 85 60 89 63 73Q68 48 49 60Q79 44 72 76C64 106 31 96 31 67Q33 23 73 5"),"The line swells into a bulb, with a small curl inside.")
logo("Crown",7866767,path("M12 32Q29 28 36 70T64 70Q65 36 88 33M25 19Q45 26 43 56M69 11Q50 31 53 70")+dot(52,73,6),"Several fine shafts fan out from one bulb.",4)
logo("Strand",8887888,path("M75 10Q57 17 56 63C55 91 21 90 21 66Q21 53 34 48M80 22Q67 34 67 67Q67 82 54 89")+dot(39,66,8),"Long hairline arcs turn around a dark seed.",5)
logo("Silhouette",9788888,fill("M89 12C72 19 69 35 75 45Q80 51 72 51Q74 58 69 62Q70 73 64 72Q45 69 40 91L20 83Q50 63 47 44Q49 8 89 12M78 17Q55 20 52 49Q56 29 78 17"),"A swept strand meets the outline of a face.")
logo("Scalp",7677787,path("M9 35H25Q36 35 36 65A14 14 0 0 0 64 65Q64 35 75 35H91M50 66Q50 25 32 10")+dot(50,66,6),"A cutaway places the root just below a horizontal surface.",6)
logo("Comb",7687777,fill("M8 79Q12 39 55 11Q23 44 22 79ZM30 79Q34 39 77 11Q45 44 44 79ZM52 79Q56 39 96 11Q67 44 66 79Z"),"A trio of sweeping strokes follows the direction of hair.")
logo("Thread",8667787,path("M60 10Q20 30 60 51C88 67 58 96 35 81Q19 65 39 54M72 15Q40 35 72 48"),"An S-shaped fold runs into a loose knot.",5)
logo("Waterline",8677887,path("M50 88Q0 64 50 9Q100 64 50 88M50 87Q35 66 56 35")+dot(53,64,5),"A teardrop contains a single curved filament.",5)
logo("Fan",7777867,path("M50 87Q43 33 10 28M50 87Q34 51 10 50M50 87Q56 33 90 28M50 87Q66 51 90 50M50 87V13"),"Fine shafts radiate from one point.",5)
logo("Cradle",8788988,path("M17 45V55A33 33 0 0 0 83 55V45M50 65Q49 26 70 9")+dot(50,58,12),"A U-shaped vessel supports the root.",6)

# 31-40  Cells
logo("Vesicle",7588787,ring(50,50,40)+ring(38,57,17)+dot(61,32,8)+dot(68,62,5),"A large membrane encloses three different particles.",5,family="dm-sans",size=66,weight=500)
logo("Cleavage",8687888,path("M50 29C80 -12 120 79 62 79Q50 72 38 79C-20 79 20 -12 50 29Z")+dot(28,49,10)+dot(72,49,10),"A pinched outline surrounds paired nuclei.",5)
logo("Hexose",7678677,path("M24 26L60 26L76 54L57 83L23 83L7 54ZM60 26L79 9")+dot(79,9,7)+dot(76,54,10)+dot(23,83,7),"Three junctions stand out in an open molecular sketch.",5,"manrope",500,66)
logo("Synapse",8788989,fill("M12 10C25 28 25 41 52 41Q62 41 62 31Q62 21 52 21Q43 21 35 10ZM88 90C75 72 75 59 48 59Q38 59 38 69Q38 79 48 79Q57 79 65 90Z")+dot(24,54,9)+dot(76,46,9),"Two curled terminals and their satellites leave a diagonal channel.",family="lora",size=68,weight=500)
logo("Colony",6667666,ring(26,28,16)+ring(66,30,20)+ring(28,70,21)+ring(70,68,11),"A group of neighbouring cells shows small shifts in scale.",5)
logo("Helix",6766676,path("M34 10C34 49 69 51 69 90M69 10C69 49 34 51 34 90M35 17H68M40 33H63M40 67H63M35 83H68"),"Parallel rungs follow a twist between two strands.",4,"source-serif-4",500,69)
logo("Nucleus",7788878,fill("M50 6A44 44 0 1 0 50 94A44 44 0 1 0 50 6M39 21A31 31 0 1 1 39 83A31 31 0 1 1 39 21")+dot(45,45,13),"An off-centre opening shifts the weight to the outside.",family='outfit',weight=500,size=69)
logo("Bonds",7677677,path("M17 21L51 49L78 14M51 49L79 68M51 49L34 82")+dot(17,21,9)+dot(78,14,8)+ring(79,68,12)+dot(34,82,9)+dot(51,49,14),"Four branches connect to a single dense centre.",5)
logo("Ellipses",6867767,radial('<ellipse cx="50" cy="50" rx="17" ry="42"/>',3)+dot(50,50,8),"Three crossing ellipses make a familiar laboratory symbol.",4)
logo("Lumen",8777888,path("M25 10V45C25 97 90 97 90 52C90 31 63 18 48 35Q32 51 47 64M11 27V52Q11 72 27 84")+dot(61,51,9),"A curled membrane shelters a dot, with an outer ring left open.",5,"manrope",550,64)

# 41-50  Botanical
logo("Cotyledon",8788878,fill("M48 87Q52 63 40 52Q8 54 8 18Q45 15 45 48Q52 51 52 60Q57 45 62 44Q52 14 91 7Q98 46 67 48Q53 57 55 87ZM17 25L38 45Q35 33 17 25M85 15L66 41Q80 30 85 15"),"Two leaves point in different directions as the stem unfolds.")
logo("Calyx",8888988,path("M50 87Q40 56 9 45Q10 82 50 87Q60 56 91 45Q90 82 50 87M50 68Q24 45 50 10Q76 45 50 68Z"),"The central petal stands clear of two lower leaves.",5,"playfair-display",500,70)
logo("Fern",7687777,path("M24 91Q46 44 78 9M32 74Q9 65 18 38Q39 54 32 74M48 47Q27 39 44 12Q57 34 48 47M42 66Q64 49 84 63Q62 80 42 66M60 39Q68 21 92 28Q87 43 60 39"),"An asymmetric spray crosses the diagonal.",4)
logo("Samara",8898888,fill("M10 89Q41 67 38 32Q39 8 83 9Q59 20 55 40Q53 76 10 89M45 85Q64 70 64 52Q66 33 92 29Q87 75 45 85"),"Two winged seeds sit together like strokes of a broad nib.",family="lora",size=68,weight=500)
logo("Anemone",6677866,radial(path("M50 40C16 5 84 5 50 40Z"),5)+dot(50,50,7),"Five rounded petals surround a small disc.",5)
logo("Reed",8678878,path("M50 91V42M50 75Q44 53 12 36Q18 65 50 75M50 63Q59 34 88 28Q80 55 50 63")+fill("M50 48Q28 26 50 6Q72 26 50 48"),"A dark bud tops a fine, tall stem.")
logo("Olive",7787877,fill("M22 83Q12 22 81 12Q93 74 22 83M27 77Q56 65 74 22Q49 60 27 77"),"A curved slit defines the vein of one broad leaf.",family="fraunces",size=67,weight=500)
logo("Orchid",8788888,path("M50 65Q-21 24 33 22Q50 -7 67 22Q121 24 50 65M42 60Q15 68 29 85Q47 90 50 65Q53 90 71 85Q85 68 58 60")+dot(50,40,9),"A circular throat sits above a pair of small folded petals.")
logo("Bract",7676777,radial(fill("M50 6Q70 19 53 40Q49 22 50 6"),8),"A ring of narrow leaves opens like a rosette.")
logo("Grove",7787877,path("M20 82V45M80 82V45M50 82V28M8 83H92")+ring(20,36,11)+ring(80,36,11)+ring(50,22,15),"Three measured stems form a tiny garden.",5)

# 51-60  Clinical
def clinical(name,ratings,art,note):
    logo(name,ratings,art,note,5,"dm-sans",500,68)
clinical("Measure",8687988,path("M11 11H89V89H11ZM30 11V32M50 11V24M70 11V32")+dot(50,61,13),"Graduations above a dot suggest careful measurement.")
clinical("Focus",6788888,path("M11 36V12H35M65 12H89V36M89 64V88H65M35 88H11V64")+ring(50,50,19),"Four open corners frame a circle.")
clinical("Calibration",7888878,path("M13 65H87M25 53V24M75 53V24M50 53V10M25 77H75M35 89H65"),"Descending steps meet three upright marks.")
clinical("Volume",8687888,path("M24 9H76M36 9V55L15 79Q8 89 21 89H79Q92 89 85 79L64 55V9M30 65H70")+dot(50,40,7),"A suspended drop sits just above the liquid in a vessel.")
clinical("Index",8677988,path("M34 13H15V87H34M66 13H85V87H66")+dot(50,50,15),"Open brackets separate a central dot from the wordmark.")
clinical("Lamella",7778888,path("M9 33L50 12L91 33L50 54ZM9 50L50 71L91 50M9 67L50 88L91 67"),"Three thin planes describe the layers of a surface.")
clinical("Level",7688787,ring(50,50,39)+path("M11 50H89M50 11V26M50 74V89")+dot(50,50,9),"A horizontal guide crosses two opposed ticks.")
clinical("Prism",7677887,path("M12 72L36 16L62 72ZM44 72L69 16L91 72Z"),"Two narrow profiles share a baseline.")
clinical("Balance",7588887,path("M14 82H86M50 82V23M10 23H90M10 23Q14 61 32 23M68 23Q86 61 90 23")+dot(50,17,8),"A weight at either end creates an even balance.")
clinical("Cuvette",8778988,path("M20 12H80M27 12V68A23 23 0 0 0 73 68V12M27 49Q39 36 50 49T73 49")+dot(50,68,9),"A wave within a sample tube keeps the reference to the laboratory clear.")

# 61-70  Heritage
def old(name,ratings,art,note):
    logo(name,ratings,art,note,3,"playfair-display",500,66,.35)
p=offset(lettering('P',80,"playfair-display",500)[0],25,79)
r=offset(lettering('R',76,"playfair-display",500)[0],24,78)
def typeart(letters):
    return f'<g fill="currentColor" stroke="none">{letters}</g>'
old("Oval",6687877,'<ellipse cx="50" cy="50" rx="34" ry="44"/>'+typeart(p),"A narrow medallion carries a capital P.")
old("Keystone",7787887,path("M10 87H90M14 79V41Q50 -20 86 41V79")+typeart(r),"A pointed arch frames the second initial.")
old("Quill",8787888,typeart(p)+fill("M17 90Q71 68 89 10Q88 74 17 90"),"A long cut crosses the serif at the foot of the P.")
old("Limelight",7676867,path("M10 90V10H90M17 90V17H90")+offset(typeart(r),17,18,.8),"A doubled corner hints at a bookplate.")
old("Laurel",7566766,path("M50 89Q-6 61 17 12M50 89Q106 61 83 12M14 45L26 33M24 66L32 54M86 45L74 33M76 66L68 54")+offset(typeart(p),20,13,.6),"A small P sits between rising boughs.")
old("Signet",8778888,path("M50 6L88 22V60Q75 84 50 94Q25 84 12 60V22Z")+offset(typeart(r),10,8,.8),"A tapering shield supports a small serif R.")
old("Pillar",7777877,path("M10 12H90M20 20H80M10 88H90M20 80H80")+fill("M34 25H43V75H34ZM57 25H66V75H57Z"),"Two broad pillars sit between a cornice and a plinth.")
old("Lozenge",7576877,path("M50 6L91 50L50 94L9 50Z")+offset(typeart(p),18,18,.64),"A rotated square holds the initial on its point.")
old("Drape",8787888,typeart(r)+path("M15 14C-3 80 52 111 85 69"),"An asymmetric flourish sweeps below the leg of the R.")
old("Folio",7687777,path("M50 24Q31 12 9 17V80Q31 75 50 87Q69 75 91 80V17Q69 12 50 24V87")+offset(typeart(p),4,24,.47)+offset(typeart(r),46,24,.47),"The two initials sit on facing pages.")

# 71-80  Modern
def modern(name,ratings,art,note):
    logo(name,ratings,art,note,8,"outfit",450,62,1)
modern("Open",7788888,path("M18 86V44Q18 12 51 12T84 44T51 76H43"),"An open circle curls into a straight descender.")
modern("Pause",6799877,path("M23 19V81M50 19V81")+dot(77,78,9),"Parallel lines end with a full stop.")
modern("Shift",8778888,path("M12 65V18H60M40 82H88V35M33 40H67V61H33Z"),"Two shifted corners hold a short bar in the middle.")
modern("Portal",7688877,path("M17 84V44A33 33 0 0 1 83 44V84M39 84V44A11 11 0 0 1 61 44V84"),"An arch folds back on itself.")
modern("Duet",8888888,fill("M10 12H47V49H10ZM53 12Q90 12 90 49H53ZM10 55H47V92Q10 92 10 55ZM53 55H90Q90 92 53 92Z"),"One square and three quadrants form an asymmetric tile.")
modern("Flux",7888888,path("M14 22H65Q84 22 84 40Q84 58 65 58H38M14 40H56M15 58V82M42 77H85"),"A horizontal P extends over two separate strokes.")
modern("Slide",7778877,path("M13 77L36 23M39 77L62 23M65 77L88 23"),"Three oblique bars create a regular rhythm.")
modern("Axis",8688888,path("M21 82L77 18")+dot(24,24,15)+ring(75,76,12),"An angled stroke separates a filled disc from an open one.")
modern("Fold",8778888,fill("M8 12H92L41 60V90L8 59ZM25 24L38 44L61 24Z"),"A folded square gives the P a sharp diagonal.")
modern("Gap",8778888,path("M32 87A40 40 0 0 1 32 13M68 87A40 40 0 0 0 68 13M50 11V65")+dot(50,86,6),"Two arcs frame a stem and a freestanding point.")

# 81-90  Geometry
def geo(name,ratings,art,note):
    logo(name,ratings,art,note,5,"libre-franklin",500,47,2,True)
geo("Delta",7687887,path("M50 10L92 84H8ZM50 42L73 84M50 42L27 84"),"A small triangle rests inside a larger one.")
geo("Lattice",7667787,path("M10 42L42 10L90 58L58 90ZM10 58L42 90L90 42L58 10Z")+dot(50,50,6),"Crossing strips hold a circular centre.")
geo("Facet",8778888,path("M10 28L50 8L90 28V72L50 92L10 72ZM10 28L50 49L90 28M50 49V92M50 8V49"),"Four planes meet along the central vertical.")
geo("Compass",7687877,radial(fill("M50 7L63 39L50 50L42 35Z"),4),"Four unequal sides to each point give the compass a slight turn.")
geo("Meridian",7778887,ring(50,50,41)+path("M50 9Q6 50 50 91Q94 50 50 9M10 50H90"),"Two meridians meet at the poles.")
geo("Field",7877877,radial(path("M19 19H50V50"),4)+ring(50,50,18),"A circle crosses a square grid.")
geo("Sail",8887988,fill("M10 77L42 10V77ZM50 10L90 77H50ZM10 85H90L69 94H29Z"),"Two sloping panels are separated by an open mast.")
geo("Lens",8778888,path("M10 50Q50 -19 90 50Q50 119 10 50ZM50 15Q90 50 50 85Q10 50 50 15Z"),"Two pointed lenses intersect at right angles.")
geo("Tempo",7667777,radial(path("M50 9L26 50"),5)+dot(50,50,9),"A measured turn separates each pair of bars.")
geo("Tessera",8788888,fill("M10 10H60L10 60ZM90 90H40L90 40ZM28 60L76 12L88 24L40 72Z"),"A diagonal strip sits between two solid triangles.")

# 91-100  Wordmarks and their condensed stamps
def word(name,ratings,art,body,accent,width,note):
    logo(name,ratings,art,note,special=(body,accent,round(width)))
def line(text, font, size, x, y, weight=500, style="normal", spacing=0):
    letters,w=lettering(text,size,font,weight,style,spacing)
    return offset(letters,x,y),x+w
a,x=line("Pharma","cormorant-garamond",83,9,69,600)
b,w=line("Regen","cormorant-garamond",83,x+35,69,600,"italic")
word("Pivot",7888878,typeart(p)+dot(74,76,9),a+b,dot(x+16,49,7),w+14,"A round stop sets a straight first half against a cursive second.")
a,x=line("PHARMA","manrope",45,4,68,600,spacing=3)
b,w=line("REGEN","manrope",45,x+45,68,600,spacing=3)
word("Stroke",6788988,path("M20 83L47 17M53 83L80 17"),a+b,path(f"M{x+10} 80L{x+35} 20"),w+7,"A tall diagonal interrupts a line of tracked capitals.")
a,x=line("Pharma","source-serif-4",78,6,65,600)
b,w=line("Regen","source-serif-4",78,x,65,400)
word("Tail",8787888,typeart(r)+path("M9 90Q52 83 91 91"),a+b,path(f"M5 87Q{x} 72 {x+55} 90"),w+5,"A tapered underline finishes beneath the R.")
a,x=line("pharma","outfit",72,7,68,350)
b,w=line("regen","outfit",72,x,68,700)
word("Dot",6788777,dot(50,50,34),a+b,dot(w+15,61,8),w+30,"The weight changes halfway through a lower-case line with a firm full stop.")
a,x=line("Pharma","fraunces",70,7,57,500)
b,w=line("Regen","lora",65,x+12,76,500,"italic")
word("Stair",8776877,path("M10 22H51V78H90"),a+b,path(f"M{x-49} 73H{x}V20H{x+39}"),w+6,"Two baselines meet in a step between the words.")
a,x=line("PHARMAREGEN","libre-franklin",42,26,65,500,spacing=4)
word("Margin",7688877,path("M29 12H12V88H29M71 12H88V88H71"),a,path(f"M24 15H5V85H24M{x} 15H{x+19}V85H{x}"),x+24,"Fine brackets enclose widely spaced capitals.")
a,x=line("Pharma","playfair-display",78,5,69,500)
b,w=line("REGEN","dm-sans",40,x+12,69,500,spacing=4)
word("Index caps",7778878,typeart(p)+path("M57 59H89"),a+b,path(f"M{x+15} 23H{w}"),w+5,"Small capitals under a raised rule follow a taller serif.")
a,w=line("PharmaRegen","lora",71,28,67,500)
word("Colophon",7777877,ring(50,50,37)+dot(50,50,9),a,ring(11,48,8)+ring(w+17,48,8),w+29,"Hollow dots act as end stops.")
a,w=line("PHARMAREGEN","cormorant-garamond",61,8,72,600,spacing=2)
word("Pediment",8878888,path("M11 64L50 34L89 64"),a,path(f"M12 20L{w*.5} 5L{w-4} 20"),w+8,"A very shallow roofline spans classical capitals.")
a,x=line("Pharma","dm-sans",67,7,67,500)
b,w=line("Regen","dm-sans",67,x+44,67,500)
word("Seam",8788888,path("M50 9V91M20 50H80")+ring(50,50,28),a+b,path(f"M{x+22} 13V87M{x+9} 50H{x+35}"),w+6,"A short crossbar marks the centre of a fine seam.")

assert len(logos)==100
assert all(len(entry["scores"])==7 for entry in logos)
ranked = sorted(logos,key=lambda l:-sum(l["scores"]))
for rank,entry in enumerate(ranked,1):
    entry["rank"]=rank
    if rank<=11: print(rank,entry["id"],entry["name"],sum(entry["scores"]))
(src / "logos.json").write_text(json.dumps(logos,indent=2),encoding="utf8")

def tile(name, art):
    (out / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" stroke="#846349" stroke-opacity=".12" fill="none">{art}</svg>')
tile('cells',ring(111,121,38)+ring(95,110,10)+ring(173,193,44)+ring(195,82,29)+ring(48,46,37)+ring(27,169,23)+ring(38,217,11)+ring(146,26,21))
tile('veins',path("M0 240L240 0M24 216Q53 144 38 104M58 182Q129 150 179 162M90 150Q127 80 97 35M169 71Q197 52 224 59"))
tile('flow',''.join(path(f"M0 {y}C95 {y+130} 145 {y-130} 240 {y}") for y in range(70,167,8)))
tile('thread',''.join(path(f"M{x} 0C{x+143} 70 {x-143} 170 {x} 240") for x in range(52,184,5)))
tile('stone','<filter id="f"><feTurbulence type="fractalNoise" baseFrequency=".023 .036" numOctaves="5" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#f)" opacity=".17"/>')

licences = sorted(Path('node_modules/@fontsource-variable').glob('*/LICENSE'))
(out / 'font-licences.txt').write_text('\n\n'.join(p.parent.name+'\n\n'+p.read_text(encoding='utf8') for p in licences),encoding='utf8')
