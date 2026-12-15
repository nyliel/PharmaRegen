import {useEffect,useRef,useState,type ReactNode} from 'react'
import {ArrowDown,ArrowRight,ArrowUpRight,Plus} from 'lucide-react'
import {TurningLeaf} from './TurningLeaf'
import {money,type Data,type Service} from './catalog'
import {treatments} from './science/data'
import {ConcernArt,ScienceArt} from './BloomArt'
import './bloom.css'

function Landing(){
 return <section className="horizon" aria-label="PharmaRegen">
  <div className="champagne"/>
  <TurningLeaf/>
  <div className="signature"><h1>PharmaRegen</h1><p>The science of renewal.</p></div>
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
 if(!selected)return null
 const t=treatments[selected]
 return <section className="research">
  <div className="study">
   <div className="specimen" key={selected}><ScienceArt plasma={selected==='prp'}/></div>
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
 return <section className="finder">
  <h2>Explore your options</h2>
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
 const research=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)entry.target.classList.toggle('in-view',entry.isIntersecting)
  })
  observer.observe(research.current!)
  return ()=>observer.disconnect()
 },[])
 return <div className="home home1 bloom">
  <Landing/>
  <section className="welcome">
   <div className="dawn"/>
   <div id="introduction">
    <h2>Your skin. Your hair. <br/>Your individuality.</h2>
    <p>{data.settings.about||'We start by listening to what matters to you. Together, we look at the evidence, what treatment might change and how it would fit into your life.'}</p>
   </div>
  </section>
  <Concerns/>
  <div ref={research}><Research services={data.services}/></div>
  <Finder services={data.services}/>
  <Journey/>
  <section className="reassurance"><div><h2>Before your visit</h2><a href="/faq" className="textlink">All questions <ArrowRight/></a></div>{children}</section>
  <section className="invite">
   <h2>Let’s talk about you.</h2>
   <p>Have a question before you book? <a href="/contact">Contact the clinic</a> to arrange a consultation.</p>
   <a className="btn" href="/booking">Book an appointment <ArrowRight/></a>
  </section>
 </div>
}
