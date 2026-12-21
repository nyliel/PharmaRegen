// P016 split only at the original compound path's movetos.
const parts=[
 ['upper','M48 6Q6 37 26 66Q22 48 48 26Q70 13 48 6'],
 ['lower','M51 94Q93 63 73 34Q77 52 51 74Q29 87 51 94'],
 ['middle','M61 25Q26 53 39 76Q73 48 61 25']
]

export function TurningLeaf({glass=false}:{glass?:boolean}){
 return <svg className="turning-leaf" viewBox="0 0 100 100" aria-hidden="true" fill={glass?'url(#leaf-glass)':'currentColor'}>
  {glass&&<defs>
   <linearGradient id="leaf-glass" x1=".09" y1=".06" x2=".87" y2=".95">
    <stop offset="0" stopColor="#ffffff" stopOpacity=".34"/>
    <stop offset=".22" stopColor="#ffffff" stopOpacity=".14"/>
    <stop offset=".5" stopColor="#ffffff" stopOpacity=".06"/>
    <stop offset=".76" stopColor="#ffffff" stopOpacity=".15"/>
    <stop offset=".94" stopColor="#ffffff" stopOpacity=".28"/>
    <stop offset="1" stopColor="#ffffff" stopOpacity=".16"/>
   </linearGradient>
   <linearGradient id="leaf-edge" gradientUnits="userSpaceOnUse" x1="46" y1="5" x2="52" y2="94">
    <stop offset="0" stopColor="#ffffff" stopOpacity=".82"/>
    <stop offset=".24" stopColor="#ffffff" stopOpacity=".38"/>
    <stop offset=".5" stopColor="#ffffff" stopOpacity=".22"/>
    <stop offset=".76" stopColor="#ffffff" stopOpacity=".46"/>
    <stop offset="1" stopColor="#ffffff" stopOpacity=".72"/>
   </linearGradient>
   <linearGradient id="leaf-light" x1="0" y1=".1" x2=".9" y2=".9">
    <stop offset=".37" stopColor="white" stopOpacity="0"/>
    <stop offset=".48" stopColor="white" stopOpacity=".074"/>
    <stop offset=".61" stopColor="white" stopOpacity="0"/>
   </linearGradient>
   <clipPath id="leaf-surface">{parts.map(([name])=><use key={name} href={'#glass-'+name}/>)}</clipPath>
  </defs>}
  {parts.map(([name,d])=><path key={name} className={'leaf-'+name} id={glass?'glass-'+name:undefined} d={d}/>)}
  {glass&&<g clipPath="url(#leaf-surface)">
   <rect className="glint" x="-50" y="-50" width="200" height="200" fill="url(#leaf-light)"/>
  </g>}
 </svg>
}
