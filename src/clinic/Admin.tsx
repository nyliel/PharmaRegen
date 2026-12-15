import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CalendarDays, CalendarPlus, ChartNoAxesCombined, ChevronLeft, ChevronRight, Clock3, Globe, LayoutGrid, List, LockKeyhole, LogOut, Settings2, ShieldCheck, Sparkles } from 'lucide-react'
import { Secret } from 'otpauth'
import Booking,{ManageVisits,Notice,PrivateLink,active,friendly,request,uk,type Order,type Props} from './Booking'
import {money} from '../catalog'
import type { Config, Service } from '../../server/rules'

type User={username:string,active:boolean,role:'owner'|'reception',mfa:boolean}
type Board={today:string,config:Config,version:string,actor:string,owner:boolean,users:User[],orders:Order[],sessions:string,logs:{happened:string,event:string,item:string,actor:string}[]}
type Act=(route:string,body:object,message?:string)=>Promise<void>
const tabs={
  Overview:LayoutGrid,Calendar:CalendarDays,Bookings:List,'New visit':CalendarPlus,Availability:Clock3,Treatments:Sparkles,Website:Globe,Security:ShieldCheck,Activity:ChartNoAxesCombined
}
type Tab=keyof typeof tabs
const desk:Tab[]=['Overview','Calendar','Bookings','New visit','Security']
const events=(b:Board)=>b.orders.flatMap(o=>o.visits.map(v=>({...v,o,date:uk(v.starts).toISODate()!}))).sort((a,b)=>a.starts.localeCompare(b.starts))
type Events=ReturnType<typeof events>
type Open=(order:Order)=>void
function ListVisits({items,open}:{items:Events,open:Open}){
  return items.length?<div className="clinic-list">{items.map(v=><button key={v.id} onClick={()=>open(v.o)}>
    <span>{uk(v.starts).toFormat('HH:mm')}<small>{uk(v.starts).toFormat('d MMM yy')}</small></span>
    <span><b>{v.o.contact.name}</b><small>{!v.visit?'Consultation · ':''}{v.o.title}</small></span>
    <small>{v.status}</small>
  </button>)}</div>:<p>No matching appointments.</p>
}
function Overview({b,open}:{b:Board,open:Open}){
  const diary=events(b)
  const current=uk(b.today),end=current.plus({days:7})
  const week=diary.filter(v=>v.status!=='cancelled'&&uk(v.starts)>=current&&uk(v.starts)<end)
  const next=diary.filter(v=>active(v)&&+uk(v.starts)>Date.now())
  const reminders=next.filter(v=>!v.sent&&+uk(v.reminder)<=Date.now())
  const today=diary.filter(v=>v.date===b.today&&v.status!=='cancelled')
  const counts=b.config.services.map(s=>({name:s.name,count:diary.filter(v=>v.o.treatment===s.id&&v.status!=='cancelled').length})).sort((a,b)=>b.count-a.count)
  const newOrders=b.orders.filter(o=>o.visits.some(v=>v.status!=='cancelled')&&uk(o.created)>=current.minus({days:6}))
  const total=newOrders.reduce((a,o)=>a+o.amount,0)
  let capacity=0
  for(let i=0;i<7;i++){
    const date=current.plus({days:i}),key=date.toISODate()!
    b.config.schedule.providers.filter(p=>p.enabled).forEach(p=>{
      const r=Object.hasOwn(p.dates,key)?p.dates[key]:p.week[date.weekday-1]
      if(r)capacity+=uk(key+'T'+r.close).diff(uk(key+'T'+r.open),'minutes').minutes*p.capacity
    })
  }
  const minutes=week.reduce((n,v)=>n+v.minutes,0)
  return <>
    <div className="clinic-metrics">
      {[['Today',today.length],['New reservations · 7 days',newOrders.length],['Quoted value · 7 days',money(total)],['Next 7 days · time booked',capacity?Math.round(minutes/capacity*100)+'%':'—']].map(([label,value])=>
        <div key={label}><small>{label}</small><strong>{value}</strong></div>)}
    </div>
    <div className="clinic-grid">
      <section className="clinic-panel"><h2>Today’s diary</h2><ListVisits items={today} open={open}/>
        <h2>Coming up</h2><ListVisits items={next.filter(v=>v.date!==b.today).slice(0,5)} open={open}/>
        <h2>Reminders due</h2><ListVisits items={reminders} open={open}/><small>Manual queue. Send no messages in this demo.</small>
      </section>
      <section className="clinic-panel">
        <h2>New reservations</h2>
        <div className="clinic-bars">{Array.from({length:7},(_,i)=>{
          const d=current.minus({days:6-i})
          const n=newOrders.filter(o=>uk(o.created).hasSame(d,'day')).length
          return <div key={i}><small>{n}</small><span style={{height:4+80*n/(newOrders.length||1)}}/><small>{d.toFormat('ccc')}</small></div>
        })}</div>
        <h2>Most booked</h2>
        {counts.filter(s=>s.count).map(s=><p key={s.name} className="clinic-row">{s.name} <strong>{s.count}</strong></p>)}
        <small>All visits except cancellations. Quoted value counts courses once and does not show income.</small>
        <p>{minutes} of {Math.round(capacity)} rostered minutes booked over the next week.</p>
        <small>Gross capacity includes breaks and buffers.</small>
      </section>
    </div>
  </>
}
function Diary({b,open,calendar}:{b:Board,open:Open,calendar:boolean}){
  const [term,search]=useState(''),[status,filter]=useState(''),[date,setDate]=useState(b.today),[mode,display]=useState<'day'|'week'|'month'>('week')
  const items=events(b).filter(v=>[v.o.contact.name,v.o.contact.email,v.name,v.o.title].join(' ').toLowerCase().includes(term.toLowerCase())&&(!status||v.status===status))
  const x=uk(date),first=x.startOf(mode)
  const count=mode==='day'?1:mode==='week'?7:x.daysInMonth??28
  return <section className="clinic-panel">
    <div className="clinic-fields">
      <label>Search bookings<input type="search" value={term} onChange={e=>search(e.target.value)}/></label>
      <label>Status<select value={status} onChange={e=>filter(e.target.value)}><option value="">All statuses</option>
        {['pending','confirmed','rescheduled','completed','no-show','cancelled'].map(x=><option key={x}>{x}</option>)}</select></label>
    </div>
    {calendar?<><div className="clinic-row">
      <div className="clinic-actions">{(['day','week','month'] as const).map(m=><button className="clinic-light" key={m} aria-pressed={mode===m} onClick={()=>display(m)}>{m}</button>)}</div>
      <div className="clinic-actions">
        <button className="clinic-icon" aria-label="Previous period" onClick={()=>setDate(x.minus({[mode]:1}).toISODate()!)}><ChevronLeft/></button>
        <input type="date" aria-label="Diary date" value={date} onChange={e=>{if(e.target.value)setDate(e.target.value)}}/>
        <button className="clinic-icon" aria-label="Next period" onClick={()=>setDate(x.plus({[mode]:1}).toISODate()!)}><ChevronRight/></button>
      </div>
    </div>
    <div className={'clinic-diary '+mode}>{Array.from({length:count},(_,i)=>{
      const day=first.plus({days:i}),iso=day.toISODate()!
      const subset=items.filter(v=>v.date===iso)
      return <div key={i} style={mode==='month'&&!i?{gridColumnStart:day.weekday}:undefined}>
        <button className="clinic-link" onClick={()=>{display('day');setDate(iso)}}>{day.toFormat('ccc d MMM')}</button>
        {mode==='day'?<ListVisits items={subset} open={open}/>:subset.map(v=><button className="clinic-entry" key={v.id} onClick={()=>open(v.o)}>
          <b>{uk(v.starts).toFormat('HH:mm')}</b> {v.o.contact.name}<small>{v.status}</small>
        </button>)}
      </div>
    })}</div></>:<ListVisits items={items} open={open}/>}
  </section>
}

