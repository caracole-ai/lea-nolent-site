// Repère les règles CSS mortes des maquettes : aucun élément ne les porte, dans aucune maquette.
//
// Prérequis : le serveur des maquettes tourne (npm run maquettes) et
//             tools/.css-rules.json existe (python3 tools/build-css.py --rules).
// Usage     : node tools/css-dead.mjs <url du serveur des maquettes>
// Sortie    : tools/css-dead.json, lu par tools/build-css.py.
//
// Une règle est gardée si l'un des sélecteurs de sa liste, débarrassé de ses états
// (:hover, ::before…), trouve un élément dans au moins une maquette desktop, ou si toutes
// les classes qu'il exige apparaissent dans le balisage (classe d'état posée par script).
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const base = process.argv[2]
if (!base) throw new Error('Usage : node tools/css-dead.mjs <url du serveur des maquettes>')
const rules = JSON.parse(await readFile(join(root, 'tools', '.css-rules.json'), 'utf8'))
const pages = (await readdir(join(root, 'maquettes')))
  .filter(f => f.endsWith('.dc.html') && !/Mobile|XL|Hero-|Methode-|Presta-Q|Archive-/.test(f))

const STATES = /::?(hover|focus-visible|focus-within|focus|active|visited|before|after|marker|placeholder|selection|-webkit-[a-z-]+|-moz-[a-z-]+)(\([^)]*\))?/g
const split = sel => {
  const parts = []
  let depth = 0, cur = ''
  for (const ch of sel) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) { parts.push(cur.trim()); cur = '' } else cur += ch
  }
  parts.push(cur.trim())
  return parts.map(p => p.replace(STATES, '').trim() || '*')
}

let markup = ''
for (const p of pages) {
  // le balisage seul : la feuille de style de la maquette citerait toutes les classes
  markup += (await readFile(join(root, 'maquettes', p), 'utf8')).replace(/<style>[\s\S]*?<\/style>/g, '')
}
// une classe citée dans le balisage ou dans un script de maquette (classe d'état) garde la règle
const inMarkup = cls => new RegExp(`[\\s"'.]${cls}[\\s"']`).test(markup)

const alive = new Set()
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
for (const p of pages) {
  await page.goto(`${base}/${p}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  const hits = await page.evaluate((list) => list.map(sels => sels.some(s => {
    try { return !!document.querySelector(s) } catch { return true }
  })), rules.map(r => split(r.sel)))
  hits.forEach((h, i) => { if (h) alive.add(i) })
}
await browser.close()

// morte : aucun élément trouvé, et chaque variante du sélecteur exige une classe qui n'apparaît
// nulle part dans le balisage (ni posée par un script) ; le contenu de :not() est ignoré
const dead = rules.filter((r, i) => {
  if (alive.has(i)) return false
  return split(r.sel).every((part) => {
    const required = [...part.replace(/:not\([^)]*\)/g, '').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1])
    return required.some(c => !inMarkup(c))
  })
})
await writeFile(join(root, 'tools', 'css-dead.json'), JSON.stringify(dead.map(({ media, sel }) => ({ media, sel })), null, 1) + '\n')
console.log(`${dead.length} règles mortes sur ${rules.length}, ${pages.length} maquettes testées`)
for (const d of dead) console.log('  ', d.media ? d.media + ' ' : '', d.sel.slice(0, 110))
