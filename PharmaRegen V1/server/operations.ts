import { existsSync,writeFileSync,readFileSync } from 'node:fs'
import { initial } from './rules'
import { closeDatabase,open,secret,seal,passwordHash,transaction } from './db'
const [command,username]=process.argv.slice(2)
async function run(){
  if(command==='bootstrap'){
    if(!process.env.CLINIC_DATABASE_URL||process.env.CLINIC_TEST)throw Error('Bootstrap requires the external development database')
    const password=process.env.CLINIC_BOOTSTRAP_PASSWORD??''
    if(password.length<20)throw Error('Set a one-time CLINIC_BOOTSTRAP_PASSWORD, at least 20 characters')
    await transaction(async q=>{
      await q("SET LOCAL clinic.staff='yes'")
      await q('INSERT INTO config VALUES ($1,$2)',['site',JSON.stringify(initial)])
      await q("INSERT INTO users(username,password,role) VALUES ('owner',$1,'owner')",[passwordHash(password)])
    })
    return
  }
  if(process.env.CLINIC_DATABASE_URL||process.env.CLINIC_TEST)throw Error('Local diary required')
  if(command==='restore-empty'){
    if(existsSync('.clinic/data'))throw Error('Use a new recovery folder containing only a copy of the original .clinic/key')
    if(!username)throw Error('Provide an encrypted backup file')
    const data=JSON.parse(open(readFileSync(username,'utf8')))
    const {PGlite}=await import('@electric-sql/pglite')
    const {btree_gist}=await import('@electric-sql/pglite/contrib/btree_gist')
    const db=await PGlite.create('.clinic/data',{extensions:{btree_gist}})
    try{
      await db.transaction(async tx=>{
        await tx.exec(readFileSync(new URL('./001.sql',import.meta.url),'utf8'))
        for(const table of ['config','users','orders','appointments','log']){
          await tx.query('INSERT INTO '+table+' SELECT * FROM json_populate_recordset(NULL::'+table+',$1::json)',[JSON.stringify(data[table])])
        }
      })
    }finally{await db.close()}
    return
  }
  if(!existsSync('.clinic/data/PG_VERSION'))throw Error('Existing local diary required')
  if(command==='recover'){
    if(!username||!/^[a-z][a-z0-9._-]{2,40}$/.test(username))throw Error('Supply the username')
    const password=secret().slice(0,24)
    const file='.clinic/recovery-'+username+'-'+Date.now()+'.txt'
    await transaction(async q=>{
      const [row]=await q('UPDATE users SET password=$1,mfa=NULL,last_step=NULL WHERE username=$2 AND active RETURNING username',[passwordHash(password),username])
      if(!row)throw Error('No active account found')
      await q('DELETE FROM sessions WHERE username=$1',[username])
      await q("INSERT INTO log(actor,event,item) VALUES ('local-operator','Reset credentials',$1)",[username])
      writeFileSync(file,username+'\n'+password+'\n',{flag:'wx',mode:0o600})
    })
    console.log('Recovery issued to '+file+'. Change password and enrol MFA at next login.')
    return
  }
  if(command==='verify'){
    await transaction(async q=>{
      await q("SET LOCAL clinic.staff='yes'")
      const orders=await q('SELECT contact FROM orders')
      for(const order of orders)JSON.parse(open(order.contact))
      const factor=await q('SELECT mfa FROM users WHERE mfa IS NOT NULL')
      for(const row of factor)open(row.mfa)
      const [result]=await q('SELECT data FROM config WHERE key=$1',['site'])
      if(!result?.data?.services?.length||open(seal('test'))!=='test')throw Error('Incomplete configuration')
      console.log('Checked '+orders.length+' orders, '+factor.length+' authenticators and '+result.data.services.length+' services.')
    })
    return
  }
  if(command==='backup'){
    await transaction(async q=>{
      await q("SET LOCAL clinic.staff='yes'")
      const tables=['config','users','orders','appointments','log']
      const data:Record<string,unknown[]>={}
      for(const table of tables)data[table]=await q('SELECT row_to_json(t) AS item FROM '+table+' t').then(rows=>rows.map(r=>r.item))
      const file='.clinic/backup-'+Date.now()+'.enc'
      writeFileSync(file,seal(JSON.stringify(data)),{flag:'wx',mode:0o600})
      console.log(file)
    })
    return
  }
  throw Error('Use verify, backup, recover USERNAME, restore-empty FILE or bootstrap')
}
try{await run()}finally{await closeDatabase()}
