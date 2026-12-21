import {createRoot,hydrateRoot} from 'react-dom/client'
import {Component,lazy,Suspense,type ReactNode} from 'react'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/dm-sans'
import './styles.css'
import Public from './Public'
import {applyBrand} from './brand'
import {initMotionEngine} from './site/motion'
import {layout,type Data} from './catalog'
const Admin=lazy(()=>import('./clinic/Admin'))
const Booking=lazy(()=>import('./clinic/Booking'))
const Science=lazy(()=>import('./science/Studio'))
const Identity=lazy(()=>import('./brand/Studio'))
const Studies=lazy(()=>import('./Studies'))
const PerfReport=lazy(()=>import('./site/PerfReport'))
class Boundary extends Component<{children:ReactNode}>{
 state={error:false}
 static getDerivedStateFromError(){return {error:true}}
 render(){return this.state.error?<Failure/>:this.props.children}
}
function Failure(){return <main className="inset"><h1>We couldn’t load this page</h1><p>Please check your connection. If you were making a reservation, check its status before trying again.</p><a href="/">Return home</a></main>}
const path=location.pathname
const root=document.getElementById('root')!
async function boot(){
 const state=document.getElementById('state')
 const data:Data=state?JSON.parse(state.textContent!):await fetch('/api/catalog').then(r=>r.json())
 applyBrand(data.settings.brand)
 const q=new URLSearchParams(location.search)
 const config=layout({...JSON.parse(data.settings.brand||'{}')?.layout,...JSON.parse(localStorage.getItem('pr-layout')||'{}'),...(q.get('part')?{[q.get('part')!]:Number(q.get('v'))}:{})})
 const page=path==='/admin'?<Admin variant={config.Dashboard}/>:path==='/studio/science'?<Science/>:path==='/studio/performance'?<PerfReport/>:['/studio/brand','/studio/logos'].includes(path)?<Identity/>:['/portal','/studio/website','/studio/animation'].includes(path)?<Studies data={data}/>:<Public path={path} data={data} layout={config}>{['/booking','/manage','/confirmation'].includes(path)?<Booking variant={config.Booking} confirmation={config.Confirmation}/>:null}</Public>
 const app=<Boundary><Suspense fallback={<p role="status" className="inset">Opening PharmaRegen…</p>}>{page}</Suspense></Boundary>
 // A personal layout selection can change the tree before hydration.
 if(root.firstElementChild&&Object.values(config).every(n=>n===1))hydrateRoot(root,<Boundary>{page}</Boundary>)
 else createRoot(root).render(app)
}
boot().then(()=>initMotionEngine()).catch(()=>createRoot(root).render(<Failure/>))
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()})
