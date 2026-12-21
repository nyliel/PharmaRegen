// Decorative macro studies. The treatment guides carry the anatomical diagrams.
export function ConcernArt({hair}:{hair:boolean}){
 return <svg aria-hidden="true" viewBox="0 0 600 550" preserveAspectRatio="xMidYMid slice">
  {hair?<g fill="none">
   <defs>
    <linearGradient id="fibre" x1="0" y1="0" x2="1" y2=".36">
     <stop stopColor="#0f1f1d"/><stop offset=".26" stopColor="#58a2a7"/><stop offset=".39" stopColor="#f5f3f0"/>
     <stop offset=".55" stopColor="#3a5964"/><stop offset=".72" stopColor="#18211f"/><stop offset=".9" stopColor="#d4cdc4"/><stop offset="1" stopColor="#1c4540"/>
    </linearGradient>
   </defs>
   {Array.from({length:94},(_,i)=><path key={i} d={`M${-175+i*4} 610 C${-60+i*3} ${60+i*5} ${330+i*3} ${710-i*5} 680 ${-100+i*5}`}
    stroke="url(#fibre)" opacity={.35+(i%9)*.07} strokeWidth={i%6===0?2:.86}/>)}
  </g>:<g>
   <defs>
    <radialGradient id="lipid" cx="38%" cy="32%" r="66%">
     <stop stopColor="#fff" stopOpacity=".36"/><stop offset=".58" stopColor="#fff" stopOpacity=".04"/>
     <stop offset=".86" stopColor="#58a2a7" stopOpacity=".27"/><stop offset=".96" stopColor="#fff" stopOpacity=".62"/><stop offset="1" stopColor="#1c4540" stopOpacity=".33"/>
    </radialGradient>
    <linearGradient id="glint" x2=".1" y2="1"><stop stopColor="#fff"/><stop offset=".45" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#fff" stopOpacity=".7"/></linearGradient>
   </defs>
   {[[230,560,202],[528,260,155],[375,327,57],[102,270,83],[265,307,31],[537,567,121],[596,53,44],[35,473,33]].map(([x,y,r])=>
    <g key={x} transform={`translate(${x} ${y}) scale(${r/100})`} fill="url(#lipid)" stroke="url(#glint)">
     <circle r="100"/><path d="M-82 -37Q-57 -90 3 -91" fill="none" strokeLinecap="round" strokeWidth="3"/>
    </g>)}
  </g>}
 </svg>
}

// The five paths through the scene are bounded to keep space between the discs.
const discs=[
 [304,79,.94,23,24],[73,130,.61,32,20],[357,337,.86,-23,30],
 [140,384,.54,12,24],[202,226,1.42,-32,30]
]
const particles=[
 [37,242,3],[62,300,6],[71,359,3],[24,164,4],[40,58,5],[119,58,9],
 [175,88,4],[213,33,5],[173,31,2],[146,116,3],[212,102,4],
 [345,174,8],[387,137,4],[413,100,7],[423,245,4],[381,225,9],
 [333,265,3],[279,308,4],[240,361,8],[204,412,3],[292,410,5],
 [362,423,3],[430,380,7],[106,434,4],[135,17,3],[448,204,2],
 [336,220,3],[67,209,5],[80,256,2],[374,48,2]
]

function Suspension(){
 return <>
  <defs>
   <radialGradient id="cell-wall" cx=".42" cy=".25" r=".76">
    <stop stopColor="#f5f3f0"/><stop offset=".42" stopColor="#d5e5e4"/>
    <stop offset=".82" stopColor="#58a2a7"/><stop offset=".93" stopColor="#3a5964"/>
    <stop offset="1" stopColor="#d4cdc4"/>
   </radialGradient>
   <radialGradient id="cell-face" cx=".28" cy=".17" r=".89">
    <stop stopColor="#ffffff"/><stop offset=".35" stopColor="#e5f0ef"/>
    <stop offset=".84" stopColor="#58a2a7"/><stop offset="1" stopColor="#d4cdc4"/>
   </radialGradient>
   <linearGradient id="cell-edge" x1=".25" y1=".06" x2=".64" y2="1">
    <stop stopColor="white"/><stop offset=".4" stopColor="#f5f3f0" stopOpacity=".18"/>
    <stop offset=".94" stopColor="#f5f3f0" stopOpacity=".95"/>
   </linearGradient>
   <radialGradient id="soft-light">
    <stop stopColor="#fff"/><stop offset="1" stopColor="#fff" stopOpacity="0"/>
   </radialGradient>
  </defs>
  {particles.map(([x,y,r],i)=><circle key={x} className="satellite" cx={x} cy={y} r={r}
   fill="url(#vesicle)" opacity={r<5?.65:.9}
   style={{animationDuration:[15,20,24,30][i%4]+'s',animationDelay:-i*1.7+'s'}}/>)}
  {discs.map(([x,y,size,angle,period],i)=>
   <g key={x} className="cell" transform={`translate(${x} ${y}) scale(${size})`}>
    <g className="float-cell" style={{animationDuration:period+'s',animationDelay:-i*4.3+'s'}}>
     <g transform={`rotate(${angle})`}>
      <ellipse rx="80" ry="57" cy="1" fill="url(#cell-wall)" stroke="url(#cell-edge)" strokeWidth=".65"/>
      <ellipse rx="73" ry="47" cy="-7" fill="url(#cell-face)" stroke="url(#cell-edge)" strokeWidth="1.15"/>
      <ellipse rx="68" ry="41" cy="-7" fill="#f5f3f036" stroke="#f5f3f04d" strokeWidth=".5"/>
      <g className="inclusions">
       {Array.from({length:27},(_,j)=>{
        const phase=j*2.4+i*.8,radius=Math.sqrt(j+.4)
        return <circle key={j} cx={Math.sin(phase)*radius*11.6} cy={Math.cos(phase)*radius*6.7-7}
         r={1.65+(j*3+i)%5} fill="url(#vesicle)" opacity=".72" stroke="#fff5" strokeWidth=".45"/>
       })}
      </g>
      <g className="cell-sheen" fill="url(#soft-light)">
       <ellipse cx="-23" cy="-30" rx="37" ry="14"/>
       <ellipse cx="47" cy="21" rx="13" ry="3" transform="rotate(-28 47 21)"/>
      </g>
     </g>
    </g>
   </g>)}
 </>
}

export function ScienceArt({plasma}:{plasma:boolean}){
 return <svg viewBox="0 0 460 460" aria-hidden="true">
  <defs>
   <radialGradient id="vesicle" cx=".34" cy=".21" r=".78">
    <stop stopColor="#fff"/><stop offset=".16" stopColor="#d5e5e4"/><stop offset=".58" stopColor="#58a2a7"/>
    <stop offset=".86" stopColor="#1c4540"/><stop offset=".95" stopColor="#3a5964"/><stop offset="1" stopColor="#f5f3f0"/>
   </radialGradient>
  </defs>
  {plasma?<Suspension/>:
  <g transform="translate(230 230) rotate(33)">
   {Array.from({length:37},(_,i)=>{
    const angle=i*.275,x=84*Math.sin(angle),z=Math.cos(angle)
    return <g key={i} transform={`translate(0 ${(i-18)*11.5})`}>
     <line x1={-x} x2={x} stroke="#3a5964" opacity=".55" strokeWidth="3"/>
     <circle cx={x} r={10+z*4} fill="url(#vesicle)"/><circle cx={-x} r={10-z*4} fill="url(#vesicle)"/>
    </g>
   })}
  </g>}
 </svg>
}
