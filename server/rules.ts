import { DateTime } from 'luxon'
import { z } from 'zod'

const label = z.string().trim().min(1).max(100)
const money = z.number().int().min(1).max(100000)
const minutes = z.number().int().min(0).max(240)
const id = z.string().regex(/^[a-z0-9_-]{1,40}$/)
export const serviceSchema = z.object({
  id, name: label, category: z.enum(['hair','skin']),
  prices: z.object({1:money,3:money.optional(),6:money.optional()}),
  minutes: minutes.min(10), before:minutes, after:minutes,
  description:z.string().max(900), consult:z.boolean(), enabled:z.boolean(), visible:z.boolean(),
})
export type Service = z.infer<typeof serviceSchema>
export const today = () => DateTime.now().setZone('Europe/London').startOf('day')
export const day = (date:string) => DateTime.fromISO(date,{zone:'Europe/London'}).startOf('day')
export const dateSchema = z.string().regex(/^\d{4}-\d\d-\d\d$/).refine(d=>day(d).isValid)
const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/)
const range = z.object({open:clock,close:clock}).refine(r=>r.open<r.close)
const hours = range.nullable()
export const scheduleSchema = z.object({
  notice:z.number().int().min(0).max(720), window:z.number().int().min(1).max(180),
  cancel:z.number().int().min(0).max(720), consultMinutes: minutes.min(10),
  reminderHours:z.number().int().min(1).max(168),
  providers:z.array(z.object({
    id, name:label, enabled:z.boolean(), capacity:z.number().int().min(1).max(5),
    services:z.array(id).max(50), week:z.array(hours).length(7),
    dates:z.record(dateSchema,hours), blocks:z.array(z.object({
      from:dateSchema,to:dateSchema,open:clock,close:clock
    }).refine(b=>b.open<b.close&&b.from<=b.to)).max(500)
  })).min(1).max(25)
}).refine(s=>new Set(s.providers.map(p=>p.id)).size===s.providers.length)
export type Schedule = z.infer<typeof scheduleSchema>
export const websiteSchema = z.object({
  instagram:z.string().regex(/^(?:[a-zA-Z0-9_][a-zA-Z0-9_.]{0,29})?$/).default(''),
  facebook:z.string().regex(/^(?:[a-zA-Z0-9][a-zA-Z0-9.]{0,49})?$/).default(''),
  email:z.union([z.email(),z.literal('')]), phone:z.string().max(32),address:z.string().max(250),hours:z.string().max(300),
  about:z.string().max(1500),faq:z.string().max(1000),terms:z.string().max(3000),privacy:z.string().max(3000),
  brand:z.string().max(3000).refine(s=>{try{return !s || typeof JSON.parse(s)==='object' && !!JSON.parse(s)}catch{return false}})
})
export type Settings = z.infer<typeof websiteSchema>
export const initial = {
  services: ([
    ['prp','Platelet-rich plasma (PRP)','hair',{1:175,3:500,6:950},45,'A scalp treatment using a small sample of your own blood.'],
    ['pn','Polynucleotide hair treatment','hair',{1:150},45,'An injectable scalp treatment under review for hair concerns.'],
    ['exosomes','Exosomes with microneedling','hair',{1:375},60,'The product and treatment area still need clinical confirmation.'],
    ['keravive','HydraFacial Keravive','hair',{1:300},45,'A treatment that cleanses, exfoliates and hydrates the scalp.'],
    ['skinpen','Facial microneedling with SkinPen','skin',{1:180,3:525,6:1000},60,'Fine needles create temporary channels in the surface of the skin.'],
    ['standard','HydraFacial Standard','skin',{1:119},30,'A three-stage facial for cleansing, extraction and hydration.'],
    ['platinum','HydraFacial Platinum','skin',{1:179},60,'An extended facial. The clinic will confirm which additional stages are included.']
  ] as const).map(([id,name,category,prices,minutes,description])=>serviceSchema.parse({
    id,name,category,prices,minutes,description,before:5,after:10,consult:false,enabled:id!=='exosomes',visible:true
  })),
  schedule:scheduleSchema.parse({
    notice:12,window:60,cancel:24,consultMinutes:30,reminderHours:24,
    providers:[{id:'studio',name:'Demo practitioner A',enabled:true,capacity:1,services:[],
      week:[...Array(5).fill({open:'08:45',close:'18:00'}),{open:'09:00',close:'15:00'},null],
      dates:{},blocks:[]}]
  }),
  settings:websiteSchema.parse({email:'',phone:'',address:'',hours:'',about:'',faq:'',terms:'',privacy:'',brand:''})
}
export type Config = typeof initial
export type Busy = {provider:string,chair:number,a:Date,b:Date}
export type Slot = {time:string, provider:string,chair:number, name:string, minutes:number, a:number,b:number}
const toMinutes = (t:string) => Number(t.slice(0,2))*60+Number(t.slice(3))
const wall = (d:DateTime, m:number) => {
  const x=d.set({hour:Math.floor(m/60),minute:m%60})
  // Withhold skipped and repeated clock times, including intervals crossing the transition.
  return x.hour*60+x.minute===m && x.getPossibleOffsets().length===1 ? +x : NaN
}
export function available(schedule:Schedule,s:Service,date:string,busy:Busy[],consult:boolean,now=Date.now()) {
  const d=day(date),base=DateTime.fromMillis(now,{zone:'Europe/London'}).startOf('day')
  const list:Slot[]=[]
  if (!s.enabled || !d.isValid || d<base || d>base.plus({days:schedule.window})) return list
  const minutes=consult?schedule.consultMinutes:s.minutes
  for (const p of schedule.providers) {
    if (!p.enabled || (p.services.length&&!p.services.includes(s.id))) continue
    const r=Object.hasOwn(p.dates,date)?p.dates[date]:p.week[d.weekday-1]
    if(!r)continue
    const blocks=p.blocks.filter(b=>b.from<=date&&b.to>=date)
    const taken=busy.filter(x=>x.provider===p.id)
    for(let t=Math.ceil((toMinutes(r.open)+s.before)/15)*15;t+minutes+s.after<=toMinutes(r.close);t+=15) {
      const left=t-s.before,right=t+minutes+s.after
      if(blocks.some(b=>toMinutes(b.open)<right&&toMinutes(b.close)>left)) continue
      const a=wall(d,left),b=wall(d,right),start=wall(d,t)
      if(b-a!==(right-left)*60000 || !Number.isFinite(start) || start<now+schedule.notice*3600000) continue
      for(let chair=1;chair<=p.capacity;chair++){
        if(taken.some(x=>x.chair===chair&&+x.a<b&&+x.b>a))continue
        list.push({time:new Date(start).toISOString(),provider:p.id,chair,name:p.name,minutes,a,b})
        break
      }
    }
  }
  return list.sort((x,y)=>x.time.localeCompare(y.time))
}
