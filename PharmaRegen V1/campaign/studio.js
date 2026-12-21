const $=id=>document.getElementById(id)
const names=['Manifesto','Hair restoration','PRP','Polynucleotides','Consultation']
const descriptions=[
  'The science of renewal. Regenerative aesthetics. Personalised around you. An adult in profile with eyes closed. Discover PharmaRegen.',
  'A new perspective on hair restoration. A close view of a natural hairline. Explore regenerative treatment options for hair and scalp health. Explore hair restoration.',
  'Science that starts with you. Conceptual platelet illustration. Discover a treatment approach using platelet-rich plasma prepared from your own blood. Discover the science behind PRP.',
  'Renewal, reconsidered. Conceptual molecular strand by a hairline. Explore polynucleotide treatments through a personalised clinical consultation. Explore polynucleotide treatments.',
  'Your journey. Your treatment. An adult listening. Understand your options through a personalised clinical assessment. Clinical consultation, treatment suitability and personalised recommendations. Book your consultation.'
]
const sizes={portrait:'1080 × 1350',square:'1080 × 1080',story:'1080 × 1920',master:'2160 × 2700'}
let format='portrait', current=0
const dialog=document.querySelector('dialog')
const file=i=>'exports/'+format+'/0'+(i+1)+'-'+format
function links(i){
  return ['png','webp'].map(ext=>'<a download href="'+file(i)+'.'+ext+'" aria-label="Download '+names[i]+' '+ext+'">'+(ext==='png'?'PNG':'WebP')+'</a>').join('')
}
function render(){
  for(const button of $('formats').children)button.setAttribute('aria-pressed',button.value===format)
  $('grid').innerHTML=names.map((name,i)=>'<figure><button class="view" aria-label="Inspect '+name+'"><img src="'+file(i)+'.webp" alt="'+descriptions[i]+'"></button><figcaption><span>0'+(i+1)+' &nbsp; '+name+'</span><div>'+links(i)+'</div></figcaption></figure>').join('')
  document.querySelectorAll('.view').forEach((b,i)=>b.onclick=()=>inspect(i))
}
for(const value of Object.keys(sizes)){
  const b=document.createElement('button')
  b.value=value
  b.textContent=value[0].toUpperCase()+value.slice(1)
  b.title=sizes[value]
  b.onclick=()=>{format=value;render()}
  $('formats').append(b)
}
$('size').onchange=()=>{
  const w=Number($('size').value)
  $('grid').style.gridTemplateColumns=w?'repeat(5,'+w+'px)':''
}
function inspect(i){
  current=(i+names.length)%names.length
  $('individual').value=format
  $('title').textContent=names[current]
  $('links').innerHTML=links(current)
  $('count').textContent=(current+1)+' / 5   ·   '+sizes[format]
  $('proof').src=file(current)+'.png'
  $('proof').alt=descriptions[current]
  if(!dialog.open)dialog.showModal()
  setZoom(false)
}
function setZoom(actual){
  dialog.classList.toggle('actual',actual)
  $('zoom').textContent=actual?'Fit image':'Actual pixels'
  $('proof').parentElement.scrollTo(0,0)
}
$('individual').innerHTML=Array.from($('formats').children,b=>'<option value="'+b.value+'">'+b.textContent+'</option>').join('')
$('individual').onchange=()=>{
  format=$('individual').value
  render()
  inspect(current)
}
dialog.onclose=()=>document.querySelectorAll('.view')[current].focus({preventScroll:true})
$('zoom').onclick=$('proof').onclick=()=>setZoom(!dialog.classList.contains('actual'))
$('close').onclick=()=>dialog.close()
$('next').onclick=()=>inspect(current+1)
$('prev').onclick=()=>inspect(current-1)
dialog.onkeydown=e=>{
  if(dialog.classList.contains('actual') || e.target.tagName==='SELECT')return
  if(e.key==='ArrowRight')inspect(current+1)
  if(e.key==='ArrowLeft')inspect(current-1)
}
render()
