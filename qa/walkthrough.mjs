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
