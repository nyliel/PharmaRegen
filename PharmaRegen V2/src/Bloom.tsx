import {useEffect,useRef,useState,type ReactNode} from 'react'
import {ArrowRight,ArrowUpRight,Pause,Play,Plus} from 'lucide-react'
import {money,type Data,type Service} from './catalog'
import {treatments} from './science/data'
import {ScienceArt} from './BloomArt'
import './bloom.css'

function Landing(){
 return <section className="cover">
  <img src="/pictures/hero.webp" srcSet="/pictures/hero-sm.webp 800w, /pictures/hero.webp 1774w" sizes="(max-width:700px) 1250px, 100vw" fetchPriority="high" alt=""/>
  <div>
   <h1>Regenerative care<br/>for hair &amp; skin</h1>
   <p>PRP, polynucleotides and advanced facial treatments.</p>
   <div className="cover-actions"><a className="btn" href="/booking">Book now <ArrowUpRight size={18}/></a><a className="btn outline" href="#featured">Explore treatments</a></div>
  </div>
 </section>
}

function Featured({services}:{services:Service[]}){
 const picks=['prp','skinpen','pn','standard'].flatMap(id=>services.filter(s=>s.id===id))
 return <section className="features" id="featured">
  <h2>Featured treatments</h2>
  <div>{picks.map(s=><a key={s.id} href={'/treatments/'+s.id}>
    <img loading="lazy" alt="" src={'/pictures/'+(s.id==='prp'?'hair-sm':s.id)+'.webp'}/>
    <div><h3>{s.name}</h3><p>{treatments[s.id].benefits}</p>
    <span>{s.enabled?money(s.prices[1])+' per session':'Information only'} <ArrowUpRight/></span></div>
  </a>)}</div>
  <a className="btn" href="/treatments">View all treatments <ArrowRight size={17}/></a>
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
  <h2>Your first visit</h2>
  <ol>{journey.map(([label,copy])=><li key={label}><h3>{label}</h3><p>{copy}</p></li>)}</ol>
 </section>
}

export function Bloom({data,children,prices}:{data:Data;children:ReactNode;prices:ReactNode}){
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
  <section className="introduction" id="introduction">
   <div><h2>Welcome to PharmaRegen</h2>
   <p>{data.settings.about||'Whether you’ve noticed your hair thinning or want to soften the appearance of acne scars, your first visit starts with a conversation. We’ll discuss what’s changed, which options may suit you and what each one costs.'}</p>
   <a className="textlink" href="/about">About the clinic <ArrowUpRight size={18}/></a></div>
   <img src="/pictures/consultation.webp" loading="lazy" alt="Illustration of a consultation"/>
  </section>
  <Featured services={data.services}/>
  <Finder services={data.services}/>
  <Research services={data.services}/>
  <section className="home-prices"><h2>Prices &amp; packages</h2>
   <p>Choose a price to see appointments. Prices are provisional and show the total for all visits.</p>{prices}
  </section>
  <Journey/>
  <section className="reassurance"><div><h2>Before your visit</h2><a href="/faq" className="textlink">All questions <ArrowRight/></a></div>{children}</section>
  <section className="invite">
   <h2>Plan your visit</h2>
   <p>Unsure where to start? <a href="/booking?consultation">Explore consultation options</a>.</p>
   <a className="btn" href="/booking">Book an appointment <ArrowRight/></a>
  </section>
 </div>
}
