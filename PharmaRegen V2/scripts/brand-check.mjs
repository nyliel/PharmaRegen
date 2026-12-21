import {chromium} from 'playwright'
import {createServer} from 'vite'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import sharp from 'sharp'
const logos=JSON.parse(fs.readFileSync('src/brand/logos.json','utf8'))
assert.equal(logos.length,100)
const shapes=new Set()
for(const logo of logos){
 const dir='public/identity/'+logo.id+'/'
 shapes.add(fs.readFileSync(dir+'icon.svg','utf8').split('</title>')[1])
 for(const suffix of ['black','reverse','icon','logo']){
  const info=await sharp(dir+suffix+'.png').metadata()
  assert.ok(info.hasAlpha)
  assert.equal(info.width,suffix==='icon'?64:1440)
 }
}
assert.equal(shapes.size,100)
fs.mkdirSync('.qa',{recursive:true})
const server=await createServer({configFile:false,appType:'custom',server:{host:'127.0.0.1',port:4396},optimizeDeps:{entries:[]},esbuild:{jsx:'automatic'}})
server.middlewares.use('/studio',(req,res)=>{
 res.setHeader('Content-Type','text/html')
 res.end('<!doctype html><meta charset="utf-8"><link rel="icon" href="/identity/icon.svg"><style>body{margin:0}*{box-sizing:border-box}</style><main id="app"></main><script type="module" src="/scripts/brand-entry.tsx"></script>')
})
await server.listen()
const browser=await chromium.launch()
try{
 const page=await browser.newPage({viewport:{width:1320,height:850},reducedMotion:'reduce'})
 page.setDefaultTimeout(5000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 const origin=server.resolvedUrls.local[0]
 const open=async path=>{await page.goto(origin+'studio/'+path);await page.waitForSelector('.id-app',{timeout:7000});await page.evaluate(()=>document.fonts.ready)}
 const button=name=>page.getByRole('button',{name,exact:true}).first()
 await open('logos')
 assert.equal(await page.locator('article').count(),100)
 assert.match(await page.locator('article').filter({has:button('In use')}).first().innerText(),/P016/)
 await button('Use').click()
 await page.getByPlaceholder('P001 or Frond').fill('P016')
 await button('Compare').click()
 await button('Favourite').click()
 await button('Use').click()
 await button('Clear filters').click()
 await button('Compare').click()
 await button('Compare (2)').click()
 assert.equal(await page.locator('article').count(),2)
 await page.locator('textarea').first().fill('Test')
 const exportEvent=page.waitForEvent('download')
 await button('Export decisions').click()
 const data=JSON.parse(fs.readFileSync(await (await exportEvent).path(),'utf8'))
 assert.equal(data.feedback.P001.notes,'Test')
 assert.equal(data.feedback.P016.vote,'Favourites')
 await page.getByLabel('Application').selectOption('Signage')
 await page.getByLabel('Ink').selectOption('White')
 await page.screenshot({path:'.qa/brand-logos.png'})
 await open('brand')
 assert.equal(await page.getByLabel('Logo',{exact:true}).inputValue(),'P016')
 const luminance=hex=>hex.match(/[0-9a-f]{2}/gi).reduce((sum,n,i)=>{
  const c=parseInt(n,16)/255
  return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
 },0)
 const contrast=[]
 for(const [key,count] of [['Palette',11],['Background',21],['Typography',10],['Glass finish',4]]){
  const control=page.getByLabel(key,{exact:true})
  assert.equal(await control.locator('option').count(),count)
  for(let i=0;i<count;i++){
   await control.selectOption(String(i))
   if(key==='Palette'){
    const [bg,ink,muted,accent]=await page.evaluate(()=>['bg','ink','muted','accent'].map(k=>document.documentElement.style.getPropertyValue('--'+k)))
    for(const [light,dark] of [[bg,ink],[bg,muted],[bg,accent],['#ffffff',accent]]){
      contrast.push((luminance(light)+.05)/(luminance(dark)+.05))
    }
   }
   if(key==='Background'){
    const [base,grain]=await page.locator('.id-site').evaluate(e=>[getComputedStyle(e).backgroundImage,getComputedStyle(e,'::before').backgroundImage])
    assert.equal(base!=='none',i!==0&&i!==20)
    assert.equal(grain.includes('grain.png'),[0,1,9,12,18].includes(i))
   }
  }
 }
 assert.ok(Math.min(...contrast)>=4.5)
 console.log('Lowest contrast across tested flat swatches',Math.min(...contrast))
 await page.getByLabel('Palette').selectOption('2')
 assert.equal(await page.evaluate(()=>document.documentElement.style.getPropertyValue('--accent')),'#345747')
 await button('Reset brand').click()
 await page.waitForTimeout(350)
 await page.screenshot({path:'.qa/brand-site.png'})
 for(const path of ['brand','logos']){
  await page.setViewportSize({width:360,height:768})
  await open(path)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 assert.deepEqual(errors,[])
 console.log('100 unique marks, 400 transparent PNGs, compare, decisions, export, palette, reset and 360px overflow checks passed')
}finally{await browser.close();await server.close()}
