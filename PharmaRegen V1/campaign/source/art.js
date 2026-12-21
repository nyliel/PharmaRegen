// Positions are in pixels on a 1080-wide artboard. The master renders the portrait at 2×.
const params = new URLSearchParams(location.search)
const id = Number(params.get('id') || 1)
const format = params.get('format') || 'portrait'
const square = format==='square', story = format==='story'
const at = (portrait,compact,tall) => story?tall:square?compact:portrait
const main = document.querySelector('main')
main.className = ['','one','two','three','four','five'][id]+' '+format
const plate = document.querySelector('#plate')
plate.src = '../assets/0'+id+'.png'
function photo(x,y,w){
  Object.assign(plate.style,{left:x+'px',top:y+'px',width:w+'px'})
}
const px = n=>n+'px'
const right = story?945:1008
const baseline = at(1242,966,1390)
function place(el,x,y,align='left'){
  Object.assign(el.style,{left:px(x),top:px(y),textAlign:align,transform:'translateX('+({left:0,right:-100,center:-50}[align])+'%)'})
}
function add(cls,html,x,y,size,align='left',parent='.type'){
  const el = document.createElement(cls==='title'?'h1':'div')
  el.className = cls
  el.innerHTML = html
  if(size) el.style.fontSize=px(size)
  document.querySelector(parent).append(el)
  place(el,x,y,align)
  return el
}
function note(text,x,y,dir,length,dark=false){
  const tag=add('tag'+(dark?' dark':''),text,x,y,0,'left','.notes')
  const [dx,dy]={r:[1,0],l:[-1,0],b:[0,1],t:[0,-1]}[dir]
  const rule=add('line','',x+tag.offsetWidth*(dx+1)/2,y+tag.offsetHeight*(dy+1)/2,0,'left','.notes')
  rule.style.cssText+=';width:'+px(length)+';transform:rotate('+Math.atan2(dy,dx)+'rad);--rule:'+(dark?'#ffffffa3':'#1c454080')+';--dot:'+(dark?'white':'#1c4540')
}
const arrow='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 18h27m-11-11 11 11-11 11"/></svg>'
function footer(text){
  place(document.querySelector('.branding'),62,baseline-8)
  add('cta',text+arrow,right,baseline,story?31:33,'right')
}
async function compose(){
  await document.fonts.load('430 28px Flex')
  if(id===1){
    photo(...at([57,0,1080],[115,-82,1010],[36,192,1160]))
    const top=at(80,64,270)
    add('title','The science<br>of <i>renewal.</i>',65,top,at(148,133,145))
    add('body','Regenerative aesthetics.<br>Personalised around you.',74,top+at(300,267,302),at(37,35,37))
    note('Personalised care',at(183,132,125),at(552,463,771),'r',211)
    note('Science-led approach',at(81,81,78),at(754,613,976),'r',at(221,240,239))
    note('Clinical assessment',at(707,703,640),at(1070,847,1247),'t',at(160,162,116),true)
    footer('Discover PharmaRegen.')
  }
  if(id===2){
    photo(...at([0,-60,1140],[-40,-153,1130],[-128,-58,1400]))
    const top=at(85,65,281)
    add('title','A new perspective<br>on <i>hair restoration.</i>',65,top,at(117,111,110))
    add('body','Explore regenerative treatment<br>options for hair and scalp health.',72,top+at(254,234,243),37)
    note('Hair health',at(137,119,104),at(585,462,769),'r',175,true)
    note('Scalp assessment',at(715,708,648),at(736,622,946),'l',181,true)
    note('Personalised treatment planning',at(358,336,304),at(1033,819,1201),'l',164,true)
    footer('Explore hair restoration.')
  }
  if(id===3){
    photo(...at([0,-9,1080],[0,-128,1080],[0,148,1080]))
    const mid=story?506:540
    add('category','PLATELET-RICH PLASMA',mid,at(69,47,254),0,'center')
    add('title','Science that<br>starts with <i>you.</i>',mid,at(125,90,311),at(118,100,115),'center')
    note('Platelet-rich plasma',72,at(412,306,588),'b',at(133,139,134))
    note('Autologous preparation',at(665,660,589),at(810,642,975),'t',133)
    note('Clinician-led treatment',at(91,73,70),at(925,710,1074),'t',108,true)
    add('caption','Conceptual illustration',right,at(937,721,1088),0,'right')
    add('body','Discover a treatment approach using platelet-rich<br>plasma prepared from your own blood.',mid,at(1034,806,1212),at(38,36,36),'center')
    footer('Discover the science behind PRP.')
  }
  if(id===4){
    photo(...at([-18,-136,1110],[0,-210,1080],[-90,0,1190]))
    const top=at(706,531,919)
    add('category','POLYNUCLEOTIDES',right,top-60,0,'right')
    add('title','Renewal,<br><i>reconsidered.</i>',right,top,at(144,122,138),'right')
    add('body','Explore polynucleotide treatments through<br>a personalised clinical consultation.',right,top+at(294,248,275),at(37,35,37),'right')
    note('Regenerative aesthetics',73,at(246,191,435),'b',at(131,83,115),true)
    note('Polynucleotides',at(681,667,635),at(255,178,494),'b',at(143,120,112))
    note('Individual suitability',at(107,82,84),at(544,401,730),'r',123,true)
    add('caption','Conceptual illustration',72,baseline+4,0)
    place(document.querySelector('.branding'),62,at(64,47,260))
    add('cta','Explore polynucleotide treatments.'+arrow,right,baseline,story?31:33,'right')
  }
  if(id===5){
    photo(...at([214,0,1010],[226,-45,949],[158,-14,1272]))
    const top=at(112,76,288)
    add('title','Your journey.<br><i>Your treatment.</i>',64,top,at(112,104,110))
    add('body','Understand your options<br>through a personalised<br>clinical assessment.',72,top+at(244,230,244),36)
    add('panel','<p>Clinical consultation</p><p>Treatment suitability</p><p>Personalised recommendations</p>',72,at(732,524,927))
    place(document.querySelector('.branding'),62,baseline-8)
    add('cta','Book your consultation.'+arrow,right,baseline-19,story?31:34,'right')
  }
}
window.ready=compose()
