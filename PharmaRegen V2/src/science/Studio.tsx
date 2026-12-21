import {useState} from 'react'
import Diagram from './Diagram'
import {labels, formats} from './stages'
import {treatments} from './data'
import {Brand,ownerConfig} from '../brand'

export default function Studio(){
  const [id,setId]=useState('prp')
  const [v,setV]=useState(()=>ownerConfig().layout.Science)
  const [other,setOther]=useState(0)
  const [saved,setSaved]=useState('')
  const options=formats.map((item,i)=><option key={item} value={i+1}>{item}</option>)
  const record=treatments[id]
  return <main className="sc-studio">
    <div className="sc-heading"><a href="/portal">← Presentation portal</a><Brand/></div>
    <h1>Scientific illustrations</h1>
    <p>Explore each process at your own pace. Open a magnifier for the science behind the picture.</p>
    <div className="sc-settings">
      <label>Treatment<select value={id} onChange={e=>setId(e.target.value)}>{Object.entries(labels).map(([key,name])=><option key={key} value={key}>{name}</option>)}</select></label>
      <label>Presentation<select value={v} onChange={e=>setV(+e.target.value)}>{options}</select></label>
      <label>Compare with<select value={other} onChange={e=>setOther(+e.target.value)}><option value={0}>Off</option>{options}</select></label>
      <button type="button" onClick={()=>{localStorage.setItem('pr-layout',JSON.stringify({...ownerConfig().layout,Science:v}));setSaved(formats[v-1])}}>Apply to preview</button>
      <span role="status">{saved && 'Saved here · '+saved}</span>
    </div>
    <div className="sc-pair">
      <Diagram id={id} variant={v}/>
      {other>0&&<Diagram id={id} variant={other}/>}
    </div>
    <h2>What the evidence tells us</h2>
    <p>{record.evidence}</p>
    <ul>{record.sources.map(s=><li key={s.url}><a href={s.url}>{s.title}</a></li>)}</ul>
    <p>For private review. See the <a href="/reports/clinical">clinical evidence register</a> and the <a href="/reports/regulatory">release checklist</a>. Export saved choices from the <a href="/portal">presentation portal</a>.</p>
  </main>
}
