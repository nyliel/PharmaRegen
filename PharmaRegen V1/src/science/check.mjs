// Run node src/science/check.mjs. Render isolated from the appointment API.
import {chromium} from 'playwright'
import {createServer} from 'vite'
import {AxeBuilder} from '@axe-core/playwright'
import assert from 'node:assert/strict'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const app=await createServer({configFile:false,appType:'custom',server:{host:'127.0.0.1',port:0}})
app.middlewares.use(async(req,res)=>{
  res.setHeader('Content-Type','text/html')
  res.end(await app.transformIndexHtml('/',`<!doctype html><html lang="en"><meta charset="UTF-8"><title>Science test</title>
    <style>body{margin:0;--sans:"DM Sans Variable";--serif:"Cormorant Garamond Variable"}</style>
    <div id="root"></div><script type="module">
    import React from 'react'
    import {createRoot} from 'react-dom/client'
    import '@fontsource-variable/cormorant-garamond'
    import '@fontsource-variable/dm-sans'
    import Studio from '/src/science/Studio'
    createRoot(document.querySelector('#root')).render(React.createElement(Studio))
    </script></html>`))
})
await app.listen()
const browser=await chromium.launch()
try{
  const context=await browser.newContext({reducedMotion:'reduce'})
  const page=await context.newPage()
  page.setDefaultTimeout(4000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  await page.goto(app.resolvedUrls.local[0])
  await page.getByText('Apply to preview').waitFor()
  const scan=async()=>{
    const findings=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    assert.deepEqual(findings.violations.map(x=>x.id),[])
  }
  await scan()
  const controls=page.locator('select')
  const ids=['prp','pn','exosomes','keravive','skinpen','standard','platinum']
  const lengths=[6,4,4,3,3,3,6]
  const plate=page.locator('.sc-point').first()
  const click=async el=>el.evaluate(e=>e.click())
  for(const width of [320,1280]){
    await page.setViewportSize({width,height:900})
    for(const [i,id] of ids.entries()){
      await controls.nth(0).selectOption(id)
      for(const v of [1,2,3,4,5]){
        await controls.nth(1).selectOption(String(v))
        await page.locator('.sc-v'+v).waitFor()
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,id+' '+v)
        assert.equal(await page.locator('.sc-plate').count(),v>3?lengths[i]:1)
        if(v===1){
          for(let n=1;n<=lengths[i];n++){
            assert.equal(await page.locator('.sc-kicker').innerText().then(s=>s.toLowerCase()),'step '+n+' of '+lengths[i])
            await plate.press('Enter')
            assert.ok(await page.locator('.sc-inset').isVisible())
            await plate.press('Escape')
            assert.ok(!await page.locator('.sc-inset').isVisible())
            await click(page.locator('.sc-actions button').last())
          }
        }
        if(width===1280&&v===4&&process.env.SC_SNAP)await page.locator('.sc-series').screenshot({path:join(tmpdir(),'sc-'+id+'.png')})
      }
    }
  }
  await controls.nth(2).selectOption('1')
  assert.equal(await page.locator('.sc-lesson').count(),2)
  await scan()
  await page.getByText('Apply to preview').click()
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('pr-layout')).Science),5)
  assert.deepEqual(errors,[])
  console.log('Science studio, 70 layout checks, 58 keyboard hotspot cycles, 2 axe scans, comparison and apply passed.')
}finally{
  await browser.close()
  await app.close()
}
