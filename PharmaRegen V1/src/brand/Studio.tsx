import {useState} from 'react'
import './fonts.css'
import {Brand,BrandControls,ownerConfig,palettes,setBrand,tokens,useBrand} from './index'
import logos from './logos.json'
import './studio.css'

const criteria=['Originality','Memorability','Legibility','Scalability','Premium appeal','Medical credibility','Brand suitability']
const families=[...new Set(logos.map(l=>l.family))]
type Feedback=Record<string,{vote?:string;notes?:string;compare?:boolean}>
const reviewKey='pr-logo-votes'
function feedback():Feedback{
 try{return JSON.parse(localStorage.getItem(reviewKey)||'{}')||{}}catch{return {}}
}
function download(){
 const prefs=ownerConfig()
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify({brand:prefs,tokens:tokens(prefs),feedback:feedback(),assessment:logos.map(({id,name,rank,scores})=>({id,name,rank,scores:Object.fromEntries(criteria.map((criterion,i)=>[criterion,scores[i]]))}))},null,2)],{type:'application/json'}))
 link.download='PharmaRegen-brand-review.json'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function Logos(){
 const [q,setQ]=useState('')
 const [family,setFamily]=useState('All families')
 const [show,setShow]=useState('All concepts')
 const [background,setBackground]=useState('#f5f3f0')
 const [mode,setMode]=useState('Colour')
 const [scene,setScene]=useState('Artwork')
 const [saved,save]=useState<Feedback>(feedback)
 const {logo}=useBrand()
 function update(id:string,patch:Feedback[string]){
   const data={...feedback(),[id]:{...saved[id],...patch}}
   save(data)
   localStorage.setItem(reviewKey,JSON.stringify(data))
 }
 const count=Object.values(saved).filter(f=>f?.compare).length
 const selected=logos.filter(l=>{
   if(show==='Compare')return saved[l.id]?.compare
   if(family!=='All families'&&l.family!==family)return false
   if(![l.name,l.id].some(s=>s.toLowerCase().includes(q.trim().toLowerCase())))return false
   if(show==='Top ten')return l.rank<=10
   if(show==='Final three')return l.rank<=3
   return show==='All concepts'||saved[l.id]?.vote===show
 }).sort((a,b)=>['Top ten','Final three'].includes(show)?a.rank-b.rank:0)
 function select(label:string,values:string[],value:string,onChange:(s:string)=>void){
  return <label>{label}<select value={value} onChange={e=>onChange(e.target.value)}>{values.map(v=><option key={v}>{v}</option>)}</select></label>
 }
 const [r,g,b]=background.slice(1).match(/../g)!.map(c=>parseInt(c,16))
 const dark=r*.299+g*.587+b*.114<134
 const variant=mode==='Colour'?'logo':mode==='Black'?'black':'reverse'
 return <>
  <div className="id-tools">
   <label>Find a design<input type="search" placeholder="P001 or Frond" value={q} onChange={e=>setQ(e.target.value)}/></label>
   {select('Family',['All families',...families],family,setFamily)}
   {select('Collection',['All concepts','Top ten','Final three','Favourites','Rejected','Compare'],show,setShow)}
   {select('Application',['Artwork','Website header','Signage','Social profile'],scene,setScene)}
   {select('Ink',['Colour','Black','White'],mode,v=>{setMode(v);if(v==='White'&&!dark)setBackground('#0f1f1d');if(v!=='White'&&dark)setBackground('#f5f3f0')})}
   <label>Ground<input type="color" value={background} onChange={e=>setBackground(e.target.value)}/></label>
  </div>
  <div className="id-line"><span role="status">{selected.length} of 100 designs</span><button onClick={()=>setShow(show==='Compare'?'All concepts':'Compare')}>{show==='Compare'?'Show collection':'Compare ('+count+')'}</button><button onClick={()=>{setFamily('All families');setQ('');setShow('All concepts')}}>Clear filters</button><a href="/identity/sheet.png" download>Contact sheet</a></div>
  {selected.length===0&&<p>{show==='Compare'?'Select Compare on two or more designs to see them here.':'No matches. Try clearing your filters.'}</p>}
  <div className={'id-grid '+(show==='Compare'?'paired':'')}>{selected.map(l=>{
   const f=saved[l.id]||{}
   const base='/identity/'+l.id+'/'
   const image=<img alt={'PharmaRegen, '+l.name} loading="lazy" src={base+variant+'.svg'}/>
   return <article key={l.id}>
    <div className="id-line"><b>{l.id} · {l.name}</b><small>{l.rank<=10?'Shortlist · '+l.rank+'/10':l.family}</small></div>
    <div className="id-canvas" data-scene={scene} style={{backgroundColor:background,color:dark?'white':'#18211f'}}>
     {scene==='Website header'?<div>{image}<span>Skin　 Hair　 ☰</span></div>:scene==='Social profile'?<div><img className="id-avatar" alt="Profile symbol" src={base+'icon.svg'} style={{filter:variant==='logo'?'none':variant==='black'?'grayscale(1) contrast(4)':'grayscale(1) contrast(4) invert(1)'}}/><span>PharmaRegen<br/><small>Hair & skin</small></span></div>:image}
    </div>
    <div className="id-decision">
     {['Favourites','Rejected'].map((vote,i)=><button key={vote} aria-pressed={f.vote===vote} onClick={()=>update(l.id,{vote:f.vote===vote?undefined:vote,compare:f.vote===vote?f.compare:i===0})}>{i?'Reject':'Favourite'}</button>)}
     <button aria-pressed={!!f.compare} onClick={()=>update(l.id,{compare:!f.compare})}>Compare</button>
     <button aria-pressed={logo===l.id} onClick={()=>setBrand({logo:l.id})}>{logo===l.id?'In use':'Use'}</button>
    </div>
    <details open={show==='Compare'}><summary>Score {l.scores.reduce((a,b)=>a+b,0)}/63 · Notes & files</summary>
      <p>{l.idea}</p>
      <dl>{criteria.map((name,i)=><div key={name}><dt>{name}</dt><dd>{l.scores[i]}/9</dd></div>)}</dl>
      <label>Feedback on {l.id}<textarea maxLength={2000} value={f.notes||''} onChange={e=>update(l.id,{notes:e.target.value})}/></label>
      <div className="id-line">{['logo','black','reverse','icon'].map(name=><div key={name}>{name} {['svg','png'].map(ext=><a key={ext} href={base+name+'.'+ext} download={l.id+'-'+name+'.'+ext}>{ext.toUpperCase()} </a>)}</div>)}</div>
    </details>
   </article>
  })}</div>
 </>
}
function Preview(){
 const config=useBrand()
 const [day,setDay]=useState(0)
 return <div className="id-lab"><aside>
   <h2>{palettes[config.palette][0]}</h2>
   <div className="id-chips">{palettes[config.palette].slice(1).map((colour,slot)=><span title={colour} style={{backgroundColor:colour}} key={slot}/>)}</div>
   <BrandControls/>
   <p>Your choices update the website in this browser. To share a combination, copy the settings into the admin website editor.</p>
   <details><summary>Design tokens</summary><dl>{Object.entries(tokens(config)).map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></details>
  </aside>
  <section className="id-site">
   <div className="id-mast"><a href="/"><Brand/></a><a href="/treatments">Treatments</a><a href="/booking">Book</a></div>
   <div className="id-opening">
    <p>Hair, scalp & skin</p><h2>Where would you like to start?</h2><a className="id-action" href="/compare">Compare treatments</a>
   </div>
   <div className="id-cards">
    <article><img src="/pictures/prp.webp" alt=""/><h3>Platelet-rich plasma</h3><p>One session · £175</p><a href="/treatments/prp">About PRP →</a></article>
    <article><img src="/pictures/standard.webp" alt=""/><h3>HydraFacial Standard</h3><p>One session · £119</p><a href="/treatments/standard">About the facial →</a></article>
   </div>
   <div className="id-example"><h3>Choose a time</h3><p>Booking form preview · Sample availability</p>
    <div className="id-line">{['10.00','11.30','14.00'].map((t,i)=><button key={t} aria-pressed={day===i} onClick={()=>setDay(i)}>{t}</button>)}</div>
    <label>Sample name<input readOnly value="Alex Example"/></label>
    <a className="id-action" href="/booking">Open booking demo</a>
   </div>
   <div className="id-tail"><Brand reverse/><a href="/contact">Contact</a><a href="/privacy">Privacy</a></div>
  </section>
 </div>
}
export default function Studio(){
 const logosPage=location.pathname==='/studio/logos'
 return <main className="id-app">
  <nav><a href="/portal">← Presentation</a><a href="/studio/logos" aria-current={logosPage?'page':undefined}>Logos</a><a href="/studio/brand" aria-current={!logosPage?'page':undefined}>Brand</a><a href="/studio/website">Website</a><button onClick={download}>Export decisions</button></nav>
  <h1>{logosPage?'Logo studio':'Brand studio'}</h1>
  <p>{logosPage?'The approved mark is P016 Trace Lab. Try the final three on a sign, then compare them in black.':'Try a different finish, or change the whole identity. Your choices will stay on this device.'}</p>
  <p className="id-notice">Private review only. Confirm the right to use the name with the owner of <a href="https://www.ipo.gov.uk/tm/t-tmj/tm-journals/2025-044/UK00004255773.html">UK00004255773</a> before publication.</p>
  {logosPage?<Logos/>:<Preview/>}
 </main>
}
