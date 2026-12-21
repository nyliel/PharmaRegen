import express from 'express'
import helmet from 'helmet'
import {readFileSync,existsSync} from 'node:fs'
import {randomBytes} from 'node:crypto'
import {marked} from 'marked'
import sanitize from 'sanitize-html'
import api,{catalog} from './server/api'
import {routes,type Data} from './src/catalog'
import {treatments} from './src/science/data'
const app=express(),port=Number(process.env.PORT||4371)
const origin='http://127.0.0.1:'+port
const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const json=(x:unknown)=>JSON.stringify(x).replaceAll('<','\\u003c')
const build='./dist-ssr/ssr.js'
const render: (path:string,data:Data)=>string=existsSync(build)?(await import(build)).render:()=>''
app.disable('x-powered-by')
app.use((req,res,next)=>{
 if(!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.get('host')||''))return res.sendStatus(403)
 res.locals.nonce=randomBytes(18).toString('base64')
 res.set({'X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'})
 res.on('finish',()=>{if(res.statusCode>=500)console.error(json({event:'http_error',status:res.statusCode,at:new Date()}))})
 next()
})
app.use(helmet({strictTransportSecurity:false,contentSecurityPolicy:{directives:{
 defaultSrc:["'self'"],imgSrc:["'self'","data:","blob:"],objectSrc:["'none'"],frameAncestors:["'self'"],scriptSrc:["'self'",(_,res)=>"'nonce-"+(res as express.Response).locals.nonce+"'"],upgradeInsecureRequests:null
}}}))
app.use('/api',express.json({limit:'32kb'}),api,(_,res)=>res.sendStatus(404))
app.get('/health',async(_,res)=>{await catalog();res.json({status:'ready'})})
app.get('/robots.txt',(_,res)=>res.type('txt').send('User-agent: *\nDisallow: /\n'))
app.get('/sitemap.xml',async(_,res)=>{
 const paths=Object.keys(routes((await catalog()).services))
 res.type('xml').send('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>')
})
app.get('/reports/:id',(req,res)=>{
 const id=req.params.id
 if(!/^[a-z-]+$/.test(id)||!existsSync('docs/'+id+'.md'))return res.sendStatus(404)
 const html=sanitize(marked.parse(readFileSync('docs/'+id+'.md','utf8'),{async:false}),{allowedTags:[...sanitize.defaults.allowedTags,'h1','h2'],allowedSchemes:['https','http']})
 res.send('<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>PharmaRegen · '+id+'</title><style>body{margin:5vw auto;padding:0 5vw;color:#18211f;background:#f5f3f0;font:17px/1.65 system-ui;max-width:85ch;overflow-wrap:anywhere}h1,h2,h3{font:normal 2em/1.15 Georgia;margin:1.4em 0 .4em}h3{font-size:1.35em}a{color:#1c4540}table,pre{display:block;overflow:auto;background:white}td,th,pre{padding:12px;border-bottom:1px solid #d4cdc4;min-width:8rem;font-size:14px}th{background:#e7e3dc;text-align:left}td{vertical-align:top}thead{position:sticky;top:0}@media print{table{display:table}td,th{min-width:0;padding:1px;font-size:8px}}</style><a href="/portal">← Owner presentation</a><main>'+html+'</main></html>')
})
app.use(express.static('dist',{index:false,redirect:false,dotfiles:'deny',setHeaders:(res,file)=>{if(/\.(?:webp|woff2|svg|png)$/.test(file))res.setHeader('Cache-Control','private,max-age=3600')}}))
app.get(/.*/,async(req,res)=>{
 const path=req.path
 const data=await catalog()
 const service=data.services.find(s=>'/treatments/'+s.id===path)
 const all=routes(data.services)
 const publicPage=Object.hasOwn(all,path)
 const isProd=process.env.NODE_ENV==='production'
 const privatePage=/^\/(?:admin|manage|booking|confirmation)$/.test(path)||(!isProd&&/^\/(?:portal|studio\/(?:logos|brand|website|animation|science|performance))$/.test(path))
 const title=escape((publicPage?all[path]:privatePage?'Private preview':'Page unavailable')+' | PharmaRegen')
 const desc=escape(service?.description|| (path==='/'?'Compare hair, scalp and skin treatments at PharmaRegen. Explore prices, interactive guides and the evidence behind each option.':path==='/about'?'Meet Zain Ghaffar, pharmacist and founder of PharmaRegen. Learn about our calm, evidence-led approach to hair, scalp and skin consultations.':(publicPage?all[path]:'Private preview')+' at PharmaRegen. Read our practical guidance and explore your options.'))
 const url=origin+(publicPage?path:'/')
 const schema={'@context':'https://schema.org','@type':service?'MedicalWebPage':path.startsWith('/journal/')?'Article':'WebPage',name:publicPage?all[path]:'PharmaRegen',url,...(service?{citation:treatments[service.id]?.sources.map(s=>s.url)}:{})}
 const script=(o:unknown,id:string,type:string)=>'<script nonce="'+res.locals.nonce+'" type="'+type+'" id="'+id+'">'+json(o)+'</script>'
 const meta='<meta name="description" content="'+desc+'"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:image" content="'+origin+'/pictures/hero.webp">'+(publicPage?'<link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'">'+script(schema,'schema','application/ld+json'):'')
 const page=publicPage?render(path,data):''
 res.status(publicPage||privatePage?200:404).send(readFileSync('dist/index.html','utf8').replace('<title>PharmaRegen</title>',()=>'<title>'+title+'</title>').replace('<!--meta-->',()=>meta).replace('<!--page-->',()=>page).replace('<!--state-->',()=>script(data,'state','application/json')))
})
app.use(((err,req,res,next)=>{if(res.headersSent)return next(err)
 res.status([400,413,415].includes(err.status)?err.status:500).json({error:'Unable to load this request. Please try again.'})
}) as express.ErrorRequestHandler)
export const server=app.listen(port,'127.0.0.1',()=>console.log(json({event:'private_preview',origin})))
