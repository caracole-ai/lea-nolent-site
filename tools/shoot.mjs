// Capture d'écran d'une page (maquette ou site) pour comparer les deux.
//
// Usage : node tools/shoot.mjs <url> <fichier.png> [--width=1440] [--height=900] [--full]
//                              [--selector=#formules] [--wait=600] [--scroll] [--hide=header]
//   --full      page entière
//   --selector  seulement cet élément (le premier trouvé)
//   --scroll    fait défiler la page avant la capture (images en lazy-loading, animations d'entrée)
//   --hide      masque ces éléments (ex. le header collant qui recouvre le haut d'une section)
//
// Exemples :
//   node tools/shoot.mjs http://127.0.0.1:4401/C-Pervenche.dc.html /tmp/m.png --selector=#formules
//   node tools/shoot.mjs http://localhost:3100/ /tmp/s.png --selector=#formules
import { chromium } from 'playwright'

const [url, out, ...rest] = process.argv.slice(2)
if (!url || !out) {
  console.error('Usage : node tools/shoot.mjs <url> <fichier.png> [--width=1440] [--height=900] [--full] [--selector=…] [--wait=600] [--scroll]')
  process.exit(1)
}
const opt = Object.fromEntries(rest.map((a) => {
  const [k, v] = a.replace(/^--/, '').split('=')
  return [k, v ?? true]
}))
const width = Number(opt.width ?? 1440)
const height = Number(opt.height ?? 900)

// Google Chrome installé : le « headless shell » de Playwright n'aboutit pas sur les maquettes
// (fusions de calques et flous sur de grandes surfaces)
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
if (opt.scroll) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise(r => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
}
await page.waitForTimeout(Number(opt.wait ?? 600))
if (opt.hide) {
  await page.addStyleTag({ content: `${opt.hide}{visibility:hidden !important}` })
}
if (opt.selector) {
  // la fenêtre prend la hauteur de l'élément, qui est amené en haut : capture sans pleine page
  // (la capture pleine page des maquettes, très hautes et animées, n'aboutit pas)
  const size = await page.evaluate((sel) => {
    const el = document.querySelector(sel)
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { width: r.width, height: r.height }
  }, String(opt.selector))
  if (!size) throw new Error(`Aucun élément pour ${opt.selector}`)
  await page.setViewportSize({ width, height: Math.min(Math.ceil(size.height), 6000) })
  // marge en bas de page : un élément proche de la fin doit pouvoir remonter en haut de la fenêtre
  await page.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<div style="height:6000px"></div>'))
  const box = await page.evaluate((sel) => {
    const el = document.querySelector(sel)
    el.scrollIntoView({ block: 'start', behavior: 'instant' })
    const r = el.getBoundingClientRect()
    return { x: r.left, y: r.top, width: r.width, height: r.height }
  }, String(opt.selector))
  await page.waitForTimeout(500)
  await page.screenshot({ path: out, clip: { ...box, height: Math.min(box.height, 6000) } })
} else {
  await page.screenshot({ path: out, fullPage: Boolean(opt.full) })
}
const h = await page.evaluate(() => document.documentElement.scrollHeight)
console.log(`${out} · ${width}px · hauteur de page ${h}px`)
await browser.close()
