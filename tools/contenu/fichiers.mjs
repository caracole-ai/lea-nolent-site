// Lecture du dossier de Léa : parcours, empreintes, extraction du texte, état publié.
import { createHash } from 'node:crypto'
import { readFile, readdir, writeFile, mkdir, stat } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { join, extname, dirname } from 'node:path'
import { ETAT_FILE, PHOTOS, TEXTES, ignore, rubrique } from './config.mjs'
import { texteDocument } from './documents.mjs'

const run = promisify(execFile)

/** les noms venus du Finder sont en NFD : tout est ramené en NFC pour comparer */
export const nfc = s => s.normalize('NFC')

export function genre(fichier) {
  const ext = extname(fichier).toLowerCase()
  if (ext in TEXTES) return 'texte'
  if (PHOTOS.includes(ext)) return 'photo'
  return 'autre'
}

export async function empreinte(chemin) {
  return createHash('sha1').update(await readFile(chemin)).digest('hex')
}

async function existe(chemin) {
  try {
    await stat(chemin)
    return true
  }
  catch {
    return false
  }
}

/** fichiers d'un élément, chemins relatifs à l'élément, triés */
export async function fichiersDe(dossierElement) {
  const out = []
  async function walk(abs, rel) {
    for (const e of await readdir(abs, { withFileTypes: true })) {
      if (ignore(e.name)) continue
      const r = rel ? `${rel}/${nfc(e.name)}` : nfc(e.name)
      if (e.isDirectory()) await walk(join(abs, e.name), r)
      else if (e.isFile()) out.push({ rel: r, abs: join(abs, e.name) })
    }
  }
  await walk(dossierElement, '')
  return out.sort((a, b) => a.rel.localeCompare(b.rel, 'fr'))
}

/**
 * Inventaire du dossier de Léa : les éléments (un sous-dossier d'une rubrique = une page),
 * et ce qui n'est pas à sa place.
 */
export async function inventaire(dossier) {
  if (!(await existe(dossier))) throw new Error(`Dossier introuvable : ${dossier}`)
  const elements = {}
  const horsRubrique = []
  for (const e of await readdir(dossier, { withFileTypes: true })) {
    if (ignore(e.name)) continue
    const nom = nfc(e.name)
    const r = e.isDirectory() ? rubrique(nom) : undefined
    if (!r) {
      horsRubrique.push(nom + (e.isDirectory() ? '/' : ''))
      continue
    }
    for (const s of await readdir(join(dossier, e.name), { withFileTypes: true })) {
      if (ignore(s.name)) continue
      const sNom = nfc(s.name)
      if (!s.isDirectory()) {
        horsRubrique.push(`${nom}/${sNom}`)
        continue
      }
      const abs = join(dossier, e.name, s.name)
      const fichiers = {}
      for (const f of await fichiersDe(abs)) fichiers[f.rel] = { abs: f.abs, empreinte: await empreinte(f.abs), genre: genre(f.rel) }
      elements[`${r.dossier}/${sNom}`] = { type: r.type, abs, fichiers }
    }
  }
  return { elements, horsRubrique }
}

/** texte d'un fichier ; null pour un PDF (Claude le lit directement) */
export async function lireTexte(chemin) {
  const mode = TEXTES[extname(chemin).toLowerCase()]
  if (mode === 'brut') return readFile(chemin, 'utf8')
  if (mode === 'document') {
    // hors de macOS (Windows) : .docx et .odt lus directement, .doc et .rtf refusés avec un message clair
    if (process.platform !== 'darwin') return texteDocument(chemin, extname(chemin).toLowerCase())
    // textutil : outil de macOS, lit Word, RTF et OpenDocument
    const { stdout } = await run('textutil', ['-convert', 'txt', '-stdout', chemin], { maxBuffer: 32 * 1024 * 1024 })
    return stdout
  }
  return null
}

export async function lireEtat() {
  try {
    return JSON.parse(await readFile(ETAT_FILE, 'utf8'))
  }
  catch (e) {
    if (e.code === 'ENOENT') return { elements: {} }
    throw e
  }
}

export async function ecrireEtat(etat) {
  const elements = Object.fromEntries(Object.entries(etat.elements).sort(([a], [b]) => a.localeCompare(b, 'fr')))
  await mkdir(dirname(ETAT_FILE), { recursive: true })
  await writeFile(ETAT_FILE, JSON.stringify({ elements }, null, 2) + '\n')
}

/**
 * Compare le dossier de Léa à l'état publié.
 * Un élément absent de l'état est nouveau ; un élément de l'état absent du dossier est supprimé,
 * sauf s'il partage la moitié de ses fichiers avec un nouveau : c'est alors un renommage probable.
 */
export function comparer(inv, etat) {
  const nouveaux = []
  const modifies = []
  const supprimes = []
  for (const [cle, el] of Object.entries(inv.elements)) {
    const publie = etat.elements[cle]
    if (!publie) {
      nouveaux.push({ element: cle, type: el.type, fichiers: Object.keys(el.fichiers) })
      continue
    }
    const ajoutes = []
    const changes = []
    const retires = []
    for (const [rel, f] of Object.entries(el.fichiers)) {
      const p = publie.fichiers[rel]
      if (!p) ajoutes.push(rel)
      else if (p.empreinte !== f.empreinte) changes.push(p.image ? `${rel} (image du site : ${p.image})` : rel)
    }
    for (const [rel, p] of Object.entries(publie.fichiers)) {
      if (!el.fichiers[rel]) retires.push(p.image ? `${rel} (image du site : ${p.image})` : rel)
    }
    if (ajoutes.length || changes.length || retires.length) {
      modifies.push({ element: cle, type: el.type, page: publie.page, ajoutes, modifies: changes, supprimes: retires })
    }
  }
  const renommes = []
  for (const [cle, publie] of Object.entries(etat.elements)) {
    if (inv.elements[cle]) continue
    const empreintes = new Set(Object.values(publie.fichiers).map(f => f.empreinte))
    const cible = nouveaux.find((n) => {
      const fs = Object.values(inv.elements[n.element].fichiers)
      const communs = fs.filter(f => empreintes.has(f.empreinte)).length
      return communs > 0 && communs >= Math.max(fs.length, empreintes.size) / 2
    })
    if (cible) renommes.push({ de: cle, vers: cible.element, page: publie.page, typeAvant: publie.type, typeApres: cible.type })
    else supprimes.push({ element: cle, type: publie.type, page: publie.page })
  }
  const renommesVers = new Set(renommes.map(r => r.vers))
  const nonPrisEnCharge = []
  for (const [cle, el] of Object.entries(inv.elements)) {
    for (const [rel, f] of Object.entries(el.fichiers)) if (f.genre === 'autre') nonPrisEnCharge.push(`${cle}/${rel}`)
  }
  return {
    nouveaux: nouveaux.filter(n => !renommesVers.has(n.element)),
    modifies,
    supprimes,
    renommes,
    horsRubrique: inv.horsRubrique,
    nonPrisEnCharge,
  }
}
