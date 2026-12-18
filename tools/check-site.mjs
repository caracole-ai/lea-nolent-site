// Recette du site (HANDOFF-SEO.md §8), sur un site servi (dev ou génération statique).
//
// Usage : node tools/check-site.mjs <url du site> [--browser]
//   sans --browser : HTML servi seulement (statut, <title>, description, h1, canonique, Open Graph,
//                    JSON-LD, liens « # », crochets à compléter)
//   --browser      : en plus, dans Chrome à 390 px et 1440 px : débordement horizontal, erreurs console
import { readFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const base = process.argv[2]?.replace(/\/$/, '')
if (!base) {
  console.error('Usage : node tools/check-site.mjs <url du site> [--browser]')
  process.exit(1)
}
const withBrowser = process.argv.includes('--browser')

// chemins du registre des pages (lu tel quel : pas de transpilation TypeScript ici)
const registry = await readFile(join(root, 'app', 'data', 'pages.ts'), 'utf8')
const entries = [...registry.matchAll(/^  (\w+): \{\n    path: '([^']+)'/gm)].map(m => ({ key: m[1], path: m[2] }))
// pages hors ligne (PAGES_HORS_LIGNE) : elles doivent répondre 404, et rien d'autre n'y est contrôlé
const offline = (registry.match(/PAGES_HORS_LIGNE[^=]*= \[([^\]]*)\]/)?.[1].match(/\w+/g)) ?? []
const paths = entries.filter(e => !offline.includes(e.key)).map(e => e.path)

const problems = []
for (const e of entries.filter(e => offline.includes(e.key))) {
  const res = await fetch(base + e.path)
  if (res.status !== 404) problems.push(`${e.path.padEnd(52)} page hors ligne, mais servie (statut ${res.status})`)
}
const seen = { title: new Map(), description: new Map() }
const pick = (html, re) => (html.match(re) || [])[1]

for (const p of paths) {
  const res = await fetch(base + p)
  const html = await res.text()
  const where = p.padEnd(52)
  if (res.status !== 200) { problems.push(`${where} statut ${res.status}`); continue }
  const title = pick(html, /<title>([^<]*)<\/title>/)
  const desc = pick(html, /<meta name="description" content="([^"]*)"/)
  const canon = pick(html, /<link rel="canonical" href="([^"]*)"/)
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  if (!title) problems.push(`${where} <title> absent`)
  if (!desc) problems.push(`${where} meta description absente`)
  for (const [k, v] of [['title', title], ['description', desc]]) {
    if (!v) continue
    if (seen[k].has(v)) problems.push(`${where} ${k} identique à ${seen[k].get(v)}`)
    seen[k].set(v, p)
  }
  if (h1 !== 1) problems.push(`${where} ${h1} balises h1`)
  if (!canon || !canon.endsWith(p)) problems.push(`${where} canonique incorrecte (${canon})`)
  for (const og of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']) {
    if (!html.includes(`property="${og}"`)) problems.push(`${where} ${og} absent`)
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]) } catch { problems.push(`${where} JSON-LD invalide`) }
  }
  if (/href="#"/.test(html)) problems.push(`${where} lien href="#"`)
  const crochets = html.match(/\[(à compléter|à confirmer|à préciser|à venir|à valider)\]/g)
  if (crochets) problems.push(`${where} ${crochets.length} mention(s) entre crochets (${[...new Set(crochets)].join(', ')})`)
  if (/localhost|DOMAINE\.fr/.test(html.replace(base, ''))) problems.push(`${where} adresse locale ou provisoire dans le HTML`)
}

for (const f of ['/sitemap.xml', '/robots.txt', '/llms.txt']) {
  const res = await fetch(base + f)
  const text = await res.text()
  if (res.status !== 200) problems.push(`${f} statut ${res.status}`)
  else if (text.includes('DOMAINE.fr')) problems.push(`${f} contient encore DOMAINE.fr`)
}

if (withBrowser) {
  const { chromium } = await import('playwright')
  const browser = await chromium.launch({ channel: 'chrome' })
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors = []
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()) })
    page.on('pageerror', e => errors.push(e.message))
    for (const p of paths) {
      errors.length = 0
      await page.goto(base + p, { waitUntil: 'networkidle' })
      const sw = await page.evaluate(() => document.documentElement.scrollWidth)
      if (sw > width) problems.push(`${p.padEnd(52)} ${width} px : débordement horizontal (${sw} px)`)
      for (const e of errors) problems.push(`${p.padEnd(52)} ${width} px : console « ${e.slice(0, 140)} »`)
    }
    await page.close()
  }
  await browser.close()
}

console.log(`${paths.length} pages vérifiées sur ${base}${withBrowser ? ' (HTML + navigateur 390/1440)' : ' (HTML)'}`)
if (problems.length) {
  console.log(`${problems.length} point(s) :`)
  for (const p of problems) console.log('  - ' + p)
  process.exitCode = 1
} else {
  console.log('Aucun problème.')
}