const dayNames=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
type Hours={open:string,close:string}
const office={open:'09:00',close:'17:00'}
function Range({value,set,label}:{value:Hours|null,set:(value:Hours|null)=>void,label:string}){
  return <div className="clinic-range">
    <label className="clinic-check"><input type="checkbox" checked={!!value} onChange={e=>set(e.target.checked?office:null)}/>{label}</label>
    {value?<><input required type="time" aria-label={label+' opening'} value={value.open} onChange={e=>set({...value,open:e.target.value})}/>
      <input required type="time" aria-label={label+' closing'} value={value.close} onChange={e=>set({...value,close:e.target.value})}/></>:<small>Closed</small>}
  </div>
}
function EditConfig({b,tab,act}:{b:Board,tab:Tab,act:Act}){
  const [config,set]=useState(()=>structuredClone(b.config))
  const [index,select]=useState(0)
  const [date,choose]=useState(b.today)
  const [block,update]=useState({from:b.today,to:b.today,open:'12:00',close:'13:00'})
  const {settings,services,schedule}=config
  const s=services[index],p=schedule.providers[index]
  function change(fn:()=>void){fn();set({...config})}
  function field(label:string,obj:any,key:string,kind='text',min=0){
    return <label key={key} className={kind==='checkbox'?'clinic-check':''}>
      {kind!=='checkbox'&&label}
      {kind==='textarea'?<textarea value={obj[key]} rows={4} onChange={e=>change(()=>{obj[key]=e.target.value})}/>:
        <input type={kind} required={kind!=='checkbox'&&obj!==settings} min={min} checked={kind==='checkbox'?obj[key]:undefined} value={kind==='checkbox'?undefined:obj[key]??''} onChange={e=>change(()=>{obj[key]=kind==='checkbox'?e.target.checked:kind==='number'?Number(e.target.value):e.target.value})}/>}
      {kind==='checkbox'&&label}</label>
  }
  return <form className="clinic-panel" onSubmit={e=>{e.preventDefault();void act('config',{config,version:b.version,reviewed:true},'Saved to the private preview. Existing reservations are unchanged.')}}>
    {tab==='Treatments'&&<>
      <label>Choose treatment<select value={index} onChange={e=>select(Number(e.target.value))}>{services.map((v,i)=><option key={v.id} value={i}>{v.name}</option>)}</select></label>
      <div className="clinic-fields">
        {field('Display name',s,'name')}
        <label>Category<select value={s.category} onChange={e=>change(()=>{s.category=e.target.value as Service['category']})}>
          <option value="hair">Hair and scalp</option><option value="skin">Skin and facial aesthetics</option></select></label>
      </div>
      {field('Description',s,'description','textarea')}
      <div className="clinic-fields">
        {field('Single session (£)',s.prices,'1','number',1)}
        {([3,6] as const).map(n=><div key={n}>
          <label className="clinic-check"><input type="checkbox" checked={s.prices[n]!==undefined} onChange={e=>change(()=>{if(!e.target.checked)delete s.prices[n];else s.prices[n]=0})}/>{n} sessions</label>
          {s.prices[n]!==undefined&&field('Package price (£)',s.prices,String(n),'number',1)}
        </div>)}
      </div>
      <div className="clinic-fields">{field('Minutes',s,'minutes','number',10)}{field('Preparation (min)',s,'before','number')}{field('Cleanup (min)',s,'after','number')}</div>
      {field('Require an initial consultation',s,'consult','checkbox')}{field('Show on website',s,'visible','checkbox')}{field('Accept demo reservations',s,'enabled','checkbox')}
    </>}
    {tab==='Website'&&<>
      <h2>Clinic details</h2>
      <p>Keep all unconfirmed details blank. Review any clinical wording with the responsible practitioner.</p>
      <div className="clinic-fields">{field('Email',settings,'email','email')}{field('Phone',settings,'phone')}{field('Address',settings,'address')}{field('Opening hours',settings,'hours')}</div>
      <div className="clinic-fields">{field('Instagram username (without @)',settings,'instagram')}{field('Facebook page username',settings,'facebook')}</div>
      {field('About the clinic',settings,'about','textarea')}{field('Additional FAQ',settings,'faq','textarea')}
      {field('Booking terms',settings,'terms','textarea')}{field('Privacy notice',settings,'privacy','textarea')}
      {field('Studio brand selection (JSON)',settings,'brand','textarea')}
      <a className="clinic-link" href="/studio/brand" target="_blank" rel="noreferrer">Open Brand Studio</a>
    </>}
    {tab==='Availability'&&<>
      <h2>Booking policy</h2>
      <div className="clinic-fields">{field('Minimum notice (hours)',schedule,'notice','number')}{field('Book ahead (days)',schedule,'window','number',1)}
        {field('Cancellation notice (hours)',schedule,'cancel','number')}{field('Consultation (min)',schedule,'consultMinutes','number',10)}
        {field('Reminder lead (hours)',schedule,'reminderHours','number',1)}</div>
      <h2>Practitioner diary</h2>
      <div className="clinic-row"><label>Practitioner<select value={index} onChange={e=>select(Number(e.target.value))}>{schedule.providers.map((v,i)=><option key={v.id} value={i}>{v.name}</option>)}</select></label>
        <button type="button" className="clinic-light" onClick={()=>change(()=>{
          select(schedule.providers.length)
          schedule.providers.push({id:crypto.randomUUID(),name:'Demo practitioner '+(schedule.providers.length+1),enabled:false,capacity:1,week:Array(7).fill(null),dates:{},blocks:[],services:[]})
        })}>Add practitioner</button>
      </div>
      <div className="clinic-fields">{field('Display name',p,'name')}{field('Parallel capacity (1–5)',p,'capacity','number',1)}</div>
      {field('Accept reservations',p,'enabled','checkbox')}
      <details><summary>Treatment permissions</summary><p>Leave all blank to allow all services.</p>
        {services.map(t=><label key={t.id} className="clinic-check"><input type="checkbox" checked={p.services.includes(t.id)} onChange={e=>change(()=>{p.services=e.target.checked?[...p.services,t.id]:p.services.filter(x=>x!==t.id)})}/>{t.name}</label>)}
      </details>
      <h2>Weekly hours</h2><p>All times follow the UK clock. Tick a day to open the diary.</p>
      {dayNames.map((d,i)=><Range key={i} label={d} value={p.week[i]} set={r=>change(()=>{p.week[i]=r})}/>)}
      <h2>Special dates</h2>
      <div className="clinic-actions"><input type="date" aria-label="Choose a special date" value={date} onChange={e=>choose(e.target.value)}/>
        <button type="button" className="clinic-light" disabled={!date||Object.hasOwn(p.dates,date)} onClick={()=>change(()=>{p.dates[date]=null})}>Add closed date</button></div>
      {Object.entries(p.dates).sort().map(([d,v])=><div key={d} className="clinic-row">
        <Range label={d} value={v} set={r=>change(()=>{p.dates[d]=r})}/>
        <button className="clinic-link" type="button" onClick={()=>change(()=>{delete p.dates[d]})}>Remove</button></div>)}
      <h2>Breaks and holidays</h2>
      <p>Block these hours every day between the selected dates. Use 00:00 to 23:59 for full days.</p>
      <div className="clinic-fields">{(['from','to','open','close'] as const).map((k,i)=>
        <label key={k}>{['First day','Last day','Start','End'][i]}<input type={i<2?'date':'time'} value={block[k]} onChange={e=>update({...block,[k]:e.target.value})}/></label>)}</div>
      <button className="clinic-light" type="button" disabled={!block.from||block.from>block.to||!block.open||block.open>=block.close} onClick={()=>change(()=>{p.blocks.push(block)})}>Add block</button>
      {p.blocks.map((r,i)=><p key={i} className="clinic-row">{r.from} – {r.to} · {r.open} – {r.close}
        <button className="clinic-link" type="button" onClick={()=>change(()=>{p.blocks.splice(i,1)})}>Remove</button></p>)}
    </>}
    <hr/>
    <label className="clinic-check"><input required type="checkbox"/>I’ve reviewed the changes for this private demo. Clinical approval is separate.</label>
    <button className="clinic-button">Save changes</button>
  </form>
}

