import { layout } from '../src/catalog'
import { Router, type Request, type Response } from 'express'
import { randomUUID } from 'node:crypto'
import { TOTP } from 'otpauth'
import { z } from 'zod'
import { available, dateSchema, day, scheduleSchema, serviceSchema, today, websiteSchema, type Config, type Slot, type Busy } from './rules'
import { transaction, seal, open, hash, matches, passwordHash, secret, type SQL } from './db'

const api=Router()
export default api
class Problem extends Error {
  constructor(public status:number,message:string){super(message)}
}
function ensure(test:unknown,message='Check the information provided.',status=400):asserts test {
  if(!test)throw new Problem(status,message)
}
const stale='The diary has changed. Please choose another time.'
const denied='Please sign in to continue.'
const invalid='Check your login details and try again.'
const missing='We couldn’t open this reservation. Please check your private code.'
const limits=new Map<string,{until:number,count:number}>()
function limit(key:string,max:number){
  const now=Date.now()
  for(const [k,v] of limits)if(v.until<=now)limits.delete(k)
  const record=limits.get(key)??{until:now+60000,count:0}
  limits.set(key,record)
  ensure(++record.count<=max,'Too many requests. Please wait a minute and try again.',429)
}
const cookieName='clinicStaff'
const cookieToken=(req:Request)=>hash(/(?:^|;\s*)clinicStaff=([\da-f]{64})(?:;|$)/.exec(req.get('cookie')??'')?.[1]??'')
type Context={q:SQL,req:Request,res:Response,actor:string,owner:boolean,audit:(event:string,item?:string)=>Promise<unknown>}
function route(path:string,fn:(ctx:Context)=>Promise<unknown>,role:'guest'|'staff'|'owner'='guest'){
  const get=path==='/catalog'
  api[get?'get':'post'](path,async(req:Request,res:Response)=>{
    res.set('Cache-Control','private, no-store')
    try{
      const host=req.get('host')??''
      // The whole application remains a local demonstration until clinical and privacy sign-off.
      ensure(/^(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/.test(host),'Local preview only.',403)
      const ip=req.ip??'local'
      if(!get){
        ensure(req.is('application/json')&&req.get('origin')===req.protocol+'://'+host&&req.get('x-clinic')==='1','Please reopen the site and try again.',403)
        ensure(req.body&&typeof req.body==='object'&&!Array.isArray(req.body))
        limit(ip,240)
        if(path==='/login'||path==='/security')limit(ip+'auth',10)
        if(path==='/reserve')limit(ip+'reserve',16)
      }
      const body=await transaction(async q=>{
        let actor='visitor',owner=false
        if(role!=='guest'){
          const [user]=await q(`UPDATE sessions s SET touched=now() FROM users u
            WHERE s.digest=$1 AND s.username=u.username AND u.active AND s.expires>now()
            AND s.touched>now()-interval '30 minutes' RETURNING u.username,u.role`,[cookieToken(req)])
          ensure(user,denied,401)
          owner=user.role==='owner'
          ensure(role!=='owner'||owner,'Owner permission required.',403)
          actor=user.username
          await q("SET LOCAL clinic.staff='yes'")
        }
        const audit=(event:string,item='')=>q('INSERT INTO log(actor,event,item) VALUES ($1,$2,$3)',[actor,event,item])
        return fn({q,req,res,actor,owner,audit})
      })
      res.json(body??{ok:true})
    }catch(e:any){
      if(e instanceof Problem)res.status(e.status).json({error:e.message})
      else if(e instanceof z.ZodError)res.status(400).json({error:'Please check '+(e.issues[0]?.path.join(' · ')||'the form')+' and try again.'})
      else if(['23P01','23505','40001','40P01'].includes(e?.code))res.status(409).json({error:stale})
      else{
        console.error(JSON.stringify({event:'clinic.error',route:path,at:new Date(),code:/^[A-Z0-9]{5}$/.test(e?.code)?e.code:'server'}))
        res.status(500).json({error:'The service is temporarily unavailable. Please try again.'})
      }
    }
  })
}
const login=z.string().trim().toLowerCase().regex(/^[a-z][a-z0-9._-]{2,40}$/)
const password=z.string().min(14).max(200)
const totp=(key:string,otp:string)=>new TOTP({secret:key}).validate({token:otp,window:1})
route('/login',async({q,req,res})=>{
  const {username,password,otp}=z.object({username:login,password:z.string().max(200),otp:z.string().max(6).default('')}).parse(req.body)
  const [user]=await q('SELECT * FROM users WHERE username=$1 FOR UPDATE',[username])
  const ok=matches(password,user?.password??'0'.repeat(64)+'.'+'0'.repeat(128))
  ensure(ok&&user?.active,invalid,401)
  if(user.mfa){
    const delta=totp(open(user.mfa),otp),step=Math.floor(Date.now()/30000)+(delta??0)
    ensure(delta!==null&&step>Number(user.last_step),invalid,401)
    await q('UPDATE users SET last_step=$1 WHERE username=$2',[step,username])
  }
  const token=secret()
  await q("DELETE FROM sessions WHERE expires<=now() OR touched<=now()-interval '30 minutes' OR digest=$1",[cookieToken(req)])
  await q("INSERT INTO sessions VALUES ($1,$2,now()+interval '8 hours')",[hash(token),username])
  await q("INSERT INTO log(actor,event,item) VALUES ($1,'Signed in','')",[username])
  res.cookie(cookieName,token,{httpOnly:true,sameSite:'strict',secure:req.secure,path:'/api',maxAge:28800000})
})
route('/logout',async({q,req,res})=>{
  await q('DELETE FROM sessions WHERE digest=$1',[cookieToken(req)])
  res.clearCookie(cookieName,{path:'/api'})
})
route('/security',async({q,req,actor,audit})=>{
  const {current,next,key,otp}=z.object({current:z.string().max(200),next:password.optional(),key:z.string().regex(/^[A-Z2-7]{32}$/).optional(),otp:z.string().regex(/^\d{6}$/).optional()}).parse(req.body)
  const [u]=await q('SELECT * FROM users WHERE username=$1 FOR UPDATE',[actor])
  ensure(matches(current,u.password),invalid,400)
  if(key){
    ensure(!u.mfa&&otp&&totp(key,otp)!==null,'Check your authenticator code.')
    await q('UPDATE users SET mfa=$1,last_step=$2 WHERE username=$3',[seal(key),Math.floor(Date.now()/30000),actor])
  }else if(next){
    await q('UPDATE users SET password=$1 WHERE username=$2',[passwordHash(next),actor])
  }
  await q('DELETE FROM sessions WHERE username=$1 AND digest<>$2',[actor,cookieToken(req)])
  await audit(key?'Enabled MFA':next?'Changed password':'Revoked other sessions')
},'staff')
route('/staff',async({q,req,audit,actor})=>{
  await q('SELECT pg_advisory_xact_lock(87179525)')
  const {username,active,credential,role}=z.object({username:login,active:z.boolean(),credential:password.optional(),role:z.enum(['owner','reception'])}).parse(req.body)
  ensure(username!==actor,'Use your own account settings instead.')
  if(!active||role!=='owner'){
    ensure((await q("SELECT 1 FROM users WHERE active AND role='owner' AND username<>$1",[username])).length,'There must be at least one active owner.')
  }
  if(credential){
    const exists=await q('SELECT 1 FROM users WHERE username=$1',[username])
    ensure(!exists.length,'That username is already taken.')
    await q('INSERT INTO users(username,password,role) VALUES($1,$2,$3)',[username,passwordHash(credential),role])
  }else{
    await q('UPDATE users SET active=$1,role=$2 WHERE username=$3',[active,role,username])
    await q('DELETE FROM sessions WHERE username=$1',[username])
  }
  await audit(credential?'Created '+role:active?'Enabled '+role:'Disabled staff',username)
},'owner')

async function load(q:SQL,lock=false):Promise<Config>{
  // All diary changes, including availability edits, take the same transaction lock.
  if(lock)await q('SELECT pg_advisory_xact_lock(87179524)')
  const [row]=await q("SELECT data FROM config WHERE key='site'")
  return row.data
}
const brandSchema=z.object({
  logo:z.string().regex(/^P(?:00[1-9]|0[1-9]\d|100)$/).optional(),
  type:z.int().min(0).max(9).optional(),palette:z.int().min(0).max(10).optional(),
  texture:z.int().min(0).max(20).optional(),glass:z.int().min(0).max(3).optional(),
  layout:z.unknown().transform(layout).optional()
})
function cleanBrand(raw:string){
  if(!raw)return ''
  try{return JSON.stringify(brandSchema.parse(JSON.parse(raw)))}catch{return ''}
}
function publicConfig(c:Config){
  const {notice,window,cancel,consultMinutes}=c.schedule
  return {
    services:c.services.filter(s=>s.visible).map(s=>({
      ...s,
      practitioners:c.schedule.providers
        .filter(p=>p.enabled&&(!p.services.length||p.services.includes(s.id)))
        .map(p=>({id:p.id,name:p.name}))
    })),
    settings:{...c.settings,brand:cleanBrand(c.settings.brand)},
    notice,window,cancel,consultMinutes,today:today().toISODate()
  }
}
export async function catalog(){return transaction(async q=>publicConfig(await load(q)))}
route('/catalog',async({q})=>publicConfig(await load(q)))
const configSchema=z.object({settings:websiteSchema,schedule:scheduleSchema,services:z.array(serviceSchema).min(1).max(50)})
route('/config',async({q,req,audit})=>{
  const c=await load(q,true)
  ensure(req.body.version===hash(JSON.stringify(c)),'Another change was saved first. Refresh this page before editing.',409)
  const config=configSchema.parse(req.body.config)
  const safe=cleanBrand(config.settings.brand)
  ensure(!config.settings.brand||safe,'Please use the Copy for admin button in the Brand Studio.')
  config.settings.brand=safe
  ensure(config.services.length===c.services.length&&c.services.every(s=>config.services.some(t=>t.id===s.id)))
  ensure(c.schedule.providers.every(p=>config.schedule.providers.some(t=>t.id===p.id)))
  ensure(req.body.reviewed===true,'Confirm the draft review to save.')
  await q("UPDATE config SET data=$1 WHERE key='site'",[JSON.stringify(config)])
  await audit('Saved demo configuration',Object.keys(config).filter(k=>JSON.stringify((c as any)[k])!==JSON.stringify((config as any)[k])).join(', '))
},'owner')

const contactSchema=z.object({name:z.string().trim().min(2).max(80).regex(/^[^<>\x00-\x1f]+$/),email:z.email().max(254).toLowerCase()})
const accessSchema=z.string().regex(/^[a-f0-9]{64}$/)
const selection=z.object({date:dateSchema,time:z.iso.datetime(),provider:z.string().max(40)})
const orderSchema=selection.extend({
  treatment:z.string().max(40),quantity:z.union([z.literal(1),z.literal(3),z.literal(6)]),amount:z.number().int(),
  contact:contactSchema,consult:z.boolean(),deadline:z.number().int(),minutes:z.number().int(),accepted:z.literal(true),website:z.literal(''),code:accessSchema
})
async function access(q:SQL,code:unknown){
  const digest=hash(accessSchema.parse(code))
  await q("SELECT set_config('clinic.access',$1,true)",[digest])
  const [expired]=await q(`SELECT 1 FROM orders o WHERE o.access=$1 AND
    GREATEST(o.created,(SELECT max(starts) FROM appointments WHERE orderid=o.id)) < now()-interval '90 days'`,[digest])
  ensure(!expired,missing,404)
  return digest
}
async function list(q:SQL,config:Config,order?:string){
  const rows=await q(`SELECT id,title,quantity,consult,deadline,treatment,amount,created,contact FROM orders
     WHERE ($1::uuid IS NULL OR id=$1) ORDER BY created DESC`,[order??null])
  const visits=await q(`SELECT id,orderid,visit,starts,provider,minutes,status,sent,reminder FROM appointments
     WHERE ($1::uuid IS NULL OR orderid=$1) ORDER BY starts`,[order??null])
  return rows.map(o=>({...o,id:o.id,contact:JSON.parse(open(o.contact)),visits:visits.filter(a=>a.orderid===o.id).map(a=>({
    ...a,name:config.schedule.providers.find(p=>p.id===a.provider)?.name??'Practitioner'
  }))}))
}
async function slots(q:SQL,c:Config,id:string,date:string,consult:boolean,count=1,skip?:string){
  const s=c.services.find(t=>t.id===id)
  ensure(s,'That treatment is no longer listed.',404)
  const d=day(date)
  const busy=await q<Busy>(`SELECT provider,chair,lower(occupied) a,upper(occupied) b FROM busy
    WHERE occupied && tstzrange($1,$2) AND ($3::uuid IS NULL OR id<>$3)`,
    [d.toJSDate(),d.plus({days:count}).toJSDate(),skip??null])
  return Array.from({length:count},(_,i)=>{
    const date=d.plus({days:i}).toISODate()!
    return {date,slots:available(c.schedule,s,date,busy,consult)}
  })
}
route('/slots',async({q,req})=>{
  const {treatment,date,count,consult,code,visit}=z.object({
    treatment:z.string().max(40),date:dateSchema,count:z.number().int().min(1).max(42).default(1),consult:z.boolean(),code:accessSchema.optional(),visit:z.uuid().optional()
  }).parse(req.body)
  const c=await load(q)
  if(code)await access(q,code)
  const own=visit&&(await q('SELECT id FROM appointments WHERE id=$1',[visit])).length
  ensure(c.services.some(s=>s.visible&&s.id===treatment)||own)
  const days=await slots(q,c,treatment,date,consult,count,own?visit:undefined)
  return days.map(d=>({date:d.date,slots:d.slots.map(({time,name,provider,minutes})=>({time,name,provider,minutes}))}))
})
async function pick(q:SQL,c:Config,id:string,consult:boolean,when:z.infer<typeof selection>,skip?:string){
  const [day]=await slots(q,c,id,when.date,consult,1,skip)
  const slot=day.slots.find(s=>s.time===when.time&&s.provider===when.provider)
  ensure(slot,stale,409)
  return slot
}
function values(c:Config,slot:Slot){
  const {provider,chair,time,minutes,a,b}=slot
  return [provider,chair,time,minutes,new Date(a),new Date(b),new Date(Date.parse(time)-c.schedule.reminderHours*3600000)]
}
const addVisit=(q:SQL,c:Config,slot:Slot,order:string,customer:string,n:number)=>q(
  "INSERT INTO appointments VALUES ($8,$9,$10,$11,$1,$2,$3,$4,tstzrange($5,$6),'confirmed',$7)",
  [...values(c,slot),randomUUID(),order,customer,n])
const reserve=async({q,req,audit}:Context)=>{
  const data=orderSchema.parse(req.body)
  const c=await load(q,true)
  const digest=await access(q,data.code)
  const [previous]=await q('SELECT id FROM orders WHERE access=$1',[digest])
  if(previous)return (await list(q,c,previous.id))[0] // retry after a lost confirmation response
  const s=c.services.find(s=>s.id===data.treatment&&s.visible&&s.enabled)
  ensure(s&&s.prices[data.quantity]===data.amount&&s.consult===data.consult&&data.deadline===c.schedule.cancel,
    'The treatment or price has changed. Reload this page to review it.',409)
  const slot=await pick(q,c,s.id,s.consult,data)
  ensure(data.minutes===slot.minutes,stale,409)
  const id=randomUUID(),customer=hash(data.contact.email)
  await q('INSERT INTO orders VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',[
    id,digest,customer,seal(JSON.stringify(data.contact)),s.id,s.name,data.amount,data.quantity,s.consult,c.schedule.cancel])
  await addVisit(q,c,slot,id,customer,s.consult?0:1)
  await audit('Reserved',id)
  return (await list(q,c,id))[0]
}
route('/reserve',reserve)
route('/manual',reserve,'staff')
route('/manage',async({q,req,audit})=>{
  await access(q,req.body.code)
  const [order]=await list(q,await load(q))
  ensure(order,missing,404)
  await audit('Opened private reservation',order.id)
  return order
})

const editSchema=z.object({
  order:z.uuid(),id:z.uuid().optional(),code:accessSchema.optional(),when:selection.optional(),
  action:z.enum(['confirmed','completed','no-show','pending','cancelled','rescheduled','next','sent']),previous:z.iso.datetime().optional()
})
const edit=(staff:boolean)=>async({q,req,audit}:Context)=>{
  const change=editSchema.parse(req.body)
  const {action,when}=change
  if(!staff){
    ensure(['cancelled','rescheduled','next'].includes(action),'Please contact the clinic.',403)
    await access(q,change.code)
  }
  const c=await load(q,true)
  const [o]=await q('SELECT * FROM orders WHERE id=$1',[change.order])
  ensure(o,missing,404)
  if(!staff&&['next','rescheduled'].includes(action)){
    ensure(c.services.some(s=>s.id===o.treatment&&s.enabled&&s.visible),'Please contact the clinic to arrange a new date.',403)
  }
  if(action==='next'){
    ensure(when)
    const visits=await q("SELECT * FROM appointments WHERE orderid=$1 AND status<>'cancelled' ORDER BY visit DESC",[o.id])
    const last=visits[0],n=last?last.visit+1:o.consult?0:1
    ensure(n<=o.quantity&&(!last||last.status==='completed'&&+last.starts+last.minutes*60000<=Date.parse(when.time)),'The previous session must be complete first.')
    await addVisit(q,c,await pick(q,c,o.treatment,n===0,when),o.id,o.customer,n)
  }else{
    ensure(change.id)
    const [a]=await q('SELECT * FROM appointments WHERE id=$1 AND orderid=$2',[change.id,o.id])
    ensure(a&&change.previous===a.starts.toISOString()&&['confirmed','rescheduled','pending'].includes(a.status),stale,409)
    if(!staff)ensure(+a.starts-Date.now()>=o.deadline*3600000,'The online change deadline has passed. Please contact the clinic.',403)
    if(action==='rescheduled'){
      ensure(when&&when.time!==a.starts.toISOString(),'Please choose a different time.')
      const slot=await pick(q,c,o.treatment,a.visit===0,when,a.id)
      await q(`UPDATE appointments SET provider=$1,chair=$2,starts=$3,minutes=$4,occupied=tstzrange($5,$6),
        reminder=$7,sent=false,status='rescheduled' WHERE id=$8`,[...values(c,slot),a.id])
    }else if(action==='sent'){
      await q('UPDATE appointments SET sent=true WHERE id=$1',[a.id])
    }else{
      if(action==='completed'||action==='no-show')ensure(+a.starts<=Date.now(),'The appointment has not started yet.')
      await q('UPDATE appointments SET status=$1 WHERE id=$2',[action,a.id])
    }
  }
  await audit('Visit · '+action,o.id)
  return (await list(q,c,o.id))[0]
}
route('/change',edit(false))
route('/edit',edit(true),'staff')
route('/dashboard',async({q,actor,owner,audit})=>{
  const config=await load(q)
  const orders=await list(q,config)
  const users=await q('SELECT username,active,role,mfa IS NOT NULL AS mfa FROM users WHERE username=$1 OR $2 ORDER BY username',[actor,owner])
  const logs=owner?await q('SELECT * FROM log ORDER BY happened DESC LIMIT 100'):[]
  const [sessions]=await q("SELECT count(*) AS total FROM sessions WHERE username=$1 AND expires>now() AND touched>now()-interval '30 minutes'",[actor])
  await audit('Viewed diary')
  return {config,orders,actor,owner,users,logs,sessions:sessions.total,version:hash(JSON.stringify(config)),today:today().toISODate()}
},'staff')
route('/export',async({q,audit})=>{
  await audit('Exported appointments')
  return list(q,await load(q))
},'owner')
route('/retention',async({q,req,audit})=>{
  const {before,confirm}=z.object({before:dateSchema,confirm:z.literal('DELETE')}).parse(req.body)
  ensure(confirm&&day(before)<=today().minus({days:30}),'The cut-off must be at least 30 days ago.')
  const rows=await q(`DELETE FROM orders o WHERE created<$1 AND NOT EXISTS (
    SELECT FROM appointments WHERE orderid=o.id AND (starts>=$1 OR status IN ('pending','rescheduled','confirmed'))
  ) AND (EXISTS(SELECT FROM appointments WHERE orderid=o.id AND status='completed' AND visit=o.quantity) OR quantity=1)
  RETURNING id`,[day(before).toJSDate()])
  await audit('Removed closed records before '+before,String(rows.length))
  return {removed:rows.length}
},'owner')
