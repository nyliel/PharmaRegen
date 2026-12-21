import { useId } from 'react'

const seq = (n: number) => Array.from({length:n}, (_, i) => i)
const gold = '#c6883b'
const teal = '#1c4540'
const rose = '#aa6652'
const cream = '#fff8ed'

function Cell({x, y, a=0}:{x:number;y:number;a?:number}) {
  return <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M-53 3C-15 0 -17 -15 2 -12 S23 -1 51 -8 Q20 -1 10 9 Q-2 16 -15 9 Z" fill="#afc7ad" stroke={teal}/>
    <ellipse rx="10" ry="5" fill={teal} transform="rotate(-9)"/>
  </g>
}

function Follicle({at=385}:{at?:number}) {
  return <g transform={`translate(${at} 0) skewX(-9)`}>
    <path d="M-18 151 Q-63 155 -68 192 C-99 229 -35 242 -43 216 C-19 224 -4 210 -22 188 Q-32 171 -10 163" fill="#f2cb91" stroke={rose} strokeWidth="2"/>
    {[[ -62,195],[-46,182],[-43,203],[-64,214]].map(([x,y])=><circle key={x} cx={x} cy={y} r="10" fill="#ffdfab" stroke="#c8966c"/>)}
    <path d="M-28 126C-14 149 -25 241 -38 277 C-66 349 -39 370 0 374 C39 370 66 349 38 277 C25 241 14 149 28 126Z" fill="#fce6d4" stroke={rose} strokeWidth="3"/>
    <path d="M-16 131Q-7 233 -27 281 C-54 362 -24 364 0 366 C24 364 54 362 27 281 Q7 233 16 131Z" fill="#e6ac88" stroke={rose} strokeWidth="1.5"/>
    {[-1,1].map(s=><g key={s} transform={`scale(${s} 1)`}>
      {seq(11).map(i=><ellipse key={i} cx={19+Math.max(0,i-4)*2.6} cy={154+i*16} rx="2" ry="4" fill={rose} opacity=".72"/>)}
    </g>)}
    <path d="M-7 261Q-4 137 13 13Q7 149 8 250 C10 304 31 303 29 329 C25 358 -25 358 -29 329 C-31 310 -9 295 -7 261" fill="#613e32" stroke="#472f28" strokeWidth="2"/>
    <path d="M0 292Q8 213 9 76" fill="none" stroke="#b47855" strokeWidth="3"/>
    {seq(15).map(i=><circle key={i} cx={Math.cos(i*.245)*24} cy={334-Math.sin(i*.245)*25} r="4" fill="#bb845f"/>)}
    <path d="M-7 377L-6 353C-33 340 -9 317 0 315C9 317 33 340 6 353L7 377" fill="#efb5a2" stroke={rose} strokeWidth="1.6"/>
    <path d="M-50 392Q-1 394 -3 371L-5 343Q0 320 5 343L5 365Q4 392 53 395" stroke="#bd7367" strokeWidth="4" fill="none"/>
  </g>
}

function Tissue({uid, scalp}:{uid:string; scalp:boolean}) {
  return <g>
    <rect width="640" y="144" height="266" fill={`url(#${uid}fibres)`}/>
    {seq(8).map(i=><Cell key={i} x={i*94+8} y={241+(i*41)%97} a={i%2?16:-13}/>)}
    <path d="M0 350Q45 329 104 351T218 350T333 352T451 348T570 346T690 350V410H0Z" fill={`url(#${uid}fat)`}/>
    <path d="M0 371C93 391 83 349 124 358 S219 394 304 389 S420 364 492 364 S570 392 640 376" fill="none" stroke="#ca806b" strokeWidth="8"/>
    <path d="M113 358 C88 313 135 313 128 283 M503 366Q477 335 517 301" stroke="#ca806b" fill="none" strokeWidth="3"/>
    <path d="M0 126Q40 117 80 126 T160 126 T240 126 T320 126 T400 126 T480 126 T560 126 T640 126 V193 Q610 217 580 193 T520 193 T460 193 T400 193 T340 193 T280 193 T220 193 T160 193 T100 193 T40 193 T-20 193Z" fill={`url(#${uid}surface)`} stroke={rose} strokeWidth="2"/>
    <path d="M0 126Q40 117 80 126 T160 126 T240 126 T320 126 T400 126 T480 126 T560 126 T640 126" stroke="#c28565" strokeWidth="9" fill="none"/>
    <path d="M0 123Q40 114 80 123 T160 123 T240 123 T320 123 T400 123 T480 123 T560 123 T640 123" stroke="#f4c79d" strokeWidth="4" fill="none" strokeDasharray="27 2"/>
    {scalp && <><Follicle at={150}/><Follicle at={471}/></>}
  </g>
}

