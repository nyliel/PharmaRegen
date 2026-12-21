import assert from 'node:assert/strict'
import express from 'express'
import { once } from 'node:events'
import { TOTP } from 'otpauth'
import { available, day, initial, today } from './rules'
process.env.CLINIC_TEST='1'
const {default:api,catalog}=await import('./api')
const {closeDatabase,secret,transaction}=await import('./db')
const app=express()
app.use(express.json(),api)
const host=app.listen(0,'127.0.0.1')
await once(host,'listening')
const address=host.address()
assert(address&&typeof address==='object')
const origin='http://127.0.0.1:'+address.port
let cookie=''
async function post(path:string,data:object={},status=200,headers:Record<string,string>={}){
  const r=await fetch(origin+'/'+path,{method:'POST',headers:{origin,cookie,'content-type':'application/json','x-clinic':'1',...headers},body:JSON.stringify(data)})
  const body=await r.json()
  assert.equal(r.status,status,path+' returned '+r.status+' '+(body.error||''))
  if(r.headers.has('set-cookie'))cookie=r.headers.get('set-cookie')!.split(';')[0]
  return body
}
const username='owner',password='test-password-example'
try{
  const c=await catalog()
  assert.deepEqual(c.services.map(s=>s.prices),[{1:175,3:500,6:950},{1:150},{1:375},{1:300},{1:180,3:525,6:1000},{1:119},{1:179}])
  assert(c.services.every(s=>Array.isArray((s as any).practitioners)&&(s as any).practitioners.length>=1))
  const monthSlots=await post('slots',{treatment:'prp',date:today().toISODate(),count:31,consult:false})
  assert.equal(monthSlots.length,31)
  const dst=structuredClone(initial.schedule)
  dst.providers[0].week[6]={open:'00:00',close:'05:00'}
  for(const d of ['2026-03-29','2026-10-25']){
    const slots=available(dst,c.services[5],d,[],false,+day(d).minus({days:3}))
    assert(slots.length>1&&slots.every(s=>s.b-s.a===45*60000&&new Date(s.time).toLocaleTimeString('en-GB',{timeZone:'Europe/London'}).slice(0,2)!=='01'))
  }
  console.log('✓ fresh migration, catalogue pricing, both London clock changes')
  await post('dashboard',{},401)
  await post('login',{username,password:'wrong'},401)
  await post('login',{username,password},403,{origin:'https://example.com'})
  await post('login',{username,password})
  const staff=cookie
  const board=()=>post('dashboard')
  const a=await board()
  const date=today().plus({days:4}).toISODate()!
  const slots=async()=>(await post('slots',{treatment:'prp',date,consult:false}))[0].slots
  const hours={open:'08:45',close:'17:00'}
  a.config.schedule.providers[0].dates[date]=hours
  await post('config',{...a,reviewed:true})
  const b=await board()
  assert.equal(c.services.find(s=>s.id==='exosomes')?.enabled,false)
  b.config.settings.brand=JSON.stringify({logo:'P003',palette:4,layout:{Home:5,feedback:'private'},feedback:'private'})
  const s=await slots()
  assert(s.length>5)
  b.config.schedule.providers[0].dates[date]=null
  b.config.services[0].prices[3]=540
  await post('config',{...b,reviewed:true})
  assert.equal((await slots()).length,0)
  assert.equal((await catalog()).services[0].prices[3],540)
  const brand=(await catalog()).settings.brand
  assert(!brand.includes('private')&&JSON.parse(brand).layout.Home===5)
  await post('config',{...b,reviewed:true},409)
  const contact={name:'Max Example',email:'max@example.com'}
  const code=secret()
  const data={treatment:'prp',date,...s[0],quantity:3,amount:500,contact,consult:false,deadline:24,accepted:true,website:'',code}
  await post('reserve',{...data,amount:540},409)
  const d=await board()
  d.config.schedule.providers[0].dates[date]=hours
  d.config.services[0].prices[3]=500
  await post('config',{...d,reviewed:true})
  console.log('✓ login, CSRF, staff isolation, stale edits, date overrides and prices')
  cookie=''
  await post('reserve',{...data,amount:1},409)
  await post('reserve',{...data,website:'bot'},400)
  await post('manual',data,401)
  await post('reserve',{...data,contact:{...contact,email:'invalid'}},400)
  const contender={...data,code:secret(),contact:{...contact,email:'other@example.com'}}
  const results=await Promise.allSettled([post('reserve',data),post('reserve',contender)])
  assert.equal(results.filter(t=>t.status==='fulfilled').length,1)
  assert(results.some(t=>t.status==='rejected'&&/returned 409/.test(String(t.reason))))
  if(results[1].status==='fulfilled'){
    const {id,visits}=results[1].value
    await post('change',{order:id,id:visits[0].id,previous:visits[0].starts,action:'cancelled',code:contender.code})
    await post('reserve',data)
  }
  const order=(await boardWithCookie()).orders.find((o:any)=>o.contact.email===data.contact.email)
  async function boardWithCookie(){cookie=staff;const v=await board();cookie='';return v}
  assert.equal(order.amount,500)
  assert.equal(order.contact.email,contact.email)
  assert.deepEqual(await post('reserve',data),order)
  assert.equal((await slots()).some((t:typeof data)=>t.time===s[1].time),false)
  await post('reserve',{...data,...s[1],code:secret()},409)
  assert.equal((await transaction(q=>q('SELECT * FROM orders'))).length,0)
  await post('manage',{code:secret()},404)
  const edit={code,id:order.visits[0].id,previous:order.visits[0].starts,order:order.id}
  await post('change',{...edit,action:'completed'},403)
  await post('change',{...edit,action:'cancelled',code:secret()},404)
  const moved=await post('change',{...edit,action:'rescheduled',when:{date,...s[8]}})
  assert.equal(moved.visits[0].starts,s[8].time)
  await post('change',{...edit,action:'cancelled'},409)
  await post('change',{...edit,previous:s[8].time,action:'cancelled'})
  assert.equal((await slots()).length,s.length)
  const newOrder=await post('change',{order:order.id,code,action:'next',when:{date,...s[0]}})
  assert.equal(newOrder.visits.length,2)
  await post('change',{order:order.id,code,action:'next',when:{date,...s[8]}},400)
  console.log('✓ concurrent claims, replay, overlap, price and input checks, RLS, cancellation, reschedule and rebooking')
  cookie=staff
  const manual=await post('manual',{...data,...s[8],code:secret()})
  const report=await board()
  assert(report.logs.some((l:any)=>l.actor==='owner'&&l.event==='Reserved'&&l.item===manual.id))
  await transaction(async q=>{
    await q("SET LOCAL clinic.staff='yes'")
    await q("UPDATE orders SET created=created-interval '180 days' WHERE id=$1",[order.id])
    await q("UPDATE appointments SET starts=starts-interval '180 days',occupied=tstzrange(lower(occupied)-interval '180 days',upper(occupied)-interval '180 days') WHERE orderid=$1",[order.id])
  })
  await post('manage',{code},404)
  await post('change',{...edit,action:'cancelled'},404)
  await post('reserve',data,404)
  await post('slots',{treatment:'prp',date,consult:false,code},404)
  console.log('✓ brand filtering, staff reservation audit, bot trap, expired private link, stale replay')
  const setup=(await board())
  const cfg=setup.config.schedule
  const consultDate=today().plus({days:10}).toISODate()!
  cfg.providers[0].dates[consultDate]=hours
  cfg.providers[0].capacity=2
  cfg.providers[0].blocks=[{from:consultDate,to:consultDate,open:'12:00',close:'13:00'}]
  cfg.providers.push({...cfg.providers[0],id:'second',name:'Demo practitioner B',capacity:1})
  cfg.cancel=720
  setup.config.services[0].consult=true
  await post('config',{...setup,reviewed:true})
  cookie=''
  const choices=(await post('slots',{date:consultDate,treatment:'prp',consult:true}))[0].slots
  assert(choices.length>2&&choices[0].provider!==choices[1].provider&&choices[0].time===choices[1].time)
  assert(choices.every((s:any)=>!(new Date(s.time).toLocaleTimeString('en-GB',{timeZone:'Europe/London'}).slice(0,2)==='12')))
  const first={...data,...choices[0],date:consultDate,deadline:720,consult:true,code:secret()}
  const consultation=await post('reserve',first)
  assert.equal(consultation.visits[0].visit,0)
  await post('change',{code:first.code,order:consultation.id,id:consultation.visits[0].id,previous:first.time,action:'cancelled'},403)
  // The same customer cannot take two chairs or book with both practitioners at once.
  await post('reserve',{...first,...choices[1],code:secret()},409)
  await post('reserve',{...first,code:secret(),contact:{...contact,email:'second@example.com'}})
  await post('reserve',{...first,code:secret(),contact:{...contact,email:'third@example.com'}},409)
  cookie=staff
  console.log('✓ consultation, staff capacity, blocks, parallel chairs, same customer overlap and cancellation deadline')
  await post('staff',{username:'desk',role:'reception',credential:password,active:true})
  cookie=''
  await post('login',{username:'desk',password})
  await post('config',{},403)
  await post('export',{},403)
  cookie=staff
  const otp=new TOTP()
  await post('security',{current:password,key:otp.secret.base32,otp:otp.generate()})
  await post('logout')
  await post('login',{username,password},401)
  await post('login',{username,password,otp:otp.generate({timestamp:Date.now()+30000})})
  await transaction(q=>q("UPDATE sessions SET touched=now()-interval '31 minutes'"))
  await post('dashboard',{},401)
  console.log('✓ reception access limits, MFA, logout and idle expiry')
}finally{
  host.close()
  await closeDatabase()
}
