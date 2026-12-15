import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock, Copy, LockKeyhole, ReceiptText } from 'lucide-react'
import { DateTime } from 'luxon'
import { money,photo } from '../catalog'
import type { Config } from '../../server/rules'
import './clinic.css'

export type Props={variant?:number,confirmation?:number}
export type Visit={id:string,starts:string,visit:number,provider:string,name:string,minutes:number,status:string,reminder:string,sent:boolean}
export type Order={id:string,title:string,treatment:string,amount:number,quantity:number,contact:{name:string,email:string},created:string,consult:boolean,deadline:number,visits:Visit[]}
type Catalogue=Pick<Config,'services'|'settings'> & Pick<Config['schedule'],'window'|'notice'|'cancel'|'consultMinutes'> & {today:string}
type Slot={time:string,provider:string,name:string,minutes:number}
type When=Slot&{date:string}
type Diary={date:string,slots:Slot[]}
export const uk=(value:string)=>DateTime.fromISO(value,{zone:'Europe/London',locale:'en-GB'})
export const friendly=(value:string)=>uk(value).toFormat("EEE d MMM yyyy · HH:mm ZZZZ")
export const active=(v:Visit)=>['confirmed','rescheduled','pending'].includes(v.status)
export class ApiError extends Error{
  constructor(message:string,public status:number){super(message)}
}
export async function request<T=any>(route:string,body?:unknown):Promise<T>{
  let r:Response,data:any
  try{
    r=await fetch('/api/'+route,body===undefined?{cache:'no-store'}:{
      method:'POST',headers:{'Content-Type':'application/json','x-clinic':'1'},body:JSON.stringify(body)
    })
    data=await r.json()
  }catch{throw new ApiError('Connection interrupted. Check your network and try again.',0)}
  if(!r.ok)throw new ApiError(data.error||'Request failed. Please try again.',r.status)
  return data
}
export const Notice=({error}:{error:string})=>error?<div className="clinic-warning" role="alert">{error}</div>:null
function newCode(){
  return [...crypto.getRandomValues(new Uint8Array(32))].map(n=>n.toString(16).padStart(2,'0')).join('')
}
export function Calendar({catalogue,treatment,consult,onChange,choice,visit,code}:{
  catalogue:Pick<Catalogue,'today'|'window'>,treatment:string,consult:boolean,onChange:(s?:When)=>void,choice?:When,visit?:Visit,code?:string
}){
  const [offset,move]=useState(choice?Math.floor(uk(choice.date).diff(uk(catalogue.today),'days').days/14)*14:0)
  const [selected,setDate]=useState(choice?.date)
  const [days,setDays]=useState<Diary[]>([])
  const [loading,setLoading]=useState(true)
  const [reload,setReload]=useState(0)
  const [error,fail]=useState('')
  const date=uk(catalogue.today).plus({days:offset}).toISODate()
  useEffect(()=>{
    let stale=false
    setLoading(true);fail('')
    request<Diary[]>('slots',{treatment,consult,date,count:14,visit:visit?.id,code}).then(rows=>{
      if(stale)return
      setDays(rows)
      setDate(current=>rows.find(x=>x.date===current&&x.slots.length)?.date??rows.find(x=>x.slots.length)?.date)
    }).catch(e=>{if(!stale)fail(e.message)}).finally(()=>{if(!stale)setLoading(false)})
    return ()=>{stale=true}
  },[date,treatment,consult,reload,visit?.id,code])
  const page=(x:number)=>{onChange();move(x)}
  const current=days.find(d=>d.date===selected)
  const times=current?.slots.filter(s=>s.time!==visit?.starts)??[]
  return <div className="clinic-calendar">
    <div className="clinic-row">
      <button type="button" className="clinic-icon" disabled={!offset} onClick={()=>page(offset-14)} aria-label="Earlier dates"><ChevronLeft/></button>
      <strong>{uk(date!).toFormat('d MMM')} – {uk(date!).plus({days:13}).toFormat('d MMM yyyy')}</strong>
      <button type="button" className="clinic-icon" disabled={offset+14>catalogue.window} onClick={()=>page(offset+14)} aria-label="Later dates"><ChevronRight/></button>
    </div>
    {error?<><Notice error={error}/><button className="clinic-link" type="button" onClick={()=>setReload(x=>x+1)}>Try again</button></>:loading?<p role="status">Checking the diary…</p>:<>
      <div className="clinic-days">{days.map(d=><button key={d.date} type="button" title={uk(d.date).toFormat('cccc d MMMM')} aria-pressed={selected===d.date} disabled={!d.slots.length}
        onClick={()=>{onChange();setDate(d.date)}}><small>{uk(d.date).toFormat('ccc')}</small> <b>{uk(d.date).day}</b> <span className="clinic-vh">{uk(d.date).toFormat('MMMM')}</span></button>)}</div>
      <div className="clinic-row"><strong>{selected?uk(selected).toFormat('cccc d MMMM'):'No dates available'}</strong><small>UK time</small></div>
      <div className="clinic-times">{times.map(s=><button key={s.provider+s.time} type="button"
        onClick={()=>onChange({...s,date:selected!})} aria-pressed={choice?.time===s.time&&choice?.provider===s.provider}>
        {uk(s.time).toFormat('HH:mm')}{times.some(t=>t.provider!==s.provider)&&<small>{s.name}</small>}</button>)}</div>
      {!times.length&&<p role="status">No other times available. Try another date or contact the clinic.</p>}
      {choice&&<small aria-live="polite">{friendly(choice.time)} · {choice.name}</small>}
    </>}
  </div>
}

