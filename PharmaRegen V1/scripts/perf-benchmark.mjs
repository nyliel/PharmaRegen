import { chromium } from 'playwright'
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const outArg = process.argv[2] || 'docs/phase4/baseline-metrics.json'
const port = Number(process.env.PERF_PORT || 4375)
process.env.NODE_ENV = 'production'
process.env.CLINIC_TEST = '1'
process.env.PORT = String(port)

const { server } = await import('../index.ts')
const { closeDatabase } = await import('../server/db.ts')
const BASE = `http://127.0.0.1:${port}`

const median = (arr) => {
  if (!arr.length) return 0
  const s = [...arr].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}
const pct = (arr, p) => {
  if (!arr.length) return 0
  const s = [...arr].sort((a, b) => a - b)
  const idx = Math.min(s.length - 1, Math.floor((p / 100) * s.length))
  return Math.round(s[idx] * 100) / 100
}
const round2 = (n) => Math.round(n * 100) / 100

function measureBundles() {
  const distDir = path.resolve('dist')
  const assetsDir = path.join(distDir, 'assets')
  const files = readdirSync(assetsDir)
  const indexCss = files.filter((f) => /^index-.*\.css$/.test(f)).reduce((sum, f) => sum + statSync(path.join(assetsDir, f)).size, 0)
  const woff2 = files.filter((f) => f.endsWith('.woff2'))
  const woff2Bytes = woff2.reduce((sum, f) => sum + statSync(path.join(assetsDir, f)).size, 0)
  const indexJs = statSync(path.join(distDir, 'index.js')).size
  return {
    indexJsKB: round2(indexJs / 1024),
    indexCssKB: round2(indexCss / 1024),
    woff2Count: woff2.length,
    woff2TotalKB: round2(woff2Bytes / 1024),
  }
}

