import {useId, useRef, useState} from 'react'
import {ArrowLeft, ArrowRight, Plus, Minus} from 'lucide-react'
import Art from './Art'
import {stages, labels} from './stages'
import './science.css'

function Frame({id,n}:{id:string;n:number}) {
  const [scene,title,summary,x,y,label,detail] = stages[id][n]
  const [open,setOpen]=useState(false)
  const target = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const sx=x/6.4, sy=y/4.1
  return <div className="sc-frame" onKeyDown={e=>{if(open && e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}>
    <div className="sc-plate" role="group" aria-label={title+' illustration'}>
      <div className="sc-graphic" role="img" aria-label={summary+' Detail shown. '+label+'.'} style={{transformOrigin:sx+'% '+sy+'%'}}>
        <Art scene={scene} pn={id==='pn'}/>
      </div>
      <button type="button" ref={toggle} style={{left:sx+'%',top:sy+'%'}} className="sc-point" aria-label={'Explore '+label} aria-controls={target} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<Minus size={17}/>:<Plus size={17}/>}</button>
    </div>
    <div id={target} hidden={!open} className="sc-inset">
      <strong>{label}</strong> {detail}
    </div>
  </div>
}

function Lesson({id,v}:{id:string;v:number}) {
  const list = stages[id]
  const [n,setN] = useState(0)
  const selected=list[n]
  function description(i:number){
    return <div className="sc-copy">
      <span className="sc-kicker">Step {i+1} of {list.length}</span>
      <h3>{list[i][1]}</h3>
      <p>{list[i][2]}</p>
    </div>
  }
  return <figure className={'sc-lesson sc-v'+v} aria-label={labels[id as keyof typeof labels] + ' illustrated guide'}>
    <figcaption><span>{labels[id as keyof typeof labels]} · Illustrated guide</span> <span>Use + to magnify</span></figcaption>
    {v>=4 ? <div className="sc-series">{list.map(([scene],i)=>
      <section key={scene}><Frame id={id} n={i}/>{description(i)}</section>)}</div> :
      <div className="sc-single">
        {v!==1&&<div className="sc-list" aria-label="Stages">
          {list.map(([scene,name],i)=><button key={scene} type="button" aria-pressed={i===n} onClick={()=>setN(i)}>
            {v===2&&<Art scene={scene} pn={id==='pn'}/>} <span>{i+1}. {name}</span>
          </button>)}
        </div>}
        <Frame key={selected[0]} id={id} n={n}/>
        <div className="sc-reading">
          <div aria-live="polite" aria-atomic="true">{description(n)}</div>
          {v===1&&<div className="sc-progress">{list.map(([,name],i)=><button key={name} type="button" aria-label={'Show step '+(i+1)+', '+name} aria-pressed={i===n} onClick={()=>setN(i)}>{i+1}</button>)}</div>}
          <div className="sc-actions">
            <button type="button" aria-label="Previous step" disabled={!n} onClick={()=>setN(n-1)}><ArrowLeft size={17}/></button>
            <button type="button" onClick={()=>setN((n+1)%list.length)}>{n===list.length-1?'Start again':'Next step'} <ArrowRight size={17}/></button>
          </div>
        </div>
      </div>}
    <small>Illustrations show processes at different scales. Individual results vary.</small>
  </figure>
}

export default function Diagram({id,variant=1}:{id:string;variant?:number}) {
  if(!Object.hasOwn(stages,id)) return null
  const v = [1,2,3,4,5].includes(variant)?variant:1
  return <Lesson key={id+v} id={id} v={v}/>
}
