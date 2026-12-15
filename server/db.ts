import { createCipheriv, createDecipheriv, createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { btree_gist } from '@electric-sql/pglite/contrib/btree_gist'
import pg from 'pg'
import { initial,today } from './rules'

export const testMode = process.env.CLINIC_TEST==='1'
const url = testMode ? '' : process.env.CLINIC_DATABASE_URL
const dir = '.clinic'
export const secret = () => randomBytes(32).toString('hex')
function initKey(){
  if(testMode)return randomBytes(32)
  if(url){
    const key=process.env.CLINIC_KEY??''
    if(!/^[a-f0-9]{64}$/.test(key))throw Error('A 32-byte CLINIC_KEY is required')
    return Buffer.from(key,'hex')
  }
  mkdirSync(dir,{recursive:true,mode:0o700})
  const file=dir+'/key'
  if(!existsSync(file)){
    if(existsSync(dir+'/data/PG_VERSION'))throw Error('Restore the clinic secret first')
    writeFileSync(file,randomBytes(32),{flag:'wx',mode:0o600})
  }
  return readFileSync(file)
}
const key=initKey()
export const hash=(value:string)=>createHmac('sha256',key).update(value).digest('hex')
export function seal(value:string) {
  const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv)
  const data=Buffer.concat([c.update(value,'utf8'),c.final()])
  return Buffer.concat([iv,c.getAuthTag(),data]).toString('base64url')
}
export function open(encoded:string) {
  const data=Buffer.from(encoded,'base64url'),c=createDecipheriv('aes-256-gcm',key,data.subarray(0,12))
  c.setAuthTag(data.subarray(12,28))
  return Buffer.concat([c.update(data.subarray(28)),c.final()]).toString()
}
export function passwordHash(password:string,salt=secret()){
  return salt+'.'+scryptSync(password,salt,64,{N:131072,r:8,p:1,maxmem:256*1024**2}).toString('hex')
}
export function matches(raw:string,stored:string){
  return timingSafeEqual(Buffer.from(stored),Buffer.from(passwordHash(raw,stored.split('.')[0])))
}

export type SQL = <T=Record<string,any>>(statement:string,values?:unknown[])=>Promise<T[]>
type Unit<T>=(q:SQL)=>Promise<T>
const pool=url?new pg.Pool({connectionString:url,max:6,connectionTimeoutMillis:5000}):null
async function createLocal(){
  const db=await PGlite.create(testMode?'memory://':dir+'/data',{extensions:{btree_gist}})
  if(!(await db.query("select 1 from pg_namespace where nspname='clinic'")).rows.length){
    await db.transaction(async tx=>{
      await tx.exec(readFileSync(new URL('./001.sql',import.meta.url),'utf8'))
      const password=testMode?'test-password-example':secret().slice(0,24)
      if(!testMode)writeFileSync(dir+'/access.txt','owner\n'+password+'\n',{mode:0o600,flag:'wx'})
      await tx.query("INSERT INTO users(username,password,role) VALUES ('owner',$1,'owner')",[passwordHash(password)])
      await tx.query("INSERT INTO config VALUES ('site',$1)",[JSON.stringify(initial)])
      if(!testMode){
        // Fictional completed and upcoming visits for the private presentation.
        const samples=['Rowan Example','Blair Example','Linden Example']
        for(const [i,name] of samples.entries()){
          let date=today().plus({days:[-2,0,3][i]})
          if(date.weekday===7)date=date.plus({days:i===2?1:-1})
          date=date.set({hour:10+i})
          const service=initial.services[[0,5,4][i]],order=randomUUID(),email='demo'+i+'@example.com'
          await tx.query("INSERT INTO orders VALUES ($1,$2,$3,$4,$5,$6,$7,1,false,24,$8)",[
            order,hash(secret()),hash(email),seal(JSON.stringify({name,email})),service.id,service.name,service.prices[1],date.minus({days:4}).toJSDate()])
          await tx.query("INSERT INTO appointments VALUES ($1,$2,$3,1,'studio',1,$4,$5,tstzrange($6,$7),$8,$9)",[
            randomUUID(),order,hash(email),date.toJSDate(),service.minutes,date.minus({minutes:5}).toJSDate(),date.plus({minutes:service.minutes+10}).toJSDate(),
            +date<Date.now()?'completed':'confirmed',date.minus({hours:24}).toJSDate()])
        }
      }
    })
  }
  return db
}
let local:ReturnType<typeof createLocal>|undefined
export async function transaction<T>(work:Unit<T>):Promise<T>{
  async function run(q:SQL){
    await q('SET LOCAL ROLE clinic_api')
    await q('SET LOCAL search_path TO clinic,public')
    return work(q)
  }
  if(!pool){
    const db=await(local??=createLocal())
    return db.transaction(tx=>run(async (s,v)=>(await tx.query<any>(s,v)).rows))
  }
  const client=await pool.connect()
  try{
    await client.query('BEGIN')
    const value=await run(async(s,v)=>(await client.query(s,v)).rows)
    await client.query('COMMIT')
    return value
  }catch(e){await client.query('ROLLBACK');throw e}finally{client.release()}
}
export async function closeDatabase(){await (await local)?.close();await pool?.end()}
