/* Honeycomb (BrainMap) performance benchmark v2.
 * Usage: node bench.cjs <shotPrefix> <outJson>
 * Requires: a production build served at BENCH_URL (default
 * http://127.0.0.1:4173/, e.g. `python3 -m http.server 4173 -d dist`
 * after `npm run build`), a Chromium/Chrome binary and playwright-core
 * (resolved from the project, or from a global @playwright/cli install).
 * Screenshots land in ./shots next to this script (BENCH_SHOTS overrides).
 *
 * Headless Chromium reports a synthetic 60Hz vsync, so raw rAF fps alone
 * does not discriminate paint/layout cost. This harness therefore also
 * measures, per phase:
 *  - CDP Performance metrics deltas (Task/Script/StyleRecalc/Layout time)
 *  - frame-time distribution under 4x CPU throttling (mid-tier device)
 *  - forced-repaint cost: screenshot duration after a viewBox shift
 *    (screenshot forces full rasterisation of the frame)
 *  - static SVG/DOM size, mount time, select latency, idle CPU.
 * Seeds localStorage with varied mastery levels so filled cells/labels render.
 */
const fs = require('fs')
const path = require('path')
let chromium
try {
  ;({ chromium } = require('playwright-core'))
} catch {
  ;({ chromium } = require('/home/togu/.nvm/versions/node/v24.14.0/lib/node_modules/@playwright/cli/node_modules/playwright-core'))
}

const ROOT = path.resolve(__dirname, '..', '..')
const URL = process.env.BENCH_URL || 'http://127.0.0.1:4173/'
const SHOTS = process.env.BENCH_SHOTS || path.join(__dirname, 'shots')
const SHOT_PREFIX = process.argv[2] || 'run'
const OUT = process.argv[3] || ''
const VIEW = { width: 1440, height: 900 }
const CENTER = { x: 790, y: 470 }

function dayKey(d = new Date()) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function parseNodes() {
  const dir = path.join(ROOT, 'src/content/nodes')
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').sort()
  const nodes = []
  for (const f of files) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8')
    const heads = [...src.matchAll(/^ {4}id: '([^']+)'/gm)]
    heads.forEach((h, i) => {
      const seg = src.slice(h.index, i + 1 < heads.length ? heads[i + 1].index : undefined)
      const unitsPart = seg.slice(seg.indexOf('units: ['), seg.indexOf('exercises:'))
      const exPart = seg.slice(seg.indexOf('exercises:'))
      const ids = (part) => [...part.matchAll(/^ {8}id: '([^']+)'/gm)].map((m) => m[1])
      nodes.push({ id: h[1], units: ids(unitsPart), exercises: ids(exPart) })
    })
  }
  return nodes
}

function seedState() {
  const nodes = parseNodes()
  const progress = {}
  const iso = new Date().toISOString()
  nodes.slice(0, 18).forEach((n, i) => {
    const base = { openedAt: iso, unitsRead: [], writings: {}, drafts: {}, note: '', path: { index: 0, done: [], updatedAt: null } }
    if (i % 3 === 0) {
      base.unitsRead = [...n.units]
      for (const e of n.exercises) base.writings[e] = { text: 'seeded writing for benchmark', words: 20, savedAt: iso }
      base.note = 'seeded synthesis note for the benchmark seed'
    } else if (i % 3 === 1) {
      base.unitsRead = [...n.units]
      if (n.exercises[0]) base.writings[n.exercises[0]] = { text: 'seeded writing', words: 20, savedAt: iso }
    }
    progress[n.id] = base
  })
  return {
    version: 2, createdAt: iso, streak: { current: 3, best: 3, lastDay: dayKey() },
    nodes: progress,
    synapses: nodes.length > 1 ? [{ id: 's_seed', from: nodes[0].id, to: nodes[1].id, why: 'seed', createdAt: iso }] : [],
    contributions: [], cardsSeen: [],
    feed: { day: dayKey(), cardsSeenToday: 0, todayCardIds: [], refillsToday: 0 },
    constellation: [],
    settings: { introSeen: true, themeFilter: null, reducedMotion: false, palette: 'slate' },
  }
}

const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0 }

