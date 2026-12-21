import {useEffect,useRef,useState} from 'react'

import {ArrowUpRight,ChevronDown,Menu,X} from 'lucide-react'
import {Brand} from './brand'
import type {Service} from './catalog'
import {TurningLeaf} from './TurningLeaf'

const destinations=[
  ['/treatments','Treatments'],
  ['/science','Our science'],
  ['/pricing','Pricing'],
  ['/about','About'],
]

// Sample only the image beneath the bar, using a tiny copy once per image.
// The backdrop filter handles continuous colour changes between samples.
function observeBackdrop(bar:HTMLElement){
  const samples=new WeakMap<HTMLImageElement,Uint8ClampedArray>()
  const canvas=document.createElement('canvas')
  canvas.width=32
  canvas.height=16
  const context=canvas.getContext('2d',{willReadFrequently:true})
  function brightness(x:number,y:number){
    const layers=document.elementsFromPoint(x,y)
    for(const layer of layers){
      if(layer.classList.contains('barrier'))return .25
      if(layer.classList.contains('champagne')||layer.classList.contains('booking-bloom')){
        const rect=layer.getBoundingClientRect()
        const distance=Math.hypot((x-innerWidth/2)/Math.max(innerWidth*.76,innerHeight*.78),(y-rect.bottom)/rect.height)
        return Math.min(1,.32+distance**3)
      }
      if(layer.classList.contains('strands'))return .36
    }
    const image=layers.find(el=>el instanceof HTMLImageElement && !bar.contains(el))
    if(!context||!(image instanceof HTMLImageElement)||!image.naturalWidth||!image.currentSrc.startsWith(location.origin+'/'))return 1
    let data=samples.get(image)
    if(!data){
      context.drawImage(image,0,0,32,16)
      data=context.getImageData(0,0,32,16).data
      samples.set(image,data)
    }
    const rect=image.getBoundingClientRect()
    const scale=Math.max(rect.width/image.naturalWidth,rect.height/image.naturalHeight)
    const [px,py]=getComputedStyle(image).objectPosition.split(' ').map(s=>parseFloat(s)/100)
    const u=(x-rect.left-rect.width*px)/(scale*image.naturalWidth)+px
    const v=(y-rect.top-rect.height*py)/(scale*image.naturalHeight)+py
    const i=4*(Math.min(31,Math.floor(32*u))+32*Math.min(15,Math.floor(16*v)))
    return (data[i]*.21+data[i+1]*.72+data[i+2]*.07)/255
  }
  let frame=0,last=0,timer=0
  function update(){
    frame=0
    const compact=scrollY>64||bar.hasAttribute('data-compact')&&scrollY>16
    const {left,top,width,height}=bar.getBoundingClientRect()
    const light=[.16,.36,.56,.76].reduce((n,x)=>n+brightness(left+width*x,top+height/2),0)/4
    bar.toggleAttribute('data-compact',compact)
    const level=String(Math.round(Math.max(0,Math.min(1,(1-light)*1.75))*10)/10)
    if(bar.style.getPropertyValue('--shade')!==level)bar.style.setProperty('--shade',level)
    last=performance.now()
  }
  function schedule(){
    if(frame||timer)return
    timer=window.setTimeout(()=>{
      timer=0
      frame=requestAnimationFrame(update)
    },Math.max(0,75-performance.now()+last))
  }
  update()
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  document.addEventListener('load',schedule,true)
  return ()=>{
    window.removeEventListener('scroll',schedule)
    window.removeEventListener('resize',schedule)
    document.removeEventListener('load',schedule,true)
    cancelAnimationFrame(frame)
    clearTimeout(timer)
  }
}