function BookingForm({c,manual=false,onComplete}: {c:Catalogue,manual?:boolean,onComplete?:(order:Order,code:string)=>void}){
  const [query]=useState(()=>{
    try{return new URLSearchParams(!manual&&JSON.parse(sessionStorage.getItem('pr-choice')||'{}')||{})}
    catch{return new URLSearchParams()}
  })
  useEffect(()=>{if(!manual)sessionStorage.removeItem('pr-choice')},[manual])
  const trap=useRef<HTMLInputElement>(null)
  const offered=c.services.filter(s=>s.enabled)
  const key='clinic.pending'
  const pending=!manual&&sessionStorage.getItem(key)
  const [id,select]=useState(query.get('t')||'')
  const s=offered.find(t=>t.id===id)
  const [n,choose]=useState((Number(query.get('n'))||1) as 1|3|6)
  const qty=s?.prices[n]?n:1
  const [step,show]=useState(0)
  const [choice,pick]=useState<When>()
  const [contact,setContact]=useState({name:'',email:''})
  const [error,fail]=useState('')
  const [busy,setBusy]=useState(false)
  const [retry,setRetry]=useState(false)
  const ref=useRef<HTMLHeadingElement>(null)
  const code=useRef('')
  const amount=s?.prices[qty]??0
  const headings=['Choose a treatment','Find a time','Your details','Check your visit']
  const go=(x:number)=>{
    fail('');show(x)
    requestAnimationFrame(()=>ref.current?.focus())
  }
  const complete=(o:Order,k:string)=>{
    if(onComplete)return onComplete(o,k)
    sessionStorage.removeItem(key)
    sessionStorage.setItem('clinic.access',k)
    location.assign('/confirmation')
  }
  async function reserve(){
    if(busy||!s||!choice)return
    setBusy(true);fail('')
    const k=code.current||newCode()
    code.current=k
    if(!manual)sessionStorage.setItem(key,k)
    try{
      const order=await request<Order>(manual?'manual':'reserve',{...choice,code:k,treatment:id,quantity:qty,amount,contact,consult:s.consult,deadline:c.cancel,accepted:true,website:trap.current?.value??''})
      complete(order,k)
    }catch(e:any){
      fail(e.message)
      if(e.status&&e.status<500){
        if(!manual)sessionStorage.removeItem(key)
        if(e.status===409){pick(undefined);show(1)}
      }else setRetry(true)
    }finally{setBusy(false)}
  }
  async function restore(){
    if(!pending)return
    setBusy(true)
    try{complete(await request('manage',{code:pending}),pending)}
    catch(e:any){if(e.status===404)sessionStorage.removeItem(key);fail(e.message)}finally{setBusy(false)}
  }
  return <>
    <div className="clinic-row"><p className="clinic-kicker">Private demonstration · Fictional details only</p>{!manual&&<a className="clinic-link" href="/manage">Manage a booking</a>}</div>
    <ol className="clinic-progress">{['Treatment','Date & time','Details','Review'].map((title,i)=>
      <li key={title}><button type="button" disabled={i>step||busy||retry} aria-current={step===i?'step':undefined} onClick={()=>go(i)}>
        <span>{i<step?<Check size={14}/>:i+1}</span>{title}</button></li>)}</ol>
    <div className="clinic-layout">
      <form className="clinic-panel" onSubmit={e=>{e.preventDefault();if(step===3)void reserve();else go(step+1)}}>
        <label className="clinic-vh" aria-hidden="true">Leave blank<input type="text" name="website" ref={trap} tabIndex={-1} autoComplete="off"/></label>
        <h1 ref={ref} tabIndex={-1}>{headings[step]}</h1>
        {pending&&!code.current&&<p>An earlier confirmation was interrupted. <button type="button" className="clinic-link" disabled={busy} onClick={restore}>Check reservation</button></p>}
        <div key={step} className="clinic-enter">
          {step===0&&<>
            {(['hair','skin'] as const).map(category=><fieldset key={category}><legend>{category==='hair'?'Hair and scalp':'Skin and facial aesthetics'}</legend>
              {offered.filter(t=>t.category===category).map(t=><label className="clinic-select" key={t.id}>
                <input type="radio" required name="service" value={t.id} checked={t.id===s?.id} onChange={()=>{select(t.id);choose(1);pick(undefined)}}/>
                <span>{t.name}</span><b>{money(t.prices[1])}</b>
              </label>)}</fieldset>)}
            {s&&Object.keys(s.prices).length>1&&<fieldset><legend>Number of sessions</legend>
              <div className="clinic-pack">{Object.entries(s.prices).map(([num,price])=>
                <button key={num} type="button" aria-pressed={qty===Number(num)} onClick={()=>choose(Number(num) as 1|3|6)}>{num} session{num==='1'?'':'s'} <b>{money(price)}</b></button>)}</div></fieldset>}
            {!offered.length&&<p>Online reservations are unavailable. Please contact the clinic.</p>}
          </>}
          {step===1&&s&&<Calendar catalogue={c} treatment={s.id} consult={s.consult} onChange={pick} choice={choice}/>}
          {step===2&&<>
            <p>Use a fictional name and email for this preview. Please leave out medical details.</p>
            <label>Full name<input required type="text" autoComplete="off" minLength={2} maxLength={80} value={contact.name} onChange={e=>setContact({...contact,name:e.target.value})}/></label>
            <label>Email address<input required type="email" autoComplete="off" maxLength={254} value={contact.email} onChange={e=>setContact({...contact,email:e.target.value})}/></label>
            <small>For appointment administration only. <a className="clinic-link" href="/privacy" target="_blank" rel="noreferrer">Privacy notice</a></small>
          </>}
          {step===3&&s&&choice&&<>
            <p>{s.name} · {qty} session{qty===1?'':'s'}</p>
            <p><strong>{s.consult?'Initial consultation':'Appointment'} · {friendly(choice.time)}</strong><br/>{choice.name} · {choice.minutes} min</p>
            <p>{contact.name}<br/>{contact.email}</p>
            <p>Change or cancel online up to {c.cancel} hours before the visit. No payment is taken.</p>
            <label className="clinic-check"><input type="checkbox" required/><span>I’ve read the <a className="clinic-link" href="/terms" target="_blank" rel="noreferrer">booking terms</a>. This is a demonstration. Any treatment would require a clinical assessment and separate consent.</span></label>
          </>}
          <Notice error={error}/>
          <div className="clinic-actions">
            {step>0&&<button type="button" className="clinic-light" disabled={busy||retry} onClick={()=>go(step-1)}><ArrowLeft size={16}/> Back</button>}
            <button className="clinic-button" type="submit" disabled={busy||!s||step>0&&!choice||Boolean(pending&&!code.current)}>
              {busy?'Checking…':step===3?retry?'Retry confirmation':'Confirm demo booking':'Continue'} <ArrowRight size={16}/>
            </button>
          </div>
        </div>
      </form>
      <aside className="clinic-aside">
        {s&&<img src={photo(s.id)} alt=""/>}
        <p className="clinic-kicker">Your visit</p>
        <h2>{s?s.name:'A place in the diary'}</h2>
        <p>{s?s.description:'Choose the treatment you’d like to discuss. A practitioner would check suitability before any treatment.'}</p>
        {s&&<>
          <p><Clock size={16}/> {s.consult?c.consultMinutes:s.minutes} min · {s.consult?'Initial consultation':'Demo duration'}</p>
          <p><CalendarDays size={16}/> {choice?friendly(choice.time):'Choose a date next'}</p>
          <div className="clinic-row"><span>{qty} session{qty===1?'':'s'}</span><strong>{money(amount)}</strong></div>
          <small>Provisional treatment price. {s.consult?'Your first visit is a consultation. Its fee is unconfirmed.':qty>1?'Reserve the first session now and arrange the rest after each visit.':''}</small>
        </>}
        <small><LockKeyhole size={14}/> No payment today</small>
      </aside>
    </div>
  </>
}

