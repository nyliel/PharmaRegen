// Decorative macro studies. The treatment guides carry the anatomical diagrams.
export function ConcernArt({hair}:{hair:boolean}){
 return <svg aria-hidden="true" viewBox="0 0 600 550" preserveAspectRatio="xMidYMid slice">
  {hair?<g fill="none">
   <defs>
    <linearGradient id="fibre" x1="0" y1="0" x2="1" y2=".36">
     <stop stopColor="#321d12"/><stop offset=".26" stopColor="#b58a60"/><stop offset=".39" stopColor="#fff1d9"/>
     <stop offset=".55" stopColor="#90613c"/><stop offset=".72" stopColor="#492915"/><stop offset=".9" stopColor="#d6b898"/><stop offset="1" stopColor="#70492d"/>
    </linearGradient>
   </defs>
   {Array.from({length:94},(_,i)=><path key={i} d={`M${-175+i*4} 610 C${-60+i*3} ${60+i*5} ${330+i*3} ${710-i*5} 680 ${-100+i*5}`}
    stroke="url(#fibre)" opacity={.35+(i%9)*.07} strokeWidth={i%6===0?2:.86}/>)}
  </g>:<g>
   <defs>
    <radialGradient id="lipid" cx="38%" cy="32%" r="66%">
     <stop stopColor="#fff" stopOpacity=".36"/><stop offset=".58" stopColor="#fff" stopOpacity=".04"/>
     <stop offset=".86" stopColor="#b58a60" stopOpacity=".27"/><stop offset=".96" stopColor="#fff" stopOpacity=".62"/><stop offset="1" stopColor="#90613c" stopOpacity=".33"/>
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

export function ScienceArt({plasma}:{plasma:boolean}){
 return <svg viewBox="0 0 460 460" aria-hidden="true">
  <defs>
   <radialGradient id="vesicle" cx=".34" cy=".21" r=".78">
    <stop stopColor="#fff"/><stop offset=".16" stopColor="#ffeacb"/><stop offset=".58" stopColor="#d1a179"/>
    <stop offset=".86" stopColor="#95623d"/><stop offset=".95" stopColor="#c6986e"/><stop offset="1" stopColor="#fff1dc"/>
   </radialGradient>
   <g id="platelet">
    <ellipse rx="80" ry="57" fill="url(#vesicle)"/>
    <ellipse rx="68" ry="45" cy="-6" fill="#efe1d13a" stroke="#fff6"/>
    {Array.from({length:23},(_,i)=><circle key={i} cx={Math.sin(i*2.4)*Math.sqrt(i)*12} cy={Math.cos(i*2.4)*Math.sqrt(i)*8-6} r={2+i%6} fill="url(#vesicle)" opacity=".73"/>)}
   </g>
  </defs>
  {plasma?<g>
   {[[312,86,1,23],[100,164,.61,32],[338,338,.83,-23],[169,384,.49,12],[207,226,1.45,-32]].map(([x,y,s,a])=><use key={x} href="#platelet" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}/>)}
   {Array.from({length:28},(_,i)=><circle key={i} cx={230+Math.sin(i*2.3)*(148+i*2)} cy={230+Math.cos(i*2.3)*(148+i*2)} r={2+i%8} fill="url(#vesicle)"/>)}
  </g>:<g transform="translate(230 230) rotate(33)">
   {Array.from({length:37},(_,i)=>{
    const angle=i*.275,x=84*Math.sin(angle),z=Math.cos(angle)
    return <g key={i} transform={`translate(0 ${(i-18)*11.5})`}>
     <line x1={-x} x2={x} stroke="#b58a60" opacity=".55" strokeWidth="3"/>
     <circle cx={x} r={10+z*4} fill="url(#vesicle)"/><circle cx={-x} r={10-z*4} fill="url(#vesicle)"/>
    </g>
   })}
  </g>}
 </svg>
}