export function Header({v,path,services}:{v:number;path:string;services:Service[]}){
  const [menu,setMenu]=useState(false)
  const [expanded,expand]=useState(false)
  const nav=useRef<HTMLElement>(null)
  const toggle=useRef<HTMLButtonElement>(null)
  const disclosure=useRef<HTMLButtonElement>(null)
  function close(){setMenu(false);expand(false)}
  useEffect(()=>{
    if(!menu&&!expanded)return
    function outside(e:PointerEvent){if(!nav.current?.contains(e.target as Node))close()}
    document.addEventListener('pointerdown',outside)
    return ()=>document.removeEventListener('pointerdown',outside)
  },[menu,expanded])
  if(v!==1)return <LegacyHeader v={v} path={path}/>
  function link(url:string,label:string){
    return <a href={url} aria-current={url===path?'page':undefined} onClick={close}>{label}</a>
  }
  return <header className="clinic-nav">
    <nav ref={nav} aria-label="Main" data-open={menu}
      onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))close()}}
      onKeyDown={e=>{
        if(e.key!=='Escape')return
        if(expanded){expand(false);disclosure.current?.focus()}
        else if(menu){close();toggle.current?.focus()}
      }}>
      <button ref={toggle} className="drawer-toggle" aria-controls="clinic-links" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>{expand(false);setMenu(!menu)}}>{menu?<X/>:<Menu/>}</button>
      <div id="clinic-links">
        <div className="links-left">
          {link('/','Home')}{link('/about','About us')}
          <div className="treatment-links" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))expand(false)}}>
            {link('/treatments','Treatments')}
            <button ref={disclosure} aria-label="Treatment menu" aria-expanded={expanded} aria-controls="directory" onClick={()=>expand(!expanded)}><ChevronDown size={15}/></button>
            <div id="directory" hidden={!expanded}>
              {(['hair','skin'] as const).map(group=><div key={group}>
                {link('/'+group,group==='hair'?'Hair & scalp':'Skin & face')}
                {services.filter(s=>s.category===group).map(s=><a key={s.id} href={'/treatments/'+s.id}>{s.name}</a>)}
              </div>)}
              {link('/compare','Compare treatments')}
            </div>
          </div>
        </div>
        <div className="links-right">{link('/pricing','Prices')}{link('/science','Science')}{link('/contact','Contact')}</div>
      </div>
      <a className="clinic-logo" href="/" aria-label="PharmaRegen home"><Brand/></a>
      <a className="btn" href="/booking">Book now <ArrowUpRight size={17}/></a>
    </nav>
  </header>
}

function LegacyHeader({v,path}:{v:number;path:string}){
  const header=useRef<HTMLElement>(null)
  const links=useRef<HTMLDivElement>(null)
  const toggle=useRef<HTMLButtonElement>(null)
  const [open,setOpen]=useState(false)
  const active=path.startsWith('/treatments/')||['/compare','/skin','/hair'].includes(path)?'/treatments':path
  function move(target?:HTMLElement|null){
    const group=links.current!
    const link=target??group.querySelector<HTMLElement>('[aria-current]')
    if(link){
      group.style.setProperty('--offset',link.offsetLeft+'px')
      group.style.setProperty('--size',link.offsetWidth+'px')
    }
    group.toggleAttribute('data-lit',!!link)
  }
  useEffect(()=>observeBackdrop(header.current!),[])
  useEffect(()=>{
    const group=links.current!
    const fit=new ResizeObserver(()=>move(group.querySelector('a:focus-visible, a:hover')))
    for(const link of group.children)fit.observe(link)
    return ()=>fit.disconnect()
  },[active])
  useEffect(()=>{
    if(!open)return
    function outside(e:PointerEvent){
      if(!header.current?.contains(e.target as Node))setOpen(false)
    }
    function escape(e:KeyboardEvent){
      if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}
    }
    document.addEventListener('pointerdown',outside)
    document.addEventListener('keydown',escape)
    return ()=>{
      document.removeEventListener('pointerdown',outside)
      document.removeEventListener('keydown',escape)
    }
  },[open])
  return <header className="pr-mast" ref={header} data-design={v}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <svg width="0" height="0" aria-hidden="true" className="pr-optics">
      <filter id="pr-refract" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href="/pictures/edge-map.png" width="100%" height="100%" preserveAspectRatio="none" result="lens"/>
        <feDisplacementMap in="SourceGraphic" in2="lens" scale="15" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </svg>
    <nav aria-label="Main" className="pr-bar">
      <a href="/" className="pr-leaf" aria-label="PharmaRegen home" aria-current={path==='/'?'page':undefined}><TurningLeaf/></a>
      <button type="button" className="pr-toggle" ref={toggle} aria-label={open?'Close menu':'Open menu'}
        aria-controls="primary-links" aria-expanded={open} onClick={()=>setOpen(!open)}/>
      <div className="pr-links" id="primary-links" ref={links} data-open={open}
        onPointerLeave={()=>move(links.current?.querySelector('a:focus-visible'))}
        onBlur={()=>move(links.current?.querySelector('a:hover'))}>
        {destinations.map(([href,title])=><a key={href} href={href}
          aria-current={active===href?(path===href?'page':'location'):undefined}
          onPointerEnter={e=>{if(e.pointerType!=='touch')move(e.currentTarget)}}
          onFocus={e=>move(e.currentTarget)}>{title}</a>)}
      </div>
      <a href="/booking" className="pr-reserve" aria-current={path==='/booking'?'page':undefined}>Book appointment</a>
    </nav>
  </header>
}