export function PrivateLink({code}:{code:string}){
  const [copied,done]=useState(false)
  return <>
    <p>Anyone with your private link can view and change this reservation. Store it securely.</p>
    <label>Private code<input readOnly value={code} onFocus={e=>e.target.select()}/></label>
    <button type="button" className="clinic-light" onClick={async()=>{
      try{await navigator.clipboard.writeText(location.origin+'/manage#'+code);done(true)}catch{done(false)}
    }}><Copy size={15}/>{copied?'Link copied':'Copy private link'}</button>
  </>
}

export function ManageVisits({c,o,code,update,staff=false}:{c:Pick<Catalogue,'today'|'window'>,o:Order,code?:string,update:(o:Order)=>void,staff?:boolean}){
  const [editing,edit]=useState<Visit|'next'>()
  const [choice,pick]=useState<When>()
  const [error,fail]=useState('')
  const [busy,setBusy]=useState(false)
  const visits=o.visits.filter(v=>v.status!=='cancelled')
  const last=visits.at(-1)
  const n=last?last.visit+1:o.consult?0:1
  const next=(!last||last.status==='completed')&&n<=o.quantity
  const change=async(action:string,v?:Visit)=>{
    if(busy)return
    if(['cancelled','no-show','completed'].includes(action)&&!window.confirm(action==='cancelled'?'Cancel this appointment?':'Mark this appointment as '+action+'?'))return
    setBusy(true);fail('')
    try{
      const result=await request<Order>(staff?'edit':'change',{code,order:o.id,id:v?.id,previous:v?.starts,action,when:choice})
      edit(undefined);pick(undefined);update(result)
    }catch(e:any){fail(e.message)}finally{setBusy(false)}
  }
  return <>
    <h2>{o.title}</h2>
    <p>{o.quantity} session{o.quantity>1?'s':''} · {money(o.amount)} · {o.visits.filter(v=>v.visit&&v.status==='completed').length} completed</p>
    <p>{o.contact.name}<br/>{o.contact.email}</p>
    {o.visits.map(v=><div className="clinic-visit" key={v.id}>
      <div className="clinic-row"><strong>{v.visit?'Session '+v.visit:'Consultation'}</strong><small>{v.status}</small></div>
      <p>{friendly(v.starts)}<br/>{v.name} · {v.minutes} minutes</p>
      {active(v)&&!editing&&(staff||+uk(v.starts)-Date.now()>=o.deadline*3600000?<div className="clinic-actions">
        <button className="clinic-light" disabled={busy} onClick={()=>edit(v)}>Reschedule</button>
        <button className="clinic-link" disabled={busy} onClick={()=>change('cancelled',v)}>Cancel visit</button>
        {staff&&[v.status==='pending'?'confirmed':'pending','completed','no-show',...(!v.sent?['sent']:[])].map(a=>
          <button className="clinic-link" key={a} disabled={busy} onClick={()=>change(a,v)}>Mark {a==='sent'?'reminder sent':a}</button>)}
      </div>:<p>The online deadline has passed. Please contact the clinic.</p>)}
    </div>)}
    {next&&!editing&&<button className="clinic-button" onClick={()=>edit('next')}>Arrange {n?'session '+n:'a consultation'}</button>}
    {editing&&<>
      <Calendar catalogue={c} treatment={o.treatment} consult={editing==='next'?n===0:!editing.visit} choice={choice} onChange={pick} visit={editing==='next'?undefined:editing} code={code}/>
      <div className="clinic-actions">
        <button className="clinic-light" disabled={busy} onClick={()=>{pick(undefined);edit(undefined)}}>Keep details</button>
        <button className="clinic-button" disabled={!choice||busy} onClick={()=>editing==='next'?change('next'):change('rescheduled',editing)}>Confirm new time</button>
      </div>
    </>}
    <Notice error={error}/>
    <small>Online changes close {o.deadline} hours before each visit.</small>
  </>
}

