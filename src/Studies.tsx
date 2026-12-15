import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,ArrowRight,Check,Star,Download,CalendarDays,Clock,ChartColumn,Book,Users,Settings,Atom,Eye,Palette,PenTool,PanelsTopLeft,Play} from 'lucide-react'
import {motion,useReducedMotion} from 'motion/react'
import {Brand,BrandControls,ownerConfig,useBrand} from './brand'
import {type Group,type Data,layout,siteConfig,money} from './catalog'
import Public,{Header,Footer,Card} from './Public'
import Booking from './clinic/Booking'
import Diagram from './science/Diagram'
import SpotlightCard from './effects/SpotlightCard'
import './studio.css'
const concepts:Record<Group,string[]>={
 Home:['Portrait story','Open letter','Concierge','Scalp edit','Serum diptych','Science first','Welcome arch','Price window','Hair journal','Command bar','Wide letter','Photo spine','Advice desk','Scalp atlas','Skin lookbook','Walkthrough','Magazine cover','Receipt','Directory','Research monograph'],
 Booking:['Guided split','Stacked review','Left receipt','Stage rail','Centred ritual','Appointment ribbon','Wide diary','Open ledger','Private suite','Index tabs'],
 Catalogue:['Gallery','Two columns','Compact rows','Department covers','Foldouts','Price index','Filter rail','Spotlight','Poster wall','Image list'],
 Treatment:['Illustrated guide','Mirror','Cover story','Reading room','Price first','Science first','Circle portrait','Open notes','Consultation rail','Letterhead'],
 About:['Conversation','Portrait reverse','Manifesto','Still life','Itinerary'],
 Contact:['Clinic desk','Address first','Centred card','Appointment first','Directory'],
 Dashboard:['Operations','Command strip','Right tools','Vertical figures','Report','Agenda first','Analysis first','Ledger','Inset workspace','Index'],
 Navigation:['Glass bar','Centred signature','Floating island','Service ribbon','Left cluster','Two floors','Patient return','Inset stamp','Direct categories','Signature right'],
 Footer:['Directory','Invitation','Sitemap','Editorial stack','Horizontal links','Mirror','Two shelves','Panel columns','Narrow inset','Postscript'],
 Cards:['Image led','Index rows','Feature split','Portrait','Price tag','Posters','Specimen','Rounded window','Text only','Caption first'],
 Confirmation:['Private receipt','Single column','Access first','Thank you card','Open file'],
 Science:['Guided plate','Filmstrip','Chapter index','Atlas','Reading trail']
}
const routes:Partial<Record<Group,string>>={Home:'/',Catalogue:'/treatments',Treatment:'/treatments/prp',About:'/about',Contact:'/contact'}
const reports=['brand','design','clinical','regulatory','competitors','marketing','seo','security','testing','operations','deployment','owner','launch','progress']
const rubric=['Sophistication','Trust','Consistency','Conversion','Accessibility','Mobile','Hierarchy','Performance','Originality','Ease']
const profiles=[
 [5,5,5,5,4,5,5,4,4,5],[4,5,4,4,5,5,4,4,3,5],[4,4,4,5,4,4,4,5,3,4],[4,4,4,4,3,4,4,4,5,4],[5,4,5,3,4,4,4,3,5,4],[4,5,4,3,4,4,4,4,4,4],[4,4,4,4,4,3,5,4,4,4],[3,4,3,4,5,5,4,5,3,4],[4,4,4,4,3,3,4,4,5,3],[4,4,3,5,4,4,4,4,4,4]
]
const groups=Object.keys(concepts) as Group[]
// Match similar compositions to a common editorial rubric, independent of their position.
const approach=['Guided','Stacked','Task first','Asymmetric','Photographic','Educational','Split rail','Text first','Display','Direct']
const families:Record<Group,number[]>={
 Home:[0,1,2,3,4,5,4,2,8,9,3,4,5,8,4,5,8,2,9,5],
 Booking:[0,1,3,6,4,2,6,7,8,9],
 Catalogue:[0,1,7,4,5,2,6,3,8,9],
 Treatment:[0,3,4,5,2,5,8,7,6,7],
 About:[0,3,1,4,2],Contact:[0,9,1,2,6],
 Dashboard:[0,9,3,6,1,2,5,7,4,8],
 Navigation:[0,3,8,2,7,1,9,4,5,3],
 Footer:[0,2,7,1,9,3,1,8,4,2],
 Cards:[0,7,6,4,2,8,5,4,7,1],
 Confirmation:[0,1,2,4,7],Science:[0,4,6,5,1]
}
const score=(part:Group,v:number)=>profiles[families[part][v-1]]
const storage='pr-studies'
type Review=Record<string,{star?:boolean,rating?:number,feedback?:string}>
const read=():Review=>JSON.parse(localStorage.getItem(storage)||'{}')
function save(){
 const file={selection:ownerConfig(),website:read(),logos:JSON.parse(localStorage.getItem('pr-logo-votes')||'{}'),rubric,assessment:groups.flatMap(k=>concepts[k].map((name,i)=>({component:k,option:i+1,name,approach:approach[families[k][i]],scores:score(k,i+1)})))}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}))
 a.download='PharmaRegen-decisions.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function Portal(){
 const tools=[['/','The clinic','Explore treatments and reserve a visit',Eye],['/admin','Administration','The diary, team and website settings',CalendarDays],['/studio/website','Website studio','Compare layouts at three screen sizes',PanelsTopLeft],['/studio/logos','Logo studio','Review all 100 marks and applications',PenTool],['/studio/brand','Brand studio','Colour, typography and textures',Palette],['/studio/science','Illustration studio','Seven interactive treatment guides',Atom],['/studio/animation','Motion studio','Replay and compare interactions',Play],['/reports/owner','Owner guide','A guided demonstration and handover',Book]] as const
 return <main className="showcase portal"><div className="studiohead"><Brand/><button onClick={save}><Download/> Export decisions</button></div>
 <div className="cover"><div><small>Private presentation</small><h1>PharmaRegen</h1><p>Hair, scalp and skin aesthetics</p><a className="btn" href="/">Enter the clinic <ArrowUpRight/></a></div></div>
 <div className="toolgrid">{tools.map(([u,t,b,Icon])=><a key={u} href={u}><SpotlightCard theme="light" spotlightColor="#bd8958" grain={.08}><Icon/><ArrowUpRight/><h3>{t}</h3><p>{b}</p></SpotlightCard></a>)}</div>
 <h2>Reading room</h2><div className="reportlist">{reports.map(t=><a href={'/reports/'+t} key={t}>{t}<ArrowRight/></a>)}</div><p>Local review only. Use fictional details. No payments or outgoing messages.</p></main>
}
const motions=['Soft ascent','Curtain','Focus','Turn','Glide','Spring','Dissolve','Still']
function MotionSample({v}:{v:number}){
 const reduce=useReducedMotion(),[key,replay]=useState(0)
 const initial=[{y:28},{clipPath:'inset(0 100% 0 0)'},{filter:'blur(14px)'},{rotate:-6,scale:.86},{x:90},{scale:.6},{opacity:0},{}][v-1]
 return <div className="motionbox"><motion.div key={key} initial={reduce||v===8?false:{opacity:0,...initial}} animate={{y:0,x:0,opacity:1,clipPath:'inset(0 0% 0 0)',filter:'blur(0px)',scale:1,rotate:0}} transition={v===6?{type:'spring',bounce:.4}:{duration:.65}}>
 <SpotlightCard theme="light" spotlightColor="#bd8958"><Brand/><h2>Your visit</h2><CalendarDays/> Tuesday · 10.30 am</SpotlightCard></motion.div>
 <button onClick={()=>replay(key+1)}>Replay {motions[v-1]}</button>{reduce&&<p>Reduced motion is on.</p>}</div>
}
function Sample({part,v,data}:{part:Group;v:number;data:Data}){
 const config=layout({...ownerConfig().layout,[part]:v}),s=data.services[0]
 if(part==='Booking')return <Booking variant={v}/>
 if(part==='Navigation')return <div className="website"><Header v={v}/><img width="100%" alt="" src="/pictures/hero.webp"/></div>
 if(part==='Footer')return <div className="website"><Footer v={v}/></div>
 if(part==='Cards')return <div className="website inset"><div className={'tiles grid'+v}>{data.services.slice(0,3).map(x=><Card key={x.id} s={x} v={v}/>)}</div></div>
 if(part==='Science')return <div className="inset"><Diagram id="prp" variant={v}/></div>
 if(part==='Confirmation')return <div className="clinic-ui clinic-book"><div className="clinic-confirm" data-variant={v}><section className="clinic-panel"><div className="clinic-tick"><Check/></div><p className="clinic-kicker">Private demonstration</p><h1>Reservation received</h1><h2>{s?.name}</h2><p>Tuesday · 10.30 am</p><p>Example appointment · {s&&money(s.prices[1])}</p><a className="clinic-button" href="/manage">Manage visit</a></section><aside className="clinic-aside"><h2>Keep your link</h2><p>Save your private link somewhere safe. No email has been sent.</p></aside></div></div>
 if(part==='Dashboard')return <div className="clinic-ui clinic-admin" data-variant={v}>
 <nav className="clinic-rail"><a className="clinic-brand" href="/admin">PharmaRegen</a>{[ChartColumn,CalendarDays,Book,Users,Clock,Settings].map((Icon,i)=><button key={i} aria-current={!i?'page':undefined} disabled><Icon size={17}/>{['Overview','Calendar','Bookings','Team','Availability','Settings'][i]}</button>)}</nav>
 <main className="clinic-main"><p className="clinic-kicker">Fictional preview</p><h1>Overview</h1><div className="clinic-metrics">{['Today','New reservations','Quoted value','Time booked'].map((t,i)=><div key={t}><small>{t}</small><strong>{[4,12,'£1,675','42%'][i]}</strong></div>)}</div>
 <div className="clinic-grid"><section className="clinic-panel"><h2>Today’s diary</h2>{data.services.slice(0,4).map((x,i)=><div className="clinic-visit" key={x.id}>{10+i}.00 · {x.name}<small>Confirmed</small></div>)}<h2>Coming up</h2><p>Tomorrow · Scalp consultation</p></section><section className="clinic-panel"><h2>Popular treatments</h2>{data.services.slice(0,5).map((x,i)=><div key={x.id}><p>{x.name}</p><div style={{width:92-i*16+'%',height:6,background:'var(--accent)'}}/></div>)}</section></div></main></div>
 return <Public path={part==='Treatment'&&s?'/treatments/'+s.id:routes[part]||'/'} layout={config} data={data}/>
}
function Preview({part,v,width}:{part:Group;v:number;width:number}){
 const ref=useRef<HTMLDivElement>(null),[scale,set]=useState(1)
 const config=useBrand()
 useEffect(()=>{const ro=new ResizeObserver(entries=>set(Math.min(1,entries[0].contentRect.width/width)));ro.observe(ref.current!);return()=>ro.disconnect()},[width])
 const url='/studio/website?sample='+part+'&v='+v
 return <div className="sample"><a href={url} target="_blank" rel="noreferrer">{v} · {concepts[part][v-1]} <ArrowUpRight size={16}/></a>
 <div ref={ref} className="samplebox" style={{height:Math.min(680,1800*scale)}}><iframe title={part+' '+v} key={url+JSON.stringify(config)} src={url} style={{width,transform:'scale('+scale+')',height:Math.min(1800,Math.round(680/scale))}}/></div></div>
}
export default function Studies({data}:{data:Data}){
 const q=new URLSearchParams(location.search),sample=q.get('sample') as Group
 const motionMode=location.pathname==='/studio/animation'
 const [part,group]=useState<Group>('Home'),[v,choose]=useState(1),[width,size]=useState(1366),[second,compare]=useState(0),[feedback,set]=useState<Review>(read),[selection,select]=useState(ownerConfig().layout)
 if(location.pathname==='/portal')return <Portal/>
 if(groups.includes(sample))return <Sample part={sample} v={layout({[sample]:Number(q.get('v'))})[sample]} data={data}/>
 const key=(motionMode?'Motion':part)+' '+v,f=feedback[key]||{}
 const update=(t:Review[string])=>{const a={...feedback,[key]:{...f,...t}};set(a);localStorage.setItem(storage,JSON.stringify(a))}
 const options=(motionMode?motions:concepts[part]).map((x,i)=><option key={x} value={i+1}>{i+1} · {x}</option>)
 const apply=(reset=false)=>{const a=reset?siteConfig:{...selection,[part]:v};localStorage.setItem('pr-layout',JSON.stringify(a));select(a)}
 return <main className="showcase lab">
 <div className="studiohead"><a href="/portal">← Owner presentation</a><button onClick={save}><Download/> Export decisions</button></div>
 <h1>{motionMode?'Motion':'Website'} studio</h1>
 <div className="labtools">{!motionMode&&<label>Component<select value={part} onChange={e=>{group(e.target.value as Group);choose(1);compare(0)}}>{groups.map(k=><option key={k}>{k}</option>)}</select></label>}
 <label>Concept<select value={v} onChange={e=>choose(+e.target.value)}>{options}</select></label>
 <label>Compare with<select value={second} onChange={e=>compare(+e.target.value)}><option value={0}>Off</option>{options}</select></label>
 {!motionMode&&<label>Screen<select value={width} onChange={e=>size(+e.target.value)}><option value={1366}>Desktop</option><option value={820}>Tablet</option><option value={390}>Mobile</option></select></label>}
 <button aria-pressed={!!f.star} onClick={()=>update({star:!f.star})}><Star size={17}/> Favourite</button>
 {!motionMode&&<button onClick={()=>apply()}>{selection[part]===v?'Selected':'Apply to preview'}</button>}
 </div>
 <details><summary>Brand settings and saved choices</summary><BrandControls/><p>Selected layouts · {groups.map(k=>k+' '+selection[k]).join(' · ')}</p><button onClick={()=>apply(true)}>Restore recommended layouts</button> <a href="/" target="_blank" rel="noreferrer">Open website ↗</a></details>
 <div className="labtools"><label>Rating<select value={f.rating||0} onChange={e=>update({rating:+e.target.value})}>{[0,1,2,3,4,5].map(n=><option key={n} value={n}>{n?n+' / 5':'Unrated'}</option>)}</select></label>
 <label style={{flex:1}}>Feedback for {key}<input value={f.feedback||''} onChange={e=>update({feedback:e.target.value})}/></label>
 {Object.keys(feedback).some(k=>feedback[k].star)&&<label>Favourites<select value="" onChange={e=>{const [k,n]=e.target.value.split(' ');if(!k)return;if(k==='Motion'!==motionMode){location.assign(k==='Motion'?'/studio/animation':'/studio/website');return}if(!motionMode)group(k as Group);choose(+n);compare(0)}}><option value="">View saved</option>{Object.keys(feedback).filter(k=>feedback[k].star&&k.startsWith('Motion')===motionMode).map(k=><option key={k}>{k}</option>)}</select></label>}</div>
 <div className="samples">{[v,second].filter(Boolean).map((n,i)=>motionMode?<MotionSample key={i+'-'+n} v={n}/>:<Preview key={i} part={part} v={n} width={width}/>)}</div>
 {!motionMode&&<details><summary>Editorial assessment · recommended option 1</summary><p>{approach[families[part][v-1]]} · Editorial scores out of five for this approach. Your rating stays separate.</p>{rubric.map((r,i)=><span key={r}>{r} {score(part,v)[i]} · </span>)}<a href="/reports/design">Rationale</a></details>}
 </main>
}
