import {useState,useSyncExternalStore} from 'react'
import logos from './logos.json'
import {layout} from '../catalog'

export const palettes=[
 ['White & champagne brown','#ffffff','#362519','#70492D','#90613C','#EFE1D1','#EFE1D1'],
 ['White, stone grey & black','#fafafa','#161616','#545454','#222222','#d6d6d6','#e6e4e0'],
 ['White & muted sage','#fafcf9','#20332b','#526356','#345747','#c7d9cf','#e0eddf'],
 ['White & warm sand','#fffaf3','#3a3027','#716050','#835732','#e4d5be','#ffe4bc'],
 ['Ivory & espresso','#fffaf0','#211712','#67564a','#412d23','#ded0bc','#ead1bf'],
 ['White & clinical platinum','#fbfcfe','#1b2936','#495b6e','#36516b','#cbd4e1','#dce7ef'],
 ['Ivory & muted olive','#fcfbee','#292c1d','#606048','#545c37','#d6d6bb','#ebedcb'],
 ['White & rose champagne','#fffaf9','#382429','#6c565a','#824956','#e7cfd1','#f5dbdb'],
 ['Alabaster & understated gold','#fdfbf7','#312715','#695e44','#75551c','#e4d3aa','#f8e8bc'],
 ['Pearl & taupe','#fcfbfb','#372e32','#685c61','#67535b','#ded6da','#e8dee0'],
 ['Clinic limestone','#f2ede7','#28211e','#60554e','#795e50','#d4c7bc','#e7ddd3']
]
export const types=[
 ['Google Sans Flex','Google Sans Flex'],['Fraunces','Manrope'],['Lora','DM Sans'],
 ['Playfair Display','Outfit'],['Source Serif 4','Libre Franklin'],['Cormorant Garamond','Manrope'],
 ['Fraunces','Outfit'],['Lora','Libre Franklin'],['Playfair Display','DM Sans'],['Source Serif 4','Manrope']
]
const grain='url("/identity/grain.png")'
const pearl='var(--tint)'
export const textures=[
 ['Fine grain','none'],
 ['Champagne wash','linear-gradient(125deg, transparent 10%, '+pearl+', transparent)'],
 ['Ripple','repeating-radial-gradient(ellipse at -30% 130%, transparent 0 27px, #87603920 28px, transparent 29px)'],
 ['Milk glass','linear-gradient(115deg, #fff2 30%,#fffa 31%, transparent 68%,#fff9 69%),linear-gradient(155deg,var(--tint),transparent)'],
 ['Satin fold','linear-gradient(152deg, transparent, #96744827 39%, #fffd 50%, #a8896933 58%, transparent 75%)'],
 ['Brushed metal','repeating-linear-gradient(#89674409 0 1px,#fff4 2px 3px),linear-gradient(96deg,#b6926c2d,white,var(--tint),white)'],
 ['Linen','repeating-linear-gradient(17deg,#8763420c 0 1px, transparent 1px 4px),repeating-linear-gradient(107deg,#89674313 0 1px,transparent 1px 3px)'],
 ['Cells','url("/identity/cells.svg"),linear-gradient(144deg,transparent,var(--tint))'],
 ['Veins','url("/identity/veins.svg")'],
 ['Limestone','url("/identity/stone.svg")'],
 ['Halo','radial-gradient(ellipse at 70% 25%,white 15%,var(--tint) 70%,transparent)'],
 ['Moire','repeating-radial-gradient(circle at 70% 70%,#78533c14 1px,transparent 2px 8px),repeating-radial-gradient(circle at 80% 85%,#78533c12 1px,transparent 2px 8px)'],
 ['Dawn','linear-gradient(0deg,var(--tint),transparent 40%),radial-gradient(ellipse at bottom,#ffcd9c8f,transparent 70%)'],
 ['Window light','repeating-linear-gradient(64deg,transparent 0 64px,#88603513 88px 110px,transparent 126px)'],
 ['Stream','url("/identity/flow.svg"),radial-gradient(ellipse at 90% 40%,var(--tint),transparent)'],
 ['Pearl clouds','radial-gradient(circle at 15% 12%, #ffe3d87d,transparent 49%),radial-gradient(ellipse at right, #c6d9e45c,transparent 58%),linear-gradient(22deg,var(--tint),white)'],
 ['Filaments','url("/identity/thread.svg")'],
 ['Gilded edge','linear-gradient(104deg,transparent 55%,#dda87055 59%,white 60%,#d1ad7744 62%,transparent 65%)'],
 ['Frost','radial-gradient(ellipse at 50% 150%,var(--tint) 48%,transparent 48.5%),linear-gradient(85deg,#efe6ed79,transparent)'],
 ['Etched lines','repeating-linear-gradient(55deg,transparent 0 11px,#6a402510 12px 13px,transparent 14px 24px)'],
 ['Plain','none']
]
const glasses=['Solid','Frosted','Opal','Clear']
const key='pr-brand'
const standard={logo:'P016',palette:10,type:8,texture:0,glass:1}
type Config=typeof standard
let published='',current=standard
function clean(raw:string){
 let v
 try { v=JSON.parse(raw) } catch {return standard}
 const index=(n:number,count:number,fallback=0)=>Number.isInteger(n)&&n>=0&&n<count?n:fallback
 return {logo:logos.find(l=>l.id===v?.logo)?.id||standard.logo,palette:index(v?.palette,palettes.length),type:index(v?.type,types.length),texture:index(v?.texture,textures.length),glass:index(v?.glass,glasses.length,1)}
}
export function readBrand(){return current}
function subscribe(change:()=>void){
 window.addEventListener('brandchange',change)
 return ()=>window.removeEventListener('brandchange',change)
}
export function useBrand(){return useSyncExternalStore(subscribe,readBrand,()=>standard)}

