import { chromium } from 'playwright'
import sharp from 'sharp'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const browser = await chromium.launch()
const draft = process.argv.includes('--proof')
const formats = {portrait:1350, square:1080, story:1920, master:1350}
try {
  for (const [format,height] of Object.entries(formats)) {
    if (draft && format === 'master') continue
    const scale = format === 'master' ? 2 : 1
    const page = await browser.newPage({viewport:{width:1080,height},deviceScaleFactor:scale})
    const dir = draft ? 'review' : 'exports/'+format
    await mkdir(dir,{recursive:true})
    const row = []
    for (let id=1; id<=5; id++) {
      const base = dir+'/0'+id+'-'+format
      await page.goto(new URL('source/art.html?id='+id+'&format='+format,import.meta.url).href)
      const errors = await page.evaluate(async () => {
        await window.ready
        await document.fonts.ready
        await Promise.all(Array.from(document.images,i=>i.decode()))
        const bad = [...document.fonts].filter(f=>f.status==='error').map(f=>f.family)
        const story = innerHeight===1920
        for(const e of document.querySelectorAll('h1, .body, .cta, .caption, .category, .panel, .tag, .branding')) {
          const b=e.getBoundingClientRect()
          if (b.left<48 || b.right>(story?950:1032) || b.top<(story?250:40) || b.bottom>innerHeight-(story?450:40))
            bad.push([e.textContent||e.className, ...[b.left,b.right,b.top,b.bottom].map(Math.round)])
        }
        if (!document.querySelector('h1')) bad.push('missing artwork')
        return bad
      })
      if (errors.length) console.log(base,errors)
      if (!draft) assert.deepEqual(errors,[])
      const png=await page.screenshot({path:base+'.png'})
      const check = async file => {
        const {width:w,height:h}=await sharp(file).metadata()
        assert.deepEqual([w,h],[1080*scale,height*scale])
      }
      await check(png)
      if(!draft) {
        await sharp(png).webp({quality:92,smartSubsample:true,effort:5}).toFile(base+'.webp')
        await check(base+'.webp')
      }
      row.push({input:await sharp(png).resize(360).png().toBuffer(),left:368*(id-1),top:0})
    }
    await sharp({create:{width:1832,height:height/3,channels:3,background:'#f5f3f0'}}).composite(row).png().toFile('review/'+format+'.png')
    await page.close()
    console.log(format,'complete')
  }
  if(!draft){
    const page=await browser.newPage({viewport:{width:2600,height:1640}})
    await page.goto(new URL('source/sheet.html',import.meta.url).href)
    await page.evaluate(()=>document.fonts.ready)
    await page.screenshot({path:'contact-sheet.png'})
    await writeFile('carousel.pdf',await page.pdf({printBackground:true,preferCSSPageSize:true}))
  }
} finally { await browser.close() }
