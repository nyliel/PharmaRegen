import {chromium} from 'playwright'
import {mkdirSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch()
const p=await browser.newPage({baseURL:'http://127.0.0.1:4371',viewport:{width:1366,height:925}})
p.setDefaultTimeout(9000)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
mkdirSync('.qa',{recursive:true})
await p.addInitScript(()=>{
 window.cls=0
 new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.cls+=e.value}).observe({type:'layout-shift',buffered:true})
 new PerformanceObserver(list=>{window.lcp=list.getEntries().at(-1).startTime}).observe({type:'largest-contentful-paint',buffered:true})
})
try{
 await p.goto('/')
 await p.locator('.signature').waitFor()
 await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-assembly'))
 console.log('Local homepage sample',await p.evaluate(()=>({lcpMs:Math.round(window.lcp),cls:window.cls,bytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0)})))
 await p.screenshot({path:'.qa/home.png'})
 await p.emulateMedia({reducedMotion:'reduce'})
 for(const [width,height] of [[320,568],[568,320],[844,390],[1440,900]]){
  await p.setViewportSize({width,height})
  const [word,leaf,bar,arrow]=await Promise.all(['.signature h1','.horizon>.turning-leaf','.pr-bar','.descend'].map(selector=>p.locator(selector).boundingBox()))
  assert(Math.abs(word.y+word.height/2-height*.375)<1)
  assert(leaf.y+leaf.height*.06>bar.y+bar.height)
  assert(leaf.y+leaf.height*.94<arrow.y)
  assert(arrow.y+arrow.height<=height)
  await p.locator('.pr-leaf').focus()
  const mobile=await p.locator('.pr-toggle').isVisible()
  if(mobile){
   await p.keyboard.press('Tab')
   await p.keyboard.press('Enter')
   await p.locator('.pr-links').waitFor()
  }
  for(const label of ['Treatments','Our science','Pricing','About']){
   await p.keyboard.press('Tab')
   const link=p.locator(':focus')
   assert.equal(await link.innerText(),label)
   const r=await link.boundingBox()
   assert(r.height>=44&&r.y>=0&&r.y+r.height<=height)
  }
  if(mobile){
   await p.keyboard.press('Escape')
   assert.equal(await p.locator(':focus').getAttribute('aria-label'),'Open menu')
  }
  await p.keyboard.press('Tab')
  assert.equal(await p.locator(':focus').getAttribute('href'),'/booking')
 }
 console.log('Hero composition and keyboard navigation passed at four viewport sizes')
 await p.emulateMedia({reducedMotion:'no-preference'})
 await p.setViewportSize({width:1366,height:925})
 await p.goto('/studio/science')
 await p.locator('.sc-frame').first().waitFor()
 await p.locator('.sc-settings select').first().selectOption('skinpen')
 await p.screenshot({path:'.qa/science.png'})
 await p.goto('/studio/website')
 await p.locator('iframe').first().contentFrame().locator('.horizon').waitFor()
 await p.waitForTimeout(700)
 await p.screenshot({path:'.qa/website.png'})
 await p.goto('/admin')
 const [user,password]=readFileSync('.clinic/access.txt','utf8').split(/\r?\n/)
 await p.getByLabel('Username').fill(user)
 await p.getByLabel('Password',{exact:true}).fill(password)
 await p.getByRole('button',{name:'Sign in'}).click()
 await p.getByText('Today’s diary').waitFor()
 await p.screenshot({path:'.qa/admin.png'})
 for(const name of ['Calendar','Bookings','New visit','Availability','Treatments','Website','Security','Activity']){
  await p.getByRole('button',{name,exact:true}).first().click()
  await p.getByRole('heading',{name,exact:true}).first().waitFor()
 }
 await p.getByRole('button',{name:'Sign out'}).click()
 await p.getByRole('button',{name:'Sign in'}).waitFor()
 assert.deepEqual(errors,[])
 console.log('Private seeded owner login, all nine modules and logout passed')
}finally{await browser.close()}
