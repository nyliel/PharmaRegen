import {useEffect,useState,lazy,Suspense,type ReactNode} from 'react'
import {ArrowUpRight,ArrowRight,ArrowLeft,Plus,ChevronRight} from 'lucide-react'
import {Header} from './Header'
import {Bloom} from './Bloom'

import {Brand as Identity} from './brand'
import {guides,money,pages,photo,type Data,type Layout,type Service} from './catalog'
import {treatments} from './science/data'

const Diagram=lazy(()=>import('./science/Diagram'))

function useClient(){
 const [ready,set]=useState(false)
 useEffect(()=>set(true),[])
 return ready
}
function Wordmark(){
 const ready=useClient(),fallback=<img src="/identity/P016/logo.svg" alt="PharmaRegen"/>
 return <a className="wordmark" href="/" aria-label="PharmaRegen home">{ready?<Identity/>:fallback}</a>
}
const departments=[['/hair','Hair & scalp'],['/skin','Skin & face']]
export function Footer({v=1,settings:s={}}:{v?:number;settings?:Data['settings']}){
 const sets=[['Explore',...departments.map(x=>x[0]),'/compare','/pricing','/science','/journal'],['Your visit','/booking','/manage','/preparation','/aftercare','/faq'],['The clinic','/about','/practitioners','/contact','/privacy','/cookies','/terms','/accessibility']]
 const names:Record<string,string>={...pages,'/booking':'Book appointment','/manage':'Manage booking','/terms':'Terms','/pricing':'Pricing','/science':'Our science','/faq':'FAQs','/practitioners':'Practitioners'}
 if(v===1)return <footer className="base clinic-footer">

  <section>
   <Wordmark/>
   {s.address&&<p>{s.address}</p>}
   {s.email&&<a href={'mailto:'+s.email}>{s.email}</a>}
   {s.phone&&<a href={'tel:'+s.phone.replace(/[^+0-9]/g,'')}>{s.phone}</a>}
   {s.hours&&<p>{s.hours}</p>}
   {s.instagram&&<a href={'https://www.instagram.com/'+s.instagram+'/'}>Instagram</a>}
   {s.facebook&&<a href={'https://www.facebook.com/'+s.facebook}>Facebook</a>}
   <p>Private clinic preview<br/>For demonstration use only</p>
  </section>
  {sets.map(([label,...urls])=><section key={label}><h3>{label}</h3>{urls.map(url=><a href={url} key={url}>{names[url]}</a>)}</section>)}
  <small>© PharmaRegen 2026 <a href="#top">Back to top ↑</a></small>
 </footer>
 return <footer className={'base base'+v}>
 <section><Wordmark/><p>Private clinic preview<br/>For demonstration use only</p>{[2,4,7,10].includes(v)&&<a className="btn" href="/booking">Book appointment <ArrowUpRight/></a>}</section>
 {sets.map(([label,...urls])=><section key={label}><h3>{label}</h3>{urls.map(url=><a key={url} href={url}>{names[url]}</a>)}</section>)}
 <small>© PharmaRegen 2026 <a href="#top">Back to top ↑</a></small>
 </footer>
}
function Hero({variant}:{variant:number}){
 const slides=[
 ['hero','Skin & hair clinic','The science of','skin & hair.','Personalised aesthetic treatments for your skin, hair and scalp. Explore the options and the evidence behind them.','Explore treatments','/treatments'],
 ['hair','Hair & scalp','Caring for','your scalp.','From scalp cleansing to platelet-rich plasma, see what each treatment involves and where the evidence stands.','Explore hair care','/hair'],
 ['skin','Skin & face','A closer look','at your skin.','Compare microneedling and HydraFacial, from the first step of your appointment to caring for your skin afterwards.','Explore skin care','/skin']
 ]
 const [index,go]=useState([4,9,14].includes(variant)?1:[5,10,15].includes(variant)?2:0)
 const [id,label,line,second,body,action,url]=slides[index]
 return <section className={'hero slide-'+id+' hero'+variant} aria-label="Highlights" aria-roledescription="carousel">
 <img className="panorama" key={id} alt="" fetchPriority="high" src={photo(id)} srcSet={photo(id+'-sm')+' 800w, '+photo(id)+' 1680w'} sizes="100vw"/>
 <div className="pitch" key={line} aria-live="polite">
 <div className="eyebrow">{label}</div>
 <h1>{line}<br/><em>{second}</em></h1><p>{body}</p>
 <div className="acts"><a className="btn" href={url}>{action} <ArrowRight/></a><a className="textlink" href="/science">Our science <ArrowUpRight/></a></div>
 </div>
 <div className="pager"><button aria-label="Previous highlight" onClick={()=>go((index+2)%3)}><ArrowLeft/></button>
 <span>0{index+1}</span><i><b style={{left:index*100/3+'%'}}/></i><span>03</span>
 <button aria-label="Next highlight" onClick={()=>go((index+1)%3)}><ArrowRight/></button></div>
 </section>
}
function Departments(){
 return <div className="pair">{departments.map(([url,name])=><a key={url} href={url}><img src={photo(url.slice(1)+'-sm')} alt="" loading="lazy"/><span>{name}</span><ArrowUpRight/></a>)}</div>
}
function FAQ({note}:{note:string}){
 const items=[
 ['Where should I start?','If your hair is thinning, speak to your GP about the cause first. For a facial, think about how your skin feels and what you would like to change. Bring those questions to a consultation.'],
 ['Does booking mean I’ve agreed to treatment?','No. You can ask about the risks, other options and likely costs, then decide in your own time. A clinician must assess suitability and discuss consent separately.'],
 ['Do I need to book a course?','No. Each treatment has a single-session price. A package sets out a total cost for several sessions. The number of visits you may need depends on your assessment.'],
 ['How can I change my appointment?','Use the private code from your confirmation on the Manage booking page. Your booking terms explain the deadline for changes.']]
 return <div className="questions">{items.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}{note&&<p>{note}</p>}</div>
}
function Steps(){
 return <ol className="steps">{[['Tell us what matters','Bring your questions, including what you’ve already tried.'],['Consider your options','Ask what the evidence means for you and how the risks compare.'],['Take time to decide','You can go ahead, think it over or choose to leave things as they are.']].map(([a,b])=><li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
}
function Illustration({id,v}:{id:string;v:number}){
 const ready=useClient()
 return <div className="figure">{ready&&<Suspense fallback={<p>Loading illustration…</p>}><Diagram id={id} variant={v}/></Suspense>}</div>
}
function Evidence({services,v}:{services:Service[];v:number}){
 const [id,choose]=useState(services[0]?.id)
 if(!id)return null
 const t=treatments[id]
 return <section className="lesson">
 <label>Choose a treatment <select value={id} onChange={e=>choose(e.target.value)}>{services.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
 <Illustration key={id} id={id} v={v}/>
 <h3>What do we know?</h3><p>{t.evidence}</p>
 <a className="textlink" href={'/treatments/'+id}>Read the full guide <ArrowUpRight/></a>
 </section>
}
export function Card({s,v}:{s:Service;v:number}){
 return <a href={'/treatments/'+s.id} className={'tile tile'+v}>
 <div><img loading="lazy" alt="" src={photo(s.id)} style={{viewTransitionName:'photo-'+s.id}}/></div>
 <section><small>{s.category==='skin'?'Skin & face':'Hair & scalp'}</small><h3>{s.name}</h3><p>{s.description}</p>
 <strong>{s.enabled?money(s.prices[1]):'Information only'} <span>{s.enabled?'per session · ':''}{s.minutes} min</span><ArrowUpRight/></strong></section></a>
}
function Grid({services,v}:{services:Service[];v:number}){
 return services.length?<div className={'tiles grid'+v}>{services.map(s=><Card s={s} v={v} key={s.id}/>)}</div>:<p>No treatments currently listed.</p>
}
function preselect(t:string,n:string){return ()=>{try{sessionStorage.setItem('pr-choice',JSON.stringify({t,n}))}catch{/* Booking still offers manual selection */}}}
function PriceList({services}:{services:Service[]}){
 return <div className="rates"><div><b>Treatment</b><b>Single</b><b>3 visits</b><b>6 visits</b></div>{services.map(s=><div key={s.id}><a href={'/treatments/'+s.id}>{s.name} <ArrowUpRight/>{s.id==='exosomes'&&<small> Information only</small>}</a>{[1,3,6].map(n=>s.prices[n]?<a aria-label={s.name+', '+n+' sessions '+money(s.prices[n])} key={n} onClick={s.enabled?preselect(s.id,String(n)):undefined} href={s.enabled?'/booking':'/treatments/'+s.id}>{money(s.prices[n])}</a>:<span key={n}>—</span>)}</div>)}</div>
}
function CTA(){return <section className="cta"><h2>Plan your visit</h2><a className="btn" href="/booking">Book appointment <ArrowUpRight/></a><a href="/manage" className="textlink">Manage booking</a></section>}
function Home({data,layout:l}:{data:Data;layout:Layout}){
 const {services,settings}=data
 if(l.Home===1)return <Bloom data={data} prices={<PriceList services={services}/>}><FAQ note={settings.faq}/></Bloom>
 const sections:Record<string,ReactNode>={
 areas:<><div className="sectiontitle"><h2>Our treatments</h2><a className="textlink" href="/treatments">View all treatments <ArrowRight/></a></div><Departments/></>,
 intro:<div className="split"><h2>At PharmaRegen</h2><div><p>{settings.about||'A treatment name rarely tells you what an appointment feels like. We’ll talk through each step with you, what it might change and where the research leaves room for doubt.'}</p><a href="/about" className="textlink">About the clinic <ArrowUpRight/></a></div></div>,
 lesson:<><h2>Beneath the surface</h2><Evidence services={services} v={l.Science}/></>,
 journey:<><h2>Your first visit</h2><Steps/></>,
 pricing:<><h2>Prices at a glance</h2><PriceList services={services}/></>,
 faq:<div className="split"><h2>Common questions</h2><FAQ note={settings.faq}/></div>,
 picks:<><h2>Explore the options</h2><Grid services={services.slice(0,3)} v={l.Cards}/></>,
 reading:<Journal/>,quick:<div className="quick">{[['/compare','Compare treatments'],['/pricing','Check prices'],['/booking','Find a time']].map(([a,b])=><a href={a} key={a}>{b}<ChevronRight/></a>)}</div>}
 const sequence=['areas','intro','lesson','journey','pricing','faq']
 const first=['areas','intro','quick','picks','areas','lesson','journey','pricing','reading','quick','intro','areas','faq','lesson','picks','journey','reading','pricing','quick','lesson'][l.Home-1]
 return <div className={'home home'+l.Home}><Hero variant={l.Home}/>{[first,...sequence.filter(k=>k!==first)].map(key=><section className={'block '+key} key={key}>{sections[key]}</section>)}<CTA/></div>
}
function Offering({s}:{s:Service}){
 return <div className="offer" id="options"><h2>{s.enabled?'Sessions & prices':'Information only'}</h2>
 <p>{s.enabled?'Select a total to see available times. You’ll arrange any further visits separately.':'This treatment is unavailable for booking.'}</p>
 {Object.entries(s.prices).map(([n,p])=><a key={n} onClick={s.enabled?preselect(s.id,n):undefined} href={s.enabled?'/booking':'/contact'}>{n==='1'?'Single session':n+' sessions'} <b>{money(p)}</b><ArrowUpRight/></a>)}
 <p>{s.consult?'Initial consultation required. ':''}Suitability and consent are discussed separately. Prices are provisional.</p>
 <a className="textlink" href="/booking?consultation">Consultation options <ArrowRight size={16}/></a></div>
}
function Detail({s,l}:{s:Service;l:Layout}){
 const t=treatments[s.id],v=l.Treatment
 const spacing:Record<string,string>={
  prp:'One published approach starts with three visits a month apart. Ask whether this applies to you and when to review progress.',
  pn:'A small scalp study used four visits, four weeks apart. The clinic has no confirmed schedule for this product.',
  skinpen:'A study of acne scars used three sessions four weeks apart. Your clinician can discuss timing once they have assessed your skin.',
  exosomes:'There is no confirmed protocol for this combination. It is not available to book.'
 }
 const copy=[['Who might benefit?',t.benefits],['What happens during a session?',t.experience],['How often should I come?',spacing[s.id]||'You can book a single visit. Ask your practitioner if and when to return, based on the products used and how your skin responds.'],['What does the evidence show?',t.evidence],['When should I seek advice first?',t.suitability],['What are the risks?',t.risks],['What about recovery and aftercare?',t.recovery+' Ask for written instructions before you leave.']]
 return <article className={'detail detail'+v}>
 <a className="textlink" href={'/'+s.category}><ArrowLeft/> {s.category==='hair'?'Hair & scalp':'Skin & face'}</a>
 <div className="detailtop"><div><h1>{s.name}</h1><p>{t.intro}</p><p className="duration">{s.minutes} minutes · {money(s.prices[1])} per session{!s.enabled&&" · Information only"}</p>
 <a href="#options" className="btn">{s.enabled?'View prices & book':'View limitations'} <ArrowRight/></a></div>
 <img style={{viewTransitionName:'photo-'+s.id}} src={photo(s.id)} alt=""/></div>
 <div className="detailbody">
 <div className="split"><div className="questions"><h2>Before you decide</h2>{copy.map(([q,a],i)=><details key={q} open={v===4||v===8||i===0}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div><Offering s={s}/></div>
 <section className="explain"><h2>{['pn','exosomes'].includes(s.id)?'How it’s studied':'How it works'}</h2><Illustration id={s.id} v={l.Science}/></section>
 <section className="bibliography"><h3>Further reading</h3>{t.sources.map(a=><a key={a.url} href={a.url}>{a.title} <ArrowUpRight/></a>)}<a href="/aftercare">Aftercare guidance <ArrowRight/></a></section>
 </div></article>
}
function Compare({services}:{services:Service[]}){
 const [left,pick]=useState(services[0]?.id),[right,change]=useState(services[1]?.id||left)
 return <div className="comparison">{services.length>0&&[left,right].map((id,i)=>{
 const s=services.find(s=>s.id===id)!,t=treatments[id]
 return <section key={i}><select aria-label={'Option '+(i+1)} value={id} onChange={e=>(i?change:pick)(e.target.value)}>{services.map(x=><option value={x.id} key={x.id}>{x.name}</option>)}</select><img src={photo(id)} alt=""/><h3>{s.name}</h3><b>{money(s.prices[1])} per session</b>{id==="exosomes"&&<p>{s.description}</p>}<p>{t.intro}</p><h3>Evidence</h3><p>{t.evidence}</p><h3>Risks and recovery</h3><p>{t.risks} {t.recovery}</p><a className="textlink" href={'/treatments/'+id}>Full guide <ArrowUpRight/></a></section>
 })}</div>
}
function Journal(){return <section><h2>From the journal</h2><div className="entries">{guides.map(([slug,title,id])=><a key={slug} href={'/journal/'+slug}><img loading="lazy" alt="" src={photo(id)}/><h3>{title}</h3><ArrowUpRight/></a>)}</div></section>}
function Catalog({services,l,path}:{services:Service[];l:Layout;path:string}){
 const [q,set]=useState('')
 const list=services.filter(s=>(path==='/treatments'||'/'+s.category===path)&&(s.name+' '+s.description).toLowerCase().includes(q.toLowerCase()))
 const v=l.Catalogue
 return <div className={'listing listing'+v}>
 <div className="filters">{[['/treatments','All'],...departments,['/compare','Compare']].map(([u,n])=><a key={u} aria-current={path===u?'page':undefined} href={u}>{n}</a>)}<input type="search" aria-label="Search treatments" placeholder="Search treatments" value={q} onChange={e=>set(e.target.value)}/></div>
 {v===4&&<Departments/>}
 {v===6&&<PriceList services={list}/>}
 {v===8&&list[0]&&<Card s={list[0]} v={3}/>}
 {v===5?['hair','skin'].map(c=><details key={c} open><summary>{c==='hair'?'Hair & scalp':'Skin & face'}</summary><Grid services={list.filter(s=>s.category===c)} v={l.Cards}/></details>):<Grid services={list.slice(v===8?1:0)} v={v===3?2:v===9?6:l.Cards}/>}
 </div>
}
function About({v,note}:{v:number;note:string}){
 return <div className={'bio bio'+v}><img alt="Illustrative consultation" src={photo('consultation')}/><section><h2>Start with a conversation</h2><p>{note||'You may already have a treatment in mind. You may simply have noticed a change in your skin or hair and want to understand it. Either is a good place to begin.'}</p><p>Our guides explain what happens at an appointment and what researchers have found so far. Read them at your own pace, then bring your questions to a practitioner.</p><a className="textlink" href="/practitioners">About our practitioners <ArrowRight/></a></section><Steps/></div>
}
function Contact({settings:s,v}:{settings:Data['settings'];v:number}){
 return <div className={'bio contact contact'+v}><img alt="" src={photo('standard')}/><section><h2>Speak to the clinic</h2>
 {s.email&&<a href={'mailto:'+s.email}>{s.email}</a>}{s.phone&&<a href={'tel:'+s.phone.replace(/[^+0-9]/g,'')}>{s.phone}</a>}
 <p>{s.address||'The clinic address and contact details will appear here once confirmed.'}</p><p>{s.hours}</p><p>Please keep medical information out of general enquiries.</p><a className="btn" href="/booking">View appointments <ArrowRight size={17}/></a></section>
 <section><h3>Already booked?</h3><p>Use your private code to check or change the time.</p><a className="textlink" href="/manage">Manage booking <ArrowRight/></a><p><a href="/faq">Read common questions</a></p></section></div>
}
function Inside({path,data,l}:{path:string;data:Data;l:Layout}){
 const {settings:s,services}=data
 const service=services.find(x=>'/treatments/'+x.id===path)
 if(service)return <Detail s={service} l={l}/>
 const guide=guides.find(x=>'/journal/'+x[0]===path)
 let body:ReactNode
 switch(path){
 case '/hair':case '/skin':case '/treatments':body=<Catalog services={services} path={path} l={l}/>;break
 case '/compare':body=<Compare services={services}/>;break
 case '/pricing':body=<><p>Provisional prices in pounds. Package prices show the total for all visits. Choose a price to see times.</p><PriceList services={services}/></>;break
 case '/about':body=<About v={l.About} note={s.about}/>;break
 case '/practitioners':body=<><p>We’ll publish practitioner names, roles and relevant registration details once verified. Before agreeing to treatment, ask who will perform it, what training they have and who will provide follow-up care.</p><a href="/contact">Contact the clinic</a></>;break
 case '/faq':body=<FAQ note={s.faq}/>;break
 case '/science':body=<><p>Explore a treatment step by step. A diagram shows how a process may work. Clinical studies help us understand what difference it might make.</p><Evidence services={services} v={l.Science}/></>;break
 case '/contact':body=<Contact settings={s} v={l.Contact}/>;break
 case '/journal':body=<Journal/>;break
 case '/preparation':body=<><p>Check your appointment type and bring a list of medicines, allergies and recent procedures. Ask your practitioner for preparation instructions specific to the product and your skin or scalp. Keep taking prescribed medicines unless your prescriber advises otherwise.</p><p>Tell the clinic if you feel unwell or notice irritation where you expect treatment. Ask about recovery time before making plans.</p></>;break
 case '/aftercare':body=<><p>Follow the written plan from your practitioner. Check when you can wash the area, resume skin products or exercise, and who to contact out of hours.</p><p>If symptoms worsen, seek medical advice promptly. For urgent medical help in England use <a href="https://111.nhs.uk/">NHS 111</a>. For a life-threatening emergency call <a href="https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/">999</a>.</p><div className="questions">{services.map(x=><details key={x.id}><summary>{x.name}<Plus/></summary><p>{treatments[x.id].recovery}</p></details>)}</div></>;break
 case '/privacy':body=<><p>This local demonstration accepts fictional information only. Appointment details and contact information stay in the local database for scheduling and administration. Authorised staff can view them. Only export records to approved, secure storage. A private booking code may stay in your browser tab. Close the private view after use. No advertising or analytics services are connected.</p><p>{s.privacy||'Before opening to patients the clinic must publish its controller details, processing purposes, legal bases, retention periods, rights and complaints process.'}</p></>;break
 case '/cookies':body=<p>The staff area uses a session cookie for authentication. This tab holds your treatment choice as you start a booking. During and after confirmation it can store a private access code to recover or manage your visit. Use Close private view when you finish, particularly on a shared device. The owner studios store design preferences in this browser. Clear site data to remove saved preferences. There are no advertising cookies in this preview.</p>;break
 case '/terms':body=<p>{s.terms||'This demonstration makes no real reservation or payment. For a simulated change or cancellation use the private code before the deadline shown at booking. A real appointment would require a suitability assessment and a separate consent discussion.'}</p>;break
 case '/accessibility':body=<><p>Use Tab to move between controls and Enter or Space to activate buttons. Your device’s reduced motion preference limits animation. Treatment guides include written explanations alongside the drawings.</p><a href="/contact">Request another format</a></>;break
 default:body=guide?<section className="reading"><img alt="" src={photo(guide[2])}/><h2>{guide[3]}</h2><p>{guide[4]}</p><h2>{guide[5]}</h2><p>{guide[6]}</p>{services.some(s=>s.id===guide[2])&&<a href={'/treatments/'+guide[2]}>Treatment guide and references</a>} · <a href="/compare">Compare options</a></section>:<p>This address may have changed. <a href="/">Go to the homepage</a></p>
 }
 return <><h1>{pages[path]||'Page unavailable'}</h1>{body}</>
}
export default function Public({path,data,layout:l,children}:{path:string;data:Data;layout:Layout;children?:ReactNode}){
 return <div className="website" id="top"><a href="#main" className="skip">Skip to content</a><Header services={data.services} v={l.Navigation} path={path}/>
 <main id="main">{children||(path==='/'?<Home data={data} layout={l}/>:<div className="inset"><Inside path={path} data={data} l={l}/></div>)}</main>
 <Footer v={l.Footer} settings={data.settings}/></div>
}