function frameStats(page, data) {
  const deltas = []
  for (let i = 1; i < data.frames.length; i++) deltas.push(data.frames[i] - data.frames[i - 1])
  if (!deltas.length) return { frames: 0 }
  const sorted = [...deltas].sort((a, b) => a - b)
  const mean = deltas.reduce((s, v) => s + v, 0) / deltas.length
  return {
    frames: deltas.length,
    meanMs: +mean.toFixed(2),
    fps: +Math.round(1000 / mean),
    p95Ms: +sorted[Math.floor(sorted.length * 0.95)].toFixed(2),
    maxMs: +sorted[sorted.length - 1].toFixed(2),
    jankOver25: deltas.filter((v) => v > 25).length,
    jankOver50: deltas.filter((v) => v > 50).length,
    longtasks: data.longtasks.length,
    maxLongtaskMs: data.longtasks.length ? +Math.max(...data.longtasks.map((t) => t.dur)).toFixed(1) : 0,
  }
}

const PERF_KEYS = ['TaskDuration', 'ScriptDuration', 'RecalculateStylesDuration', 'LayoutDuration']

async function main() {
  fs.mkdirSync(SHOTS, { recursive: true })
  const seed = seedState()
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
  })
  const out = { label: SHOT_PREFIX, viewport: VIEW, errors: [] }
  try {
    const ctx = await browser.newContext({ viewport: VIEW })
    const page = await ctx.newPage()
    page.on('pageerror', (e) => out.errors.push(String(e).slice(0, 200)))
    page.on('console', (m) => { if (m.type() === 'error') out.errors.push(m.text().slice(0, 200)) })
    const cdp = await ctx.newCDPSession(page)
    await cdp.send('Performance.enable')
    const perfNow = async () => {
      const { metrics } = await cdp.send('Performance.getMetrics')
      return Object.fromEntries(metrics.map((m) => [m.name, m.value]))
    }
    const perfDelta = (a, b) => {
      const d = {}
      for (const k of PERF_KEYS) d[k.replace('Duration', 'Ms')] = +(((b[k] || 0) - (a[k] || 0)) * 1000).toFixed(1)
      return d
    }
    const throttle = (rate) => cdp.send('Emulation.setCPUThrottlingRate', { rate })

    await page.addInitScript((s) => {
      try { localStorage.setItem('hivemind.v1', JSON.stringify(s)) } catch (e) {}
      window.__frames = []
      window.__longtasks = []
      const loop = (t) => { window.__frames.push(t); if (window.__frames.length > 6000) window.__frames.splice(0, 2000); requestAnimationFrame(loop) }
      requestAnimationFrame(loop)
      try {
        const po = new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__longtasks.push({ start: e.startTime, dur: e.duration }) })
        po.observe({ entryTypes: ['longtask'] })
      } catch (e) {}
    }, seed)

    const resetFrames = () => page.evaluate(() => { window.__frames.length = 0; window.__longtasks.length = 0 })
    const getFrames = () => page.evaluate(() => ({ frames: window.__frames.slice(), longtasks: window.__longtasks.slice() }))
    const shot = (n) => page.screenshot({ path: path.join(SHOTS, `${SHOT_PREFIX}-${n}.png`) })

    async function pan() {
      await page.mouse.move(CENTER.x, CENTER.y)
      await page.mouse.down()
      for (let i = 1; i <= 24; i++) {
        await page.mouse.move(CENTER.x - 260 * (i / 24), CENTER.y - 110 * (i / 24))
        await page.waitForTimeout(16)
      }
      await page.mouse.up()
      await page.waitForTimeout(200)
    }
    async function fit() {
      await page.click('button[aria-label="Fit to view"]')
      await page.waitForTimeout(500)
    }
    // Runs fn under 4x CPU throttle; returns frame stats + CDP CPU deltas.
    async function throttled(fn) {
      await throttle(4)
      const before = await perfNow()
      await resetFrames()
      const t0 = Date.now()
      await fn()
      await page.waitForTimeout(150)
      const data = await getFrames()
      const after = await perfNow()
      await throttle(1)
      return { wallMs: Date.now() - t0, ...frameStats(page, data), cpu: perfDelta(before, after) }
    }
    // Forced repaint: shift viewBox a hair, then time a screenshot (full raster).
    async function repaintMs(reps = 5) {
      const times = []
      for (let i = 0; i < reps; i++) {
        await page.evaluate((i) => {
          const svg = document.querySelector('.brainmap__svg')
          const [x, y, w, h] = svg.getAttribute('viewBox').split(/\s+/).map(Number)
          svg.setAttribute('viewBox', `${x + (i % 2 ? 1.3 : -1.3)} ${y} ${w} ${h}`)
        }, i)
        const s = Date.now()
        await page.screenshot()
        times.push(Date.now() - s)
      }
      await fit().catch(() => {})
      return { medianMs: median(times), reps: times }
    }

    const t0 = Date.now()
    await page.goto(URL, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.brainmap__svg', { state: 'attached', timeout: 15000 })
    await page.waitForFunction(() => document.querySelectorAll('.cell').length > 0, null, { timeout: 15000 }).catch(() => {})
    await page.waitForTimeout(400)
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
    out.mountMs = Date.now() - t0

    out.static = await page.evaluate(() => {
      const svg = document.querySelector('.brainmap__svg')
      const q = (s) => document.querySelectorAll(s).length
      return {
        cells: q('.cell'),
        nodeCells: q('.cell--node'),
        svgElements: svg ? svg.querySelectorAll('*').length : 0,
        paths: svg ? svg.querySelectorAll('path').length : 0,
        texts: svg ? svg.querySelectorAll('text').length : 0,
        titles: svg ? svg.querySelectorAll('title').length : 0,
        clipPaths: svg ? svg.querySelectorAll('clipPath').length : 0,
        clipRefs: svg ? [...svg.querySelectorAll('*')].filter((e) => (e.getAttribute('clip-path') || '').includes('url(')).length : 0,
        rects: svg ? svg.querySelectorAll('rect').length : 0,
        docNodes: document.getElementsByTagName('*').length,
        svgHTMLKB: svg ? +(svg.outerHTML.length / 1024).toFixed(1) : 0,
      }
    })
    await shot('home')
    out.repaintHome = await repaintMs()

    out.panHome4x = await throttled(pan)
    await fit()

    await page.mouse.dblclick(CENTER.x, CENTER.y)
    await page.waitForTimeout(500)
    out.labelsAtZoom = await page.evaluate(() => document.querySelectorAll('.celllabel').length)
    await shot('zoomed')
    out.repaintZoomed = await repaintMs()
    // repaintMs ends with fit(); zoom back in for the labelled pan
    await page.mouse.dblclick(CENTER.x, CENTER.y)
    await page.waitForTimeout(500)
    out.panZoomedLabels4x = await throttled(pan)
    await fit()

    out.wheelZoom4x = await throttled(async () => {
      await page.mouse.move(CENTER.x, CENTER.y)
      for (let i = 0; i < 5; i++) { await page.mouse.wheel(0, -500); await page.waitForTimeout(90) }
      await page.waitForTimeout(300)
    })
    await fit()

    out.filterTravelIn4x = await throttled(async () => {
      await page.click('.rail__item')
      await page.waitForTimeout(900)
    })
    await shot('filtered')
    out.repaintFiltered = await repaintMs()
    out.filterTravelOut4x = await throttled(async () => {
      await page.click('.rail__all')
      await page.waitForTimeout(900)
    })

    const cellPt = await page.evaluate(() => {
      const els = [...document.querySelectorAll('.cell--node')]
      const el = els[Math.floor(els.length / 2)] || els[0]
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, label: el.getAttribute('aria-label') }
    })
    out.selectCellPoint = cellPt
    if (cellPt) {
      const before = await perfNow()
      const times = []
      for (let i = 0; i < 6; i++) {
        const s = Date.now()
        await page.mouse.click(cellPt.x, cellPt.y)
        await page.waitForSelector('.sheet', { timeout: 4000 })
        const openMs = Date.now() - s
        const s2 = Date.now()
        await page.keyboard.press('Escape')
        await page.waitForFunction(() => !document.querySelector('.sheet'), null, { timeout: 4000 })
        times.push({ openMs, closeMs: Date.now() - s2 })
        await page.waitForTimeout(120)
      }
      out.selectToggleCpu = perfDelta(before, await perfNow())
      out.selectToggle = times
      out.selectOpenMedianMs = median(times.map((t) => t.openMs))
      await shot('selected')
    }

    // Idle CPU over 2s (recorder rAF runs; app itself should be quiet)
    const idleBefore = await perfNow()
    await resetFrames()
    await page.waitForTimeout(2000)
    const idleData = await getFrames()
    out.idle2s = { ...frameStats(page, idleData), cpu: perfDelta(idleBefore, await perfNow()) }
  } finally {
    await browser.close()
  }
  const txt = JSON.stringify(out, null, 2)
  console.log(txt)
  if (OUT) fs.writeFileSync(OUT, txt)
}

main().catch((e) => { console.error(e); process.exit(1) })
