import express from 'express'
import { once } from 'node:events'
import { chromium } from 'playwright'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync,writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { AxeBuilder } from '@axe-core/playwright'

process.env.CLINIC_TEST='1'
const {default:api}=await import('./api')
const {closeDatabase}=await import('./db')
const folder='.qa/clinic'
mkdirSync(folder,{recursive:true})
writeFileSync(folder+'/test.tsx',`
import {createRoot} from 'react-dom/client'
import Admin from '../../src/clinic/Admin'
import Booking from '../../src/clinic/Booking'
createRoot(document.getElementById('root')).render(location.pathname==='/admin'?<Admin/>:<Booking/>)
`)
await build({configFile:false,define:{'process.env.NODE_ENV':'"production"'},plugins:[react()],build:{lib:{entry:resolve(folder+'/test.tsx'),formats:['es'],fileName:()=> 'main.js',cssFileName:'main'},outDir:folder+'/dist',emptyOutDir:true}})
const app=express()
app.use('/api',express.json(),api)
app.use(express.static(folder+'/dist'))
app.use((_req,res)=>res.send(`<!doctype html><html lang="en-GB"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Diary test</title><link rel="stylesheet" href="/main.css">
<style>:root{--bg:#fbf9f6;--surface:#fff;--ink:#302720;--muted:#6e6157;--accent:#795337;--line:#dfd4c8;--serif:Georgia,serif;--sans:Arial,sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg)}button,input,select{color:inherit;font:inherit}button{background:none}</style>
<div id="root"></div><script type="module" src="/main.js"></script></html>`))
const host=app.listen(0,'127.0.0.1')
await once(host,'listening')
const addr=host.address()
assert(addr&&typeof addr==='object')
const base='http://127.0.0.1:'+addr.port
const browser=await chromium.launch()
const context=await browser.newContext({viewport:{width:375,height:812},reducedMotion:'reduce'})
const page=await context.newPage()
const errors:string[]=[]
page.on('pageerror',err=>errors.push(String(err)))
page.setDefaultTimeout(10000)
const click=async(name:string)=>page.getByRole('button',{name,exact:true}).first().click()
const fill=async(label:string,value:string)=>page.getByLabel(label,{exact:true}).fill(value)
const visible=async(name:string)=>page.getByText(name,{exact:true}).first().waitFor()
async function check(name:string){
  assert(await page.evaluate(()=>document.body.scrollWidth<=window.innerWidth),name+' overflow')
  const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  console.log(name,a.violations.map(v=>v.id+' '+v.nodes[0].html.slice(0,80)))
  assert.equal(a.violations.length,0)
  await page.screenshot({path:folder+'/'+name+'.png',fullPage:true})
}
try{
  await page.goto(base+'/booking')
  await page.evaluate(()=>sessionStorage.setItem('pr-choice',JSON.stringify({t:'prp',n:'3'})))
  await page.reload()
  await visible('Book your appointment.')
  await check('mobile-booking')
  await page.locator('#booking-treatment-trigger').click()
  await page.locator('#booking-treatment-menu').getByText('HydraFacial Standard').click()
  await page.locator('#booking-treatment-trigger').click()
  await page.locator('#booking-treatment-menu').getByText('Platelet-rich plasma (PRP)').click()
  await page.getByRole('button',{name:/3 sessions/}).click()
  await page.locator('.booking-day:enabled').nth(2).click()
  await page.locator('.booking-slot').last().click()
  await check('mobile-slots')
  await page.getByRole('button',{name:'Continue'}).click()
  await visible('Complete your appointment request')
  await click('Change')
  await visible('Choose a date')
  await page.getByRole('button',{name:'Continue'}).click()
  await fill('Full name','Sam Example')
  await fill('Email address','sam@example.com')
  await page.locator('.booking-consent input[type=checkbox]').check()
  await page.route('**/api/reserve',async r=>{await r.fetch();await r.abort()},{times:1})
  await page.getByRole('button',{name:'Confirm appointment request'}).click()
  await visible('Retry confirmation')
  await page.reload()
  await click('Check reservation')
  await visible('Appointment request received')
  await check('mobile-confirmation')
  await click('Reschedule')
  await page.locator('.booking-day:enabled').nth(3).click()
  await page.locator('.booking-slot').nth(4).click()
  await click('Confirm new time')
  await visible('rescheduled')
  page.once('dialog',d=>d.accept())
  await click('Cancel visit')
  await visible('cancelled')
  await click('Close private view')
  await visible('Find your visit')
  await page.goto(base+'/admin')
  await fill('Username','owner')
  await fill('Password','test-password-example')
  await click('Sign in')
  await visible('Today’s diary')
  await check('mobile-admin')
  await click('Availability')
  await visible('Weekly hours')
  await check('mobile-hours')
  await fill('Minimum notice (hours)','25')
  await page.locator('.clinic-main .clinic-check input').last().check()
  await click('Save changes')
  await visible('Saved to the private preview. Existing reservations are unchanged.')
  assert.equal((await (await context.request.get(base+'/api/catalog')).json()).notice,25)
  await page.setViewportSize({width:1320,height:950})
  await click('Overview')
  await check('desktop-admin')
  await click('Calendar')
  await click('month')
  await check('desktop-calendar')
  await click('Bookings')
  await page.getByText('Sam Example',{exact:true}).click()
  await visible('Arrange session 1')
  await click('Sign out')
  await visible('Sign in')
  assert.deepEqual(errors,[])
  console.log('✓ browser journeys passed')
}catch(e){
  console.log(errors,await page.locator('body').innerText())
  throw e
}finally{await browser.close();host.close();await closeDatabase()}
