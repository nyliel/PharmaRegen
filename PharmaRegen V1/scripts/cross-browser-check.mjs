import { chromium, firefox, webkit } from 'playwright'

process.env.NODE_ENV = 'production'
process.env.CLINIC_TEST = '1'
process.env.PORT = '4376'
const { server } = await import('../index.ts')
const { closeDatabase } = await import('../server/db.ts')
const BASE = 'http://127.0.0.1:4376'

const results = []
for (const [name, launcher] of [
  ['chromium', chromium],
  ['firefox', firefox],
  ['webkit', webkit],
]) {
  let browser
  try {
    browser = await launcher.launch()
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' })
    const page = await ctx.newPage()
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message.slice(0, 100)))

    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const homeOk = await page.locator('.horizon .signature h1').isVisible()
    const footerPausedTop = await page.locator('footer.base.barrier').getAttribute('data-in-view')

    await page.goto(`${BASE}/treatments`, { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: /Skin & face/ }).click()
    const skinCards = await page.locator('.t3-card').count()
    const navTopTreatments = await page.evaluate(() => Math.round(document.querySelector('main')?.getBoundingClientRect().top ?? -999))

    await page.goto(`${BASE}/science`, { waitUntil: 'networkidle' })
    const scienceOk = await page.locator('.s3-tab').count()

    await page.goto(`${BASE}/pricing`, { waitUntil: 'networkidle' })
    const pricingRows = await page.locator('.p4-row').count()

    await page.goto(`${BASE}/about`, { waitUntil: 'networkidle' })
    const aboutH1 = await page.locator('h1').textContent()
    const sigAnim = await page.locator('.z7-sig-reveal').evaluate((el) => getComputedStyle(el).animationName)

    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(`${BASE}/about`, { waitUntil: 'networkidle' })
    const sigAnimReduced = await page.locator('.z7-sig-reveal').evaluate((el) => getComputedStyle(el).animationName)

    await ctx.close()
    results.push({ engine: name, ok: true, homeOk, footerPausedTop, skinCards, navTopTreatments, scienceOk, pricingRows, aboutH1, sigAnim, sigAnimReduced, errors })
  } catch (e) {
    results.push({ engine: name, ok: false, error: String(e).slice(0, 140) })
  } finally {
    await browser?.close()
  }
}

await new Promise((r) => server.close(r))
await closeDatabase()
console.log(JSON.stringify(results, null, 2))
