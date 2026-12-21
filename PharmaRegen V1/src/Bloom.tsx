import {useEffect,useRef,useState,type ReactNode} from 'react'
import {ArrowDown,ArrowRight,ArrowUpRight,Pause,Play,Plus} from 'lucide-react'
import {TurningLeaf} from './TurningLeaf'
import {ChampagneHorizon} from './ChampagneHorizon'
import {money,type Data,type Service} from './catalog'
import {treatments} from './science/data'
import {ConcernArt,ScienceArt} from './BloomArt'
import {FounderIntro} from './site/FounderIntro'
import {SITE_COPY} from './site/copy'
import './bloom.css'

function Landing(){
 const hero=useRef<HTMLElement>(null)
 useEffect(()=>{
  const el=hero.current!
  const leaf=el.querySelector<SVGSVGElement>('.turning-leaf')!
  const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  let raf=0,shiftX=0,shiftY=0
  function apply(){raf=0;leaf.style.setProperty('--shift',shiftX.toFixed(1)+'px,'+shiftY.toFixed(1)+'px')}
  function centre(){if(raf){cancelAnimationFrame(raf);raf=0}leaf.style.removeProperty('--shift')}
  function follow(event:PointerEvent){
   if(!fine.matches||event.pointerType!=='mouse')return
   const rect=el.getBoundingClientRect()
   shiftX=8*((event.clientX-rect.left)/rect.width-.5)
   shiftY=6*((event.clientY-rect.top)/rect.height-.5)
   if(!raf)raf=requestAnimationFrame(apply)
  }
  el.addEventListener('pointermove',follow,{passive:true})
  el.addEventListener('pointerleave',centre)
  fine.addEventListener('change',centre)
  return ()=>{
   if(raf)cancelAnimationFrame(raf)
   el.removeEventListener('pointermove',follow)
   el.removeEventListener('pointerleave',centre)
   fine.removeEventListener('change',centre)
  }
 },[])
 return <section ref={hero} className="horizon" aria-label="PharmaRegen">
  <ChampagneHorizon/>
  <TurningLeaf glass/>
  <div className="signature">
   <h1>PharmaRegen</h1>
   <p>The science of renewal.</p>
   <a className="explore-glass" href="#treatment-finder">Explore treatments</a>
  </div>
  <a className="descend" href="#introduction" aria-label="Scroll to introduction"><ArrowDown strokeWidth={1.3}/></a>
 </section>
}

function Concerns(){
 return <section className="concerns">
  <h2>What brings you here?</h2>
  <div className="choices">
   {['Hair','Skin'].map((name,i)=><a href={i?'/skin':'/hair'} key={name} className={i?'layers':'strands'}>
    <ConcernArt hair={!i}/>
    <span>{name}<ArrowUpRight strokeWidth={1.4}/></span>
    <small>{i?'Texture, hydration and facial care':'Thinning hair and scalp care'}</small>
   </a>)}
  </div>
 </section>
}

function Research({services}:{services:Service[]}){
 const options=['prp','pn'].filter(id=>services.some(s=>s.id===id))
 const [selected,select]=useState(options[0])
 const [paused,pause]=useState(false)
 if(!selected)return null
 const t=treatments[selected]
 return <section className="research">
  <div className="study" id="treatment-science">
   <figure className="specimen" data-paused={paused} data-study={selected}>
    <ScienceArt plasma={selected==='prp'}/>
    <figcaption>
     {selected==='prp'?'Cellular Suspension':'Molecular study'} · Abstract illustration
     <button type="button" aria-label={paused?'Play illustration':'Pause illustration'} onClick={()=>pause(!paused)}>
      {paused?<Play size={14}/>:<Pause size={14}/>}
     </button>
    </figcaption>
   </figure>
   <div>
    <h2>Inside the science</h2>
    <div className="switch" role="group" aria-label="Explore the research">
     {options.map(id=><button key={id} aria-pressed={selected===id} onClick={()=>select(id)}>{id==='prp'?'PRP':'Polynucleotides'}</button>)}
    </div>
    <div key={selected} aria-live="polite" className="evidence-copy">
     <h3>{selected==='prp'?'Platelet-rich plasma':'Polynucleotides for hair'}</h3>
     <p>{t.intro}</p>
     <details><summary>What does the evidence show?<Plus/></summary><p>{t.evidence}</p><p>{t.recovery}</p></details>
     <details><summary>Suitability and risks<Plus/></summary><p>{t.suitability}</p><p>{t.risks}</p></details>
     <a className="textlink" href={'/treatments/'+selected}>Read the treatment guide <ArrowRight/></a>
    </div>
   </div>
  </div>
 </section>
}