function Manage({c,variant}:{c:Catalogue,variant:number}){
  const confirmation=location.pathname==='/confirmation'
  const [code,setCode]=useState('')
  const [o,set]=useState<Order>()
  const [error,fail]=useState('')
  const load=async(k:string)=>{
    fail('')
    try{
      set(await request('manage',{code:k}))
      sessionStorage.setItem('clinic.access',k)
    }catch(e:any){fail(e.message)}
  }
  useEffect(()=>{
    function openLink(){
      const k=location.hash.slice(1)||sessionStorage.getItem('clinic.access')
      if(location.hash)history.replaceState(null,'',location.pathname)
      if(k){set(undefined);setCode(k);void load(k)}
    }
    openLink()
    window.addEventListener('hashchange',openLink)
    return ()=>window.removeEventListener('hashchange',openLink)
  },[])
  return <div className="clinic-confirm" data-variant={variant}>
    <div className="clinic-panel">
      {o?<>
        {confirmation&&<div className="clinic-tick"><Check/></div>}
        <p className="clinic-kicker">Private demonstration</p>
        <h1>{confirmation?'Reservation received':'Manage your visit'}</h1>
        <ManageVisits c={c} o={o} update={set} code={code}/>
      </>:<form onSubmit={e=>{e.preventDefault();void load(code)}}>
        <h1>Find your visit</h1>
        <label>Private code<input required type="password" value={code} autoComplete="off" onChange={e=>setCode(e.target.value.trim())}/></label>
        <Notice error={error}/>
        <button className="clinic-button">View reservation</button>
      </form>}
    </div>
    <aside className="clinic-aside">
      <ReceiptText/><h2>{o?'Keep your link':'Private access'}</h2>
      {o?<><PrivateLink code={code}/>
        <p>This preview saves a fictional reservation only. No email has been sent.</p>
        <button className="clinic-link" onClick={()=>{sessionStorage.removeItem('clinic.access');location.replace('/manage')}}>Close private view</button>
      </>:<p>You’ll find your code on the confirmation screen. Please keep it confidential.</p>}
    </aside>
  </div>
}

export default function Booking({variant=1,confirmation=1,onComplete}:Props&{onComplete?:(o:Order,code:string)=>void}){
  const [c,set]=useState<Catalogue>()
  const [error,fail]=useState('')
  useEffect(()=>{request<Catalogue>('catalog').then(set).catch(e=>fail(e.message))},[])
  return <section className="clinic-ui clinic-book" data-variant={variant}>
    {error?<><Notice error={error}/><button className="clinic-link" onClick={()=>location.reload()}>Reload</button></>:!c?<p role="status">Opening the diary…</p>:
    location.pathname==='/booking'||location.pathname==='/studio/website'||onComplete?<BookingForm c={c} manual={!!onComplete} onComplete={onComplete}/>:<Manage c={c} variant={confirmation}/>}
  </section>
}
