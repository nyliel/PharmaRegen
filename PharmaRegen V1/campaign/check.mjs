import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const browser=await chromium.launch()
try {
  const page=await browser.newPage()
  const issues=[]
  page.on('pageerror',e=>issues.push(e.message))
  page.on('requestfailed',r=>{if(r.failure().errorText!=='net::ERR_ABORTED')issues.push(r.url())})
  for (const width of [1440,390,320]){
    await page.setViewportSize({width,height:840})
    await page.goto(new URL('index.html',import.meta.url).href)
    for(const f of ['portrait','master','story','square']){
      await page.click('button[value='+f+']')
      await page.evaluate(()=>Promise.all(Array.from(document.images).filter(i=>i.src).map(i=>i.decode())))
      assert.equal(await page.locator('figure').count(),5)
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
      for(const href of await page.locator('a').evaluateAll(as=>as.map(a=>a.href)))await stat(new URL(href))
    }
    await page.selectOption('#size','390')
    assert.equal(await page.locator('.view').first().evaluate(e=>e.offsetWidth),390)
    await page.locator('.view').first().click()
    await page.selectOption('#individual','master')
    await page.locator('#proof').evaluate(i=>i.decode())
    await page.click('#zoom')
    assert.equal(await page.locator('#proof').evaluate(i=>i.offsetWidth),2160)
    await page.click('#zoom')
    await page.click('#prev')
    assert.match(await page.innerText('#title'),/Consultation/)
    await page.click('#next')
    assert.match(await page.innerText('#title'),/Manifesto/)
    await page.keyboard.press('Escape')
    assert.equal(await page.isVisible('dialog'),false)
    await page.goto(new URL('captions.html',import.meta.url).href)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    assert.equal(await page.locator('section').count(),5)
  }
  assert.equal((await readFile('carousel.pdf','latin1')).match(/\/Type \/Page\b/g).length,5)
  assert.deepEqual(issues,[])
  console.log('Passed • local links, all formats, mobile comparison, zoom, carousel, captions, 5 PDF pages')
} finally { await browser.close() }