const concerns=[
 ['Thinning hair','prp','pn','exosomes'],
 ['Scalp care','keravive'],
 ['Skin texture','skinpen'],
 ['Facial hydration','standard','platinum']
]
function Finder({services}:{services:Service[]}){
 const [topic,set]=useState(0)
 const list=services.filter(s=>concerns[topic].includes(s.id))
 return <section className="finder" aria-labelledby="treatment-finder">
  <h2 id="treatment-finder" tabIndex={-1}>Explore your options</h2>
  <p>Choose a concern to find treatment guides. Only a clinical assessment can tell you what’s suitable for you.</p>
  <div className="filters-bloom" role="group" aria-label="Choose a concern">
   {concerns.map(([label],i)=><button key={label} aria-pressed={topic===i} onClick={()=>set(i)}>{label}</button>)}
  </div>
  <div className="matches" aria-live="polite">
   {!list.length&&<p>No guides are currently available for this concern.</p>}
   {list.map(s=><a key={s.id} href={'/treatments/'+s.id}><span>{s.name}</span><small>{s.enabled?money(s.prices[1])+' per session':'Information only'}</small><ArrowUpRight/></a>)}
  </div>
  <a className="textlink" href="/compare">Compare all treatments <ArrowRight/></a>
 </section>
}

const journey=[
 ['Consultation','Tell us what you’ve noticed, what you’ve tried and what you’d like to change.'],
 ['Assessment','Your practitioner reviews your health, medicines and the area you’re concerned about. You may need to see your GP first.'],
 ['Your plan','Discuss likely benefits, risks, costs and alternatives, including waiting or doing nothing. Take time to decide.'],
 ['Treatment','If you choose to go ahead, your practitioner checks your consent, explains each step and gives you written aftercare advice.'],
 ['Follow-up','Agree when to review any changes and who to contact if you have concerns after your visit.']
]
function Journey(){
 return <section className="visit">
  <h2>From your first conversation</h2>
  <ol>{journey.map(([label,copy])=><li key={label}><h3>{label}</h3><p>{copy}</p></li>)}</ol>
 </section>
}

export function Bloom({data,children}:{data:Data;children:ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  if(!window.IntersectionObserver)return
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)entry.target.classList.toggle('in-view',entry.isIntersecting)
  })
  for(const el of root.current!.querySelectorAll('.horizon,.research'))observer.observe(el)
  return ()=>observer.disconnect()
 },[])
 return <div className="home home1 bloom" ref={root}>
  <Landing/>
  <section className="welcome">
   <div id="introduction">
    <h2>{SITE_COPY.homeWelcomeHeading}</h2>
    <p>{data.settings.about||SITE_COPY.homeWelcomeBody}</p>
   </div>
  </section>
  <Concerns/>
  <Research services={data.services}/>
  <Finder services={data.services}/>
  <Journey/>
  <FounderIntro/>
  <section className="reassurance"><div><h2>Before your visit</h2><a href="/faq" className="textlink">All questions <ArrowRight/></a></div>{children}</section>
  <section className="invite">
   <h2>{SITE_COPY.homeCtaHeading}</h2>
   <p>{SITE_COPY.homeCtaBody} <a href="/contact">Contact the clinic</a> if you’d like to ask first.</p>
   <a className="btn" href="/booking">Book an appointment <ArrowRight/></a>
  </section>
 </div>
}