async function sampleFrames(page, durationMs, actionFn) {
  const client = await page.context().newCDPSession(page)
  await client.send('Performance.enable')
  const before = Object.fromEntries((await client.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  const perf = await page.evaluate(
    async ({ ms, hasAction }) => {
      const deltas = []
      let last = performance.now()
      const start = last
      await new Promise((resolve) => {
        function tick(now) {
          deltas.push(now - last)
          last = now
          if (now - start >= ms) return resolve()
          requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
      return { deltas: deltas.slice(1) }
    },
    { ms: durationMs, hasAction: !!actionFn }
  )
  const after = Object.fromEntries((await client.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  await client.detach()
  const d = perf.deltas
  const totalMs = d.reduce((a, b) => a + b, 0)
  const fps = totalMs > 0 ? round2((d.length / totalMs) * 1000) : 0
  const dropped16 = d.filter((x) => x > 18.5).length
  const dropped33 = d.filter((x) => x > 35).length
  return {
    frames: d.length,
    fps,
    medianMs: round2(median(d)),
    p95Ms: pct(d, 95),
    p99Ms: pct(d, 99),
    dropped16Pct: d.length ? round2((dropped16 / d.length) * 100) : 0,
    dropped33Pct: d.length ? round2((dropped33 / d.length) * 100) : 0,
    layoutCount: Math.round((after.LayoutCount || 0) - (before.LayoutCount || 0)),
    layoutMs: round2(((after.LayoutDuration || 0) - (before.LayoutDuration || 0)) * 1000),
    recalcStyleCount: Math.round((after.RecalcStyleCount || 0) - (before.RecalcStyleCount || 0)),
    recalcStyleMs: round2(((after.RecalcStyleDuration || 0) - (before.RecalcStyleDuration || 0)) * 1000),
    scriptMs: round2(((after.ScriptDuration || 0) - (before.ScriptDuration || 0)) * 1000),
    heapMB: round2((after.JSHeapUsedSize || 0) / (1024 * 1024)),
    nodes: Math.round(after.Nodes || 0),
  }
}

async function runScrollProfile(page, url, throttle = 1) {
  const ctx = page.context()
  const cdp = await ctx.newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(250)
  await cdp.send('Performance.enable')
  const before = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  const res = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const deltas = []
        let last = performance.now()
        const start = last
        let navCompactMs = -1
        const maxY = Math.max(400, document.body.scrollHeight - innerHeight)
        function step(now) {
          deltas.push(now - last)
          last = now
          const t = (now - start) / 1400
          const y = t < 0.7 ? (t / 0.7) * maxY : ((1 - t) / 0.3) * maxY
          window.scrollTo(0, Math.max(0, y))
          if (navCompactMs < 0 && document.querySelector('header.pr-mast')?.getAttribute('data-compact') === 'true') {
            navCompactMs = Math.round((now - start) * 10) / 10
          }
          if (t >= 1) return resolve({ deltas: deltas.slice(1), navCompactMs })
          requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      })
  )
  const after = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  await cdp.detach()
  const d = res.deltas
  const totalMs = d.reduce((a, b) => a + b, 0)
  return {
    fps: totalMs > 0 ? round2((d.length / totalMs) * 1000) : 0,
    medianMs: round2(median(d)),
    p95Ms: pct(d, 95),
    p99Ms: pct(d, 99),
    dropped16Pct: d.length ? round2((d.filter((x) => x > 18.5).length / d.length) * 100) : 0,
    navCompactMs: res.navCompactMs,
    layoutCount: Math.round((after.LayoutCount || 0) - (before.LayoutCount || 0)),
    layoutMs: round2(((after.LayoutDuration || 0) - (before.LayoutDuration || 0)) * 1000),
    recalcStyleCount: Math.round((after.RecalcStyleCount || 0) - (before.RecalcStyleCount || 0)),
    recalcStyleMs: round2(((after.RecalcStyleDuration || 0) - (before.RecalcStyleDuration || 0)) * 1000),
    scriptMs: round2(((after.ScriptDuration || 0) - (before.ScriptDuration || 0)) * 1000),
  }
}

async function runEntranceProfile(page, throttle = 1) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle })
  await page.goto(`${BASE}/?replay`, { waitUntil: 'domcontentloaded' })
  const data = await sampleFrames(page, 1800)
  await cdp.detach()
  return data
}

async function profileRoute(page, route, throttle = 1) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle })
  const t0 = Date.now()
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  const loadMs = Date.now() - t0
  const metrics = await page.evaluate(
    () =>
      new Promise((resolve) => {
        let cls = 0
        let lcp = 0
        let tbt = 0
        try {
          new PerformanceObserver((l) => {
            for (const e of l.getEntries()) if (!e.hadRecentInput) cls += e.value
          }).observe({ type: 'layout-shift', buffered: true })
          new PerformanceObserver((l) => {
            const a = l.getEntries()
            if (a.length) lcp = a[a.length - 1].startTime
          }).observe({ type: 'largest-contentful-paint', buffered: true })
          new PerformanceObserver((l) => {
            for (const e of l.getEntries()) tbt += Math.max(0, e.duration - 50)
          }).observe({ type: 'longtask', buffered: true })
        } catch {}
        setTimeout(() => resolve({ lcpMs: Math.round(lcp), cls: Math.round(cls * 10000) / 10000, tbtMs: Math.round(tbt) }), 400)
      })
  )
  await cdp.send('Performance.enable')
  const perf = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]))
  await cdp.detach()
  return {
    route,
    loadMs,
    ...metrics,
    heapMB: round2((perf.JSHeapUsedSize || 0) / (1024 * 1024)),
    nodes: Math.round(perf.Nodes || 0),
  }
}

async function measureInteractionLatency(page, url, clickFn) {
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(200)
  return page.evaluate(
    async (actionName) => {
      const btn =
        actionName === 'treatments-filter'
          ? [...document.querySelectorAll('button')].find((b) => /Skin & face/i.test(b.textContent || ''))
          : actionName === 'science-tab'
          ? [...document.querySelectorAll('.s3-tab')][1]
          : null
      if (!btn) return -1
      const t0 = performance.now()
      btn.click()
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      return Math.round((performance.now() - t0) * 10) / 10
    },
    clickFn
  )
}

function summarizeTrials(trials, keys) {
  const out = {}
  for (const k of keys) out[k] = round2(median(trials.map((t) => t[k])))
  return out
}