function Platelet({transform}:{transform:string}) {
  return <g transform={transform}>
    <path d="M-33 -3Q-30 -17 -14 -17L-2 -31L0 -17Q8 -18 16 -14L33 -24L24 -9Q37 -5 28 5L44 12L23 11Q7 22 -7 15L-17 24L-15 12Q-30 12 -33 -3" stroke="#9f6333" fill="#ecc684"/>
    {seq(12).map(i=><circle key={i} r={i%2+1.4} cx={(i*7)%39-19} cy={(i*11)%18-9} fill="#a2673c"/>)}
  </g>
}

function Blood({scene,uid}:{scene:string;uid:string}) {
  const split=scene==='separate'
  return scene==='spin'?<g>
    <circle cx="320" cy="205" r="174" fill="#dad6c8" stroke="#b1a091" strokeWidth="6"/>
    <circle cx="320" cy="205" r="158" fill="#fffcf5" stroke="#ad9b88" strokeWidth="3"/>
    <g className="sc-rotor">
      {seq(8).map(i=><g key={i} transform={`rotate(${i*45} 320 205)`}>
        <rect x="285" width="70" y="61" height="127" rx="28" fill="#aaa499" stroke="#66584c"/>
        <circle cx="320" cy="97" r="28" fill="#605248"/>
        <circle cx="320" cy="97" r="23" stroke="#dbba93" strokeWidth="5" fill="#a84632"/>
      </g>)}
    </g>
    <circle cx="320" cy="205" r="58" fill="#e3cead" stroke="#948477" strokeWidth="3"/>
    <circle cx="320" cy="205" r="32" fill="#bfa588" stroke="#f5e4cb" strokeWidth="3"/>
    <path d="M125 205A195 195 0 0 1 274 15L256 10M515 205A195 195 0 0 1 366 395L384 400" fill="none" stroke={gold} strokeWidth="3"/>
  </g>:<g>
    <path d="M179 62V320A56 56 0 0 0 291 320V62Z" fill="#e2e9e2" stroke="#748780" strokeWidth="3"/>
    <path d="M186 113V318A49 49 0 0 0 284 318V113Z" fill={`url(#${uid}red)`}/>
    {split && <g className="sc-split"><rect x="186" y="113" width="98" height="114" fill="#edbf59"/><rect x="186" y="226" width="98" height="6" fill={cream}/></g>}
    <ellipse cx="235" cy="113" rx="49" ry="8" fill={split?'#f9db8b':'#bd5840'}/>
    {seq(9).map(i=><path key={i} d={`M282 ${i*23+98}h${i%2?-14:-23}`} stroke="#fff7e3" strokeWidth="2"/>)}
    <path d="M201 76V305Q201 334 213 339" stroke="#fff" strokeWidth="13" opacity=".38" fill="none"/>
    <rect x="169" y="30" rx="8" width="132" height="49" fill={`url(#${uid}metal)`} stroke="#8a7564" strokeWidth="2"/>
    {seq(16).map(i=><path key={i} d={`M${i*7+181} 35v33`} stroke="#795f50" opacity=".5" strokeWidth="3"/>)}
    <path d={split?'M272 120L439 82V312L272 215Z':'M272 167L439 82V312L272 243Z'} stroke="#a37750" fill="#d2b486" fillOpacity=".2" strokeDasharray="5 4"/>
    <circle cx="468" cy="198" r="119" fill={split?'#ffebae':'#f7d8b9'} stroke="#a37750" strokeWidth="2"/>
    {seq(split?9:3).map(i=><Platelet key={i} transform={`translate(${468+73*Math.cos(i*2.39)} ${198+72*Math.sin(i*2.39)}) rotate(${i*22}) scale(.6)`}/>)}
    <Platelet transform="translate(460 197) rotate(-20) scale(.95)"/>
    {!split&&[[394,181],[459,126],[520,142],[487,270],[559,231],[402,256],[453,231]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${25*i})`}><ellipse rx="31" ry="22" fill="#bb5743" stroke="#923827" strokeWidth="2"/><ellipse rx="19" ry="12" fill="#d47862"/></g>)}
  </g>
}

function Vesicle({x,y,size}:{x:number;y:number;size:number}) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <circle r="155" fill="#f7e3c5" stroke="#d6b086" strokeWidth="18"/>
    {seq(72).map(i=><g key={i} transform={`rotate(${i*5})`}>
      <path d="M-3 -164v20M3 -164v20" stroke="#bc8757" strokeWidth="2.5"/>
      <circle cy="-165" r="6" fill="#eec995" stroke="#98613b"/><circle cy="-143" r="5" fill="#fce0b5" stroke="#98613b"/>
    </g>)}
    {seq(7).map(i=><g key={i} transform={`rotate(${i*53})`}>
      <rect x="-12" y="-186" width="11" height="57" rx="6" fill={teal}/>
      <rect x="1" y="-175" width="13" height="52" rx="6" fill="#61988b" stroke={teal}/>
    </g>)}
    <g className="sc-drift">
      {seq(6).map(i=><path key={i} d="M-52 0Q-41 -24 -30 0T-8 0T14 0T36 0" transform={`rotate(${i*60}) translate(0 -91) rotate(26)`} stroke={i%2?teal:rose} strokeWidth="6" fill="none" strokeLinecap="round"/>)}
      {seq(10).map(i=><circle key={i} cx={47*Math.cos(i*2.2)} cy={46*Math.sin(i*2.2)} r="9" fill={i%2?gold:'#c3755f'}/>)}
      <path d="M-20 15C-40 -16 -4 -21 1 -7S22 14 14 0 S9 -30 29 -15" stroke={teal} strokeWidth="7" fill="none"/>
    </g>
  </g>
}

function Molecule({scene}:{scene:string}) {
  if(scene==='strand')return <g transform="translate(320 205) rotate(-16) translate(-320 -205)">
    {seq(23).map(i=><g key={i} transform={`translate(${45+i*25},${198+Math.sin(i*.45)*38}) rotate(${Math.cos(i*.45)*32})`}>
      <rect width="15" height={50+i%2*19} x="-7" y="9" rx="7" fill={[teal,'#ba7956','#958258','#639f9b'][i%4]}/>
      <path d="M0 -14L15 -4L9 12H-9L-15 -4Z" fill="#f7d5a7" stroke="#946539" strokeWidth="2"/>
      {i<22&&<circle cx="13" cy="-4" r="6" fill={gold} stroke="#906139"/>}
    </g>)}
  </g>
  if(scene==='vesicle')return <Vesicle x={320} y={205} size={1}/>
  if(scene==='matrix')return <g>
    <Cell x={318} y={200} a={-15}/>
    {seq(10).map(i=><g key={i} transform={`translate(${85+i*49} ${95+((i*127)%220)}) rotate(${28*i})`}>
      <path d="M-51 0Q-33 -30 -15 0T20 0T55 0" fill="none" stroke={gold} strokeWidth="6" strokeDasharray="6 3" strokeLinecap="round"/>
    </g>)}
    <g transform="translate(320 203) rotate(-15) scale(4.5)"><Cell x={0} y={0}/></g>
  </g>
  if(scene==='release')return <g>
    <Platelet transform="translate(209 203) rotate(-30) scale(4.4)"/>
    <g className="sc-release">
      {seq(22).map(i=><circle key={i} cx={356+(i*109)%192} cy={104+(i*41)%200} r={4+i%6} fill={i%2?teal:gold}/>)}
    </g>
  </g>
  return <g>
    <path d={scene==='uptake'?'M0 223C213 182 221 214 222 262C225 412 430 396 418 257C414 183 503 214 640 198V410H0Z':'M0 219Q150 184 320 218T640 212V410H0Z'} fill="#c7ddd3" stroke={teal} strokeWidth="6"/>
    {seq(10).map(i=><circle key={i} cx={i*66+30} cy={345+(i*51)%57} r={i%3*5+5} fill="#81b1a1"/>)}
    <Vesicle x={320} y={scene==='uptake'?269:125} size={.43}/>
    {scene==='binding'&&<path d="M306 189L320 212L335 192M320 211V242" stroke="#815344" strokeWidth="10" fill="none" strokeLinecap="round"/>}
  </g>
}

function Surface({scene,uid,pn}:{scene:string;uid:string;pn:boolean}) {
  const scalp=['inject','follicle','scalp','lift','mist'].includes(scene)
  const syringe=scene==='inject'
  return <g>
    <Tissue uid={uid} scalp={scalp}/>
    {scene==='follicle'&&<circle cx="419" cy="318" r="74" fill="none" stroke={teal} strokeDasharray="5 6" strokeWidth="2.5"/>}
    {syringe&&<g transform="translate(320 208) rotate(28)">
      <g className="sc-release">{seq(16).map(i=><circle key={i} cx={(i*17)%51-25} cy={(i*31)%49-18} r={i%3+3} fill={pn?teal:gold}/>)}</g>
      <path d="M-3 -115V-10L3 1V-115" fill="#8b8886" stroke="#434341"/>
      <path d="M-11 -106L-16 -134H16L11 -106Z" fill="#b5946d" stroke="#796a59"/>
      <rect x="-29" width="58" y="-255" height="123" fill={pn?'#b8ddd1':'#fada86'} stroke="#867560" strokeWidth="3"/>
      <path d="M-17 -250V-137" stroke="#fff" opacity=".55" strokeWidth="8"/>
      {seq(8).map(i=><path key={i} d={`M26 ${-148-i*12}h${i%2?-15:-23}`} stroke="#665845" strokeWidth="2"/>)}
    </g>}
    {['scalp','wash','lift','suction','drain'].includes(scene)&&<g>
      <path d="M241 -1L251 87Q251 121 277 121H363Q389 121 389 87L399 -1Z" fill={`url(#${uid}metal)`} stroke="#766557" strokeWidth="2"/>
      <path d="M278 1V84Q278 109 235 116H405Q362 109 362 84V1" fill="#d9e9e3" fillOpacity=".89" stroke="#69847b" strokeWidth="2"/>
      {scene!=='drain'&&<g className={scene==='suction'||scene==='lift'?'sc-lift':'sc-wash'}>
        {seq(21).map(i=><ellipse key={i} cx={295+(i*41)%52} cy={8+(i*29)%105} rx={i%4+3} ry={i%3+2} fill={i%3&&scene!=='wash'?gold:teal} opacity=".69"/>)}
      </g>}
      {seq(11).map(i=><path key={i} d="M-10 2Q-9 -7 10 -1Q4 6 -10 2" transform={`translate(${196+i*23} ${112+i%3*2}) rotate(${i%2?-18:7})`} fill="#d9ae7e" stroke="#b68557"/>)}
    </g>}
    {['mist','hydrate','boost'].includes(scene)&&<g className="sc-wash">
      {seq(5).map(i=><path d="M0 -24Q-25 14 0 15Q25 14 0 -24" transform={`translate(${219+i*49} ${64+(i%2)*22})`} key={i} fill={scene==='boost'?'#f3ce92':'#afd2c9'} stroke={scene==='boost'?gold:teal} strokeWidth="2"/>)}
      <path d="M190 117Q252 125 302 118T449 117" stroke={teal} opacity=".65" strokeWidth="8" fill="none"/>
    </g>}
    {scene==='light'&&<g>
      <rect x="90" y="21" width="460" height="36" rx="15" fill={`url(#${uid}metal)`}/>
      {seq(10).map(i=><path key={i} d={`M${112+46*i} 54l-35 71h70Z`} fill="#de7b67" opacity=".34"/>)}
    </g>}
    {['channels','needles'].includes(scene)&&<g>
      {scene==='needles'&&<><rect x="186" y="-8" width="268" height="76" rx="17" fill={`url(#${uid}metal)`} stroke="#765e54" strokeWidth="2"/><rect x="212" width="216" y="56" height="32" rx="7" fill="#ad9477" stroke="#70594f"/></>}
      {seq(5).map(i=><g transform={`translate(${236+i*42} 0)`} key={i}>
        <path d="M-7 115L-6 209L0 240L6 209L7 115" fill={cream} stroke="#b77964" strokeWidth="2"/>
        {scene==='needles'?<path d="M-6 83L-5 200L0 240L5 200L6 83Z" fill="#b0b1ab" stroke="#464746" strokeWidth="1.5"/>:<g className="sc-drift">{seq(4).map(n=><circle key={n} cx={(n%2)*12-6} cy={214+n*9} r="4" fill="#bf6854"/>)}</g>}
      </g>)}
    </g>}
    {scene==='repair'&&<g className="sc-drift">
      <g transform="translate(320 262) scale(2)"><Cell x={0} y={0} a={-10}/></g>
      {seq(6).map(i=><path key={i} d={`M218 ${297+i*5}q43 12 104 -1t103 -4`} fill="none" stroke={i%2?rose:gold} strokeWidth="3"/>)}
    </g>}
  </g>
}

export default function Art({scene,pn=false}:{scene:string;pn?:boolean}) {
  const uid=useId()
  return <svg className="sc-svg" aria-hidden="true" viewBox="0 0 640 410" strokeLinejoin="round">
    <defs>
      <linearGradient id={uid+'metal'}>
        {['#768684','#dfe5e3','#f5f3f0','#b8c4c2','#5a6d6c','#cfd8d6'].map((c,i)=><stop key={c} offset={i/5} stopColor={c}/>)}
      </linearGradient>
      <linearGradient id={uid+'red'}><stop stopColor="#91382d"/><stop offset=".5" stopColor="#b44533"/><stop offset="1" stopColor="#812d28"/></linearGradient>
      <pattern id={uid+'surface'} width="37" height="33" patternUnits="userSpaceOnUse">
        <rect width="37" height="33" fill="#eaaf91"/>
        {[0,1].map(i=><g key={i} transform={`translate(0 ${i*17})`}>
          <rect x="1" width="35" height="15" rx="7" fill={i?'#f5caa8':'#fad8bd'}/>
          <ellipse cx={i?19:14} cy="8" rx="6" ry="4" fill="#da997a"/>
        </g>)}
      </pattern>
      <pattern id={uid+'fibres'} width="126" height="75" patternUnits="userSpaceOnUse">
        <rect width="126" height="75" fill="#f8e3d5"/>
        {seq(5).map(i=><path key={i} d={`M0 ${9+i*14}q21 ${i%2?12:-13} 63 0 t63 0`} fill="none" stroke={i%2?'#edc9b5':'#fff5de'} strokeWidth={3+i%3}/>)}
      </pattern>
      <pattern id={uid+'fat'} width="68" height="58" patternUnits="userSpaceOnUse">
        <rect width="68" height="58" fill="#ecc999"/>
        {seq(4).map(i=><ellipse key={i} cx={i%2*34+17} cy={i>1?44:15} rx="16" ry="14" fill="#ffe5b9"/>)}
      </pattern>
    </defs>
    {['draw','spin','separate'].includes(scene)?<Blood scene={scene} uid={uid}/>:['strand','vesicle','matrix','release','uptake','binding'].includes(scene)?<Molecule scene={scene}/>:<Surface scene={scene} uid={uid} pn={pn}/>}
  </svg>
}