function Security({b,act}:{b:Board,act:Act}){
  const me=b.users.find(u=>u.username===b.actor)!
  const [key,show]=useState('')
  const [message,set]=useState('')
  const [cutoff,date]=useState('')
  async function download(){
    try{
      const data=await request('export',{})
      const a=document.createElement('a')
      a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
      a.download='private-appointments.json';a.click();URL.revokeObjectURL(a.href)
    }catch(e:any){set(e.message)}
  }
  function update(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const d=new FormData(e.currentTarget)
    void act('security',{current:d.get('current'),next:d.get('next')||undefined,key:key||undefined,otp:d.get('otp')||undefined},'Account secured. Other sessions closed.')
  }
  return <div className="clinic-grid">
    <section className="clinic-panel">
      <h2>Your account</h2>
      <p>{b.actor} · {me.role} · {b.sessions} open session(s)</p>
      <p>Two-step verification is {me.mfa?'enabled':'off'}.</p>
      <form onSubmit={update}>
        <label>Current password<input required name="current" type="password" autoComplete="current-password"/></label>
        {!key&&<label>New password (optional)<input name="next" type="password" autoComplete="new-password" minLength={14}/></label>}
        {!me.mfa&&(!key?<button className="clinic-link" type="button" onClick={()=>show(new Secret({size:20}).base32)}>Set up two-step verification</button>:<>
          <p>Enter this key into your authenticator app using time-based codes. Keep the key private.</p><code>{key}</code>
          <label>Six-digit code<input name="otp" required inputMode="numeric" pattern="[0-9]{6}"/></label>
          <button className="clinic-link" type="button" onClick={()=>show('')}>Cancel setup</button></>)}
        <button className="clinic-button">Save and close other sessions</button>
      </form>
      {b.owner&&<><h2>Data controls</h2>
        <button className="clinic-light" onClick={download}>Export private appointments</button>
        <p>Delete older closed single bookings and completed courses after an approved retention review. This cannot be undone.</p>
        <label>Cut-off date<input type="date" value={cutoff} onChange={e=>date(e.target.value)}/></label>
        <button className="clinic-link" disabled={!cutoff} onClick={()=>{if(prompt('Type DELETE to remove closed records before '+cutoff)==='DELETE')void act('retention',{before:cutoff,confirm:'DELETE'})}}>Delete closed records</button>
        <Notice error={message}/>
      </>}
    </section>
    {b.owner&&<section className="clinic-panel">
      <h2>Staff access</h2>
      <p>Reception can manage visits and view contact details. Owners also control the site, staff and exports.</p>
      {b.users.filter(u=>u.username!==b.actor).map(u=><div key={u.username} className="clinic-visit">
        <b>{u.username} · {u.role}</b><small>MFA {u.mfa?'on':'off'}</small>
        <div className="clinic-actions">
          <button className="clinic-link" onClick={()=>act('staff',{...u,active:!u.active})}>{u.active?'Disable':'Enable'}</button>
          <button className="clinic-link" onClick={()=>{if(confirm('Change permissions for '+u.username+'?'))void act('staff',{...u,role:u.role==='owner'?'reception':'owner'})}}>Change role</button>
        </div>
      </div>)}
      <form onSubmit={e=>{e.preventDefault();void act('staff',{...Object.fromEntries(new FormData(e.currentTarget)),active:true})}}>
        <label>New username<input required name="username" minLength={3} autoComplete="off"/></label>
        <label>Password (14+ characters)<input name="credential" type="password" required autoComplete="new-password" minLength={14}/></label>
        <label>Access<select name="role"><option value="reception">Reception</option><option value="owner">Owner</option></select></label>
        <button className="clinic-button">Add staff member</button>
      </form>
    </section>}
  </div>
}
export default function Admin({variant=1}:Props){
  const [b,set]=useState<Board>()
  const [tab,show]=useState<Tab>('Overview')
  const [id,open]=useState('')
  const [link,save]=useState('')
  const [error,fail]=useState('')
  const [message,note]=useState('')
  const [busy,wait]=useState(true)
  const last=useRef(Date.now())
  const switchTo=(target:Tab)=>{show(target);open('');save('');note('');fail('');window.scrollTo(0,0)}
  const act:Act=async(route,body,msg)=>{
    fail('');note('');wait(true)
    try{
      const result=await request(route,body)
      if(route==='logout'){set(undefined);switchTo('Overview');return}
      set(route==='dashboard'?result:await request('dashboard',{}))
      last.current=Date.now()
      if(!['dashboard','login'].includes(route)){
        note(msg??(result.removed!==undefined?'Removed '+result.removed+' records.':'Changes saved.'))
        window.scrollTo(0,0)
      }
    }catch(e:any){
      if(e.status===401||route==='logout'){set(undefined);switchTo('Overview')}
      if(route==='logout')fail('Could not end the server session. Close this browser and retry when connected.')
      else if(route!=='dashboard'||e.status!==401)fail(e.message)
    }finally{wait(false)}
  }
  useEffect(()=>{
    void act('dashboard',{})
    const interval=setInterval(()=>{if(Date.now()-last.current>30*60000){set(undefined);open('');save('');show('Overview');note('Your session has ended. Please sign in again.')}},10000)
    return ()=>clearInterval(interval)
  },[])
  if(!b)return <main className="clinic-ui clinic-login"><form className="clinic-panel" onSubmit={e=>{
    e.preventDefault();void act('login',Object.fromEntries(new FormData(e.currentTarget)))
  }}>
    <p className="clinic-kicker"><LockKeyhole size={14}/> PharmaRegen · Staff</p>
    <h1>Clinic diary</h1>
    <p>Private demonstration. Use fictional details only.</p>
    <label>Username<input name="username" required autoComplete="username"/></label>
    <label>Password<input type="password" name="password" required autoComplete="current-password"/></label>
    <label>Authenticator code if enabled<input name="otp" inputMode="numeric" maxLength={6} autoComplete="one-time-code"/></label>
    <Notice error={error}/>{message&&<p role="status">{message}</p>}
    <div className="clinic-actions"><button className="clinic-button" disabled={busy}>Sign in</button><a href="/" className="clinic-link">Visit website</a></div>
    <small>For account recovery, contact the local administrator.</small>
  </form></main>
  const detail=b.orders.find(o=>o.id===id)
  const select=(o:Order)=>{open(o.id);window.scrollTo(0,0)}
  return <div className="clinic-ui clinic-admin" data-variant={variant}>
    <nav className="clinic-rail" aria-label="Clinic administration">
      <a className="clinic-brand" href="/">PharmaRegen</a>
      {(Object.keys(tabs) as Tab[]).filter(t=>b.owner||desk.includes(t)).map(t=>{
        const Icon=tabs[t];return <button key={t} aria-current={tab===t?'page':undefined} onClick={()=>switchTo(t)}><Icon size={18}/>{t}</button>
      })}
      <button onClick={()=>act('logout',{})}><LogOut size={18}/>Sign out</button>
    </nav>
    <main className="clinic-main">
      <div className="clinic-row">
        <div><p className="clinic-kicker">Private demo · {b.actor} · {uk(b.today).toFormat('d MMMM yyyy')}</p>
          <h1>{detail?'Appointment':tab}</h1></div>
        <div className="clinic-actions">
          <button className="clinic-light" disabled={busy} onClick={()=>act('dashboard',{})}><Settings2 size={16}/> Refresh</button>
          <button className="clinic-button" onClick={()=>switchTo('New visit')}><CalendarPlus size={16}/>New visit</button>
        </div>
      </div>
      <Notice error={error}/>{message&&<p role="status">{message}</p>}
      {detail?<section className="clinic-panel">
        <button className="clinic-link" onClick={()=>switchTo(tab==='New visit'?'Bookings':tab)}>Return to diary</button>
        <ManageVisits c={{today:b.today,window:b.config.schedule.window}} o={detail} update={()=>act('dashboard',{})} staff/>
        {link&&<PrivateLink code={link}/>}
      </section>:
      tab==='Overview'?<Overview b={b} open={select}/>:
      tab==='Calendar'||tab==='Bookings'?<Diary key={tab} b={b} open={select} calendar={tab==='Calendar'}/>:
      tab==='New visit'?<Booking onComplete={async(o,code)=>{await act('dashboard',{});select(o);save(code)}}/>:
      tab==='Security'?<Security key={JSON.stringify(b.users)+b.sessions} b={b} act={act}/>:
      tab==='Activity'?<section className="clinic-panel"><h2>Recent activity</h2>{b.logs.map((l,i)=><p className="clinic-visit" key={i}>{l.event} · {l.actor}<small>{friendly(l.happened)} · {l.item}</small></p>)}</section>:
      <EditConfig key={tab+b.version} b={b} tab={tab} act={act}/>}
    </main>
  </div>
}