const browser = await chromium.launch()
const envInfo = {
  capturedAt: new Date().toISOString(),
  chromiumVersion: browser.version(),
  nodeVersion: process.version,
  platform: process.platform,
  trials: 3,
}

const bundles = measureBundles()

// Desktop 1440x900 (1x CPU)
const dCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
const dPage = await dCtx.newPage()

const entranceTrials = []
const scrollHomeTrials = []
const scrollTreatmentsTrials = []
const filterLatencies = []
const scienceLatencies = []

for (let i = 0; i < 3; i++) {
  entranceTrials.push(await runEntranceProfile(dPage, 1))
  scrollHomeTrials.push(await runScrollProfile(dPage, `${BASE}/`, 1))
  scrollTreatmentsTrials.push(await runScrollProfile(dPage, `${BASE}/treatments`, 1))
  filterLatencies.push(await measureInteractionLatency(dPage, `${BASE}/treatments`, 'treatments-filter'))
  scienceLatencies.push(await measureInteractionLatency(dPage, `${BASE}/science`, 'science-tab'))
}

const routes = ['/', '/treatments', '/treatments/prp', '/science', '/pricing', '/about', '/booking']
const desktopRoutes = []
for (const r of routes) desktopRoutes.push(await profileRoute(dPage, r, 1))
await dCtx.close()

// Mobile 390x844 (4x CPU throttle)
const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' })
const mPage = await mCtx.newPage()
const mobileEntrance = []
const mobileScrollHome = []
for (let i = 0; i < 3; i++) {
  mobileEntrance.push(await runEntranceProfile(mPage, 4))
  mobileScrollHome.push(await runScrollProfile(mPage, `${BASE}/`, 4))
}
const mobileHomeRoute = await profileRoute(mPage, '/', 4)
const mobileTreatmentsRoute = await profileRoute(mPage, '/treatments', 4)
await mCtx.close()

await browser.close()
await new Promise((r) => server.close(r))
await closeDatabase()

const report = {
  envInfo,
  bundles,
  desktop: {
    entranceMedian: summarizeTrials(entranceTrials, ['fps', 'medianMs', 'p95Ms', 'p99Ms', 'dropped16Pct', 'dropped33Pct', 'layoutCount', 'layoutMs', 'recalcStyleCount', 'recalcStyleMs', 'scriptMs', 'heapMB', 'nodes']),
    scrollHomeMedian: summarizeTrials(scrollHomeTrials, ['fps', 'medianMs', 'p95Ms', 'p99Ms', 'dropped16Pct', 'navCompactMs', 'layoutCount', 'layoutMs', 'recalcStyleCount', 'recalcStyleMs', 'scriptMs']),
    scrollTreatmentsMedian: summarizeTrials(scrollTreatmentsTrials, ['fps', 'medianMs', 'p95Ms', 'p99Ms', 'dropped16Pct', 'navCompactMs', 'layoutCount', 'layoutMs', 'recalcStyleCount', 'recalcStyleMs', 'scriptMs']),
    interactionsMs: {
      treatmentsFilterMedian: round2(median(filterLatencies)),
      scienceTabMedian: round2(median(scienceLatencies)),
    },
    routes: desktopRoutes,
  },
  mobile4xCPU: {
    entranceMedian: summarizeTrials(mobileEntrance, ['fps', 'medianMs', 'p95Ms', 'p99Ms', 'dropped16Pct', 'dropped33Pct', 'layoutCount', 'layoutMs', 'recalcStyleCount', 'recalcStyleMs', 'scriptMs', 'heapMB', 'nodes']),
    scrollHomeMedian: summarizeTrials(mobileScrollHome, ['fps', 'medianMs', 'p95Ms', 'p99Ms', 'dropped16Pct', 'navCompactMs', 'layoutCount', 'layoutMs', 'recalcStyleCount', 'recalcStyleMs', 'scriptMs']),
    routes: [mobileHomeRoute, mobileTreatmentsRoute],
  },
}

mkdirSync(path.dirname(path.resolve(outArg)), { recursive: true })
writeFileSync(path.resolve(outArg), JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