export function tokens(config:Config){
 const [,bg,ink,muted,accent,line,tint]=palettes[config.palette]
 const [display,body]=types[config.type]
 return {bg,surface:'#ffffff',ink,muted,accent,line,tint,serif:config.type?'"'+display+' Variable",Georgia,serif':'"Google Sans Flex",Arial,sans-serif',sans:config.type?'"'+body+' Variable",Arial,sans-serif':'"Google Sans Flex",Arial,sans-serif',
  texture:textures[config.texture][1],grain:[0,1,9,12,18].includes(config.texture)?grain:'none',
  glass:['#fff','#ffffffce','#ffffffe8','#ffffffa6'][config.glass],
  gradient:'linear-gradient(125deg,'+bg+','+tint+')',button:accent,'button-text':'#ffffff',focus:accent,
  error:'#982c37',success:'#215e43',warning:'#704718',info:'#375674'}
}
export function applyBrand(value?:string){
 if(typeof window==='undefined')return
 if(typeof value==='string')published=value
 current=clean(localStorage.getItem(key)||published)
 for(const [k,v] of Object.entries(tokens(current))) document.documentElement.style.setProperty('--'+k,v)
 const icon=document.querySelector<HTMLLinkElement>('link[rel=icon]')
 if(icon)icon.href='/identity/'+current.logo+'/icon.svg'
 window.dispatchEvent(new Event('brandchange'))
}
if(typeof window!=='undefined')window.addEventListener('storage',e=>{if(!e.key||e.key===key)applyBrand()})

export function setBrand(changes:Partial<Config>|null){
 if(changes)localStorage.setItem(key,JSON.stringify({...current,...changes}))
 else localStorage.removeItem(key)
 applyBrand()
}
export function ownerConfig(){
 let defaults={},local={}
 try{defaults=JSON.parse(published||'{}')?.layout}catch{/* invalid published preference */}
 try{local=JSON.parse(localStorage.getItem('pr-layout')||'{}')}catch{/* invalid browser preference */}
 return {...current,layout:layout({...defaults,...local})}
}

export function Brand({className,reverse=false}:{className?:string,reverse?:boolean}){
 const config=useBrand()
 const logo=logos.find(l=>l.id===config.logo)!
 const mask=(part:string)=>'url("/identity/'+logo.id+'/'+part+'.svg") center / contain no-repeat'
 return <span className={className} role="img" aria-label="PharmaRegen" style={{display:'inline-block',verticalAlign:'middle',aspectRatio:logo.width+'/100',height:'1.25em',position:'relative'}}>
   <span style={{position:'absolute',inset:0,mask:mask('black'),backgroundColor:'currentColor'}}/>
   {!reverse&&<span style={{position:'absolute',inset:0,mask:mask('accent'),backgroundColor:'var(--accent)'}}/>}
 </span>
}

export function BrandControls(){
 const config=useBrand()
 const [message,setMessage]=useState('')
 const list=(field:keyof Config,label:string,values:string[])=><label>{label}<select aria-label={label} value={config[field]} onChange={e=>{setBrand({[field]:field==='logo'?e.target.value:+e.target.value});setMessage('')}}>
  {values.map((name,i)=><option key={name} value={field==='logo'?logos[i].id:i}>{name}</option>)}</select></label>
 return <div className="brand-editor">
  {list('logo','Logo',logos.map(l=>l.id+' · '+l.name))}
  {list('palette','Palette',palettes.map(p=>p[0]))}
  {list('texture','Background',textures.map(t=>t[0]))}
  {list('type','Typography',types.map(t=>t.join(' + ')))}
  {list('glass','Glass finish',glasses)}
  <div className="brand-editor-actions"><button type="button" onClick={()=>{setBrand(null);setMessage('')}}>Reset brand</button><button type="button" onClick={async()=>{
   try{await navigator.clipboard.writeText(JSON.stringify(ownerConfig()));setMessage('Copied for admin')}catch{setMessage('Copy the text below')}
  }}>Copy for admin</button></div>
  {message&&<div role="status">{message}{message.startsWith('Copy ')&&<textarea aria-label="Brand settings" value={JSON.stringify(ownerConfig())} readOnly/>}</div>}
 </div>
}
