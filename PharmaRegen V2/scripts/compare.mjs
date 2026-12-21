import {cpSync, mkdirSync} from 'node:fs'
import {spawn,execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
import {setTimeout as sleep} from 'node:timers/promises'
import {createServer} from 'node:net'

const selection = process.argv[2]
if (!['1','2','3'].includes(selection)) throw Error('Choose 1, 2 or 3')
const servers = []
process.on('exit', () => servers.forEach(child => child.kill()))
process.on('SIGINT', () => process.exit())
process.on('SIGTERM', () => process.exit())
for (const version of selection==='3' ? [1,2] : [Number(selection)]) {
  const port = 4380 + version
  const url = 'http://127.0.0.1:'+port
  await new Promise((ok,fail) => {
    const probe=createServer()
    probe.once('error',()=>fail(Error('Port '+port+' is busy. Close the previous comparison window first.')))
    probe.listen(port,'127.0.0.1',()=>probe.close(ok))
  })
  const cwd=resolve(version===1?'.qa/original':'.')
  if(version===1){
    // Build a disposable mirror so Vite and the diary never write inside version 1.
    mkdirSync(cwd,{recursive:true})
    for(const file of ['package.json','tsconfig.json','vite.config.ts','index.html','index.ts','src','public','server','docs']){
      cpSync(resolve('../PharmaRegen',file),resolve(cwd,file),{recursive:true})
    }
  }
  const env={...process.env,CLINIC_TEST:'1',CLINIC_DATABASE_URL:'',CLINIC_KEY:'',PORT:String(port)}
  console.log('Building version '+version+'…')
  for(const args of [[],['--ssr','src/ssr.tsx','--outDir','dist-ssr']]){
    execFileSync(process.execPath,[resolve('node_modules/vite/bin/vite.js'),'build','--logLevel','warn',...args],{cwd,env,stdio:'inherit'})
  }
  const child=spawn(process.execPath,['--import','tsx','index.ts'],{cwd,env,stdio:'inherit'})
  servers.push(child)
  child.on('exit',code=>process.exit(code||1))
  let ready=false
  for(let i=0;i<100 && !ready;i++){
    await sleep(250)
    ready=await fetch(url+'/health',{signal:AbortSignal.timeout(5000)}).then(r=>r.ok).catch(()=>false)
  }
  if(!ready)throw Error('Could not start '+url)
  console.log('Version '+version+' ready at '+url)
  if(!process.argv.includes('--no-open'))spawn('explorer.exe',[url],{stdio:'ignore'}).unref()
}
console.log('Fictional details only. Press Ctrl+C to stop and clear these test diaries.')

