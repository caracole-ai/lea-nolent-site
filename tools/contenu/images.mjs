// Photos du dossier de Léa : vignettes à regarder, puis import dans le site sous un nom parlant.
// L'import redresse la photo (orientation EXIF), la ramène à PHOTO_MAX px de large et retire les
// métadonnées, dont la position GPS : ce sont souvent des photos prises chez des clients.
import { readFile, writeFile, mkdir, rm, readdir, mkdtemp, copyFile } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { join, extname, basename } from 'node:path'
import { tmpdir } from 'node:os'
import sharp from 'sharp'
import { IMAGES_CONTENU_FILE, IMAGES_PUBLIC_DIR, IMAGES_SITE_FILE, PHOTO_MAX, PHOTO_QUALITE } from './config.mjs'

const run = promisify(execFile)

/** ouvre une photo avec sharp ; HEIC passe d'abord par sips (macOS), que sharp ne décode pas */
async function ouvrir(chemin) {
  const ext = extname(chemin).toLowerCase()
  if (ext === '.heic' || ext === '.heif') {
    if (process.platform !== 'darwin') throw new Error(`${basename(chemin)} : une photo HEIC (iPhone) ne se lit que sur Mac. L'exporter en JPEG, puis la remettre dans le dossier.`)
    const tmp = await mkdtemp(join(tmpdir(), 'contenu-heic-'))
    const jpg = join(tmp, basename(chemin, extname(chemin)) + '.jpg')
    await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '95', chemin, '--out', jpg])
    const buf = await readFile(jpg)
    await rm(tmp, { recursive: true, force: true })
    return sharp(buf)
  }
  return sharp(chemin)
}

/** vignette de 800 px, pour que Claude regarde la photo avant de la nommer et de la placer */
export async function vignette(source, cible) {
  const img = await ouvrir(source)
  await img.rotate().resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 70 }).toFile(cible)
}

async function lireJson(chemin) {
  try {
    return JSON.parse(await readFile(chemin, 'utf8'))
  }
  catch (e) {
    if (e.code === 'ENOENT') return {}
    throw e
  }
}

function trie(obj) {
  return Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b)))
}

export const NOM_VALIDE = /^[a-z0-9]+(-[a-z0-9]+)*$/

/**
 * Importe une photo dans public/images/<nom>.jpg (ou .png pour un plan ou un dessin en PNG),
 * l'inscrit dans contenu/images.json (source : le fichier de Léa) et dans app/data/images.json.
 */
export async function importer(source, nom, { remplacer = false, origine, empreinte }) {
  if (!NOM_VALIDE.test(nom)) throw new Error(`Nom d'image invalide : « ${nom} » (minuscules, chiffres et tirets : « loft-endoume-cuisine »).`)
  const site = await lireJson(IMAGES_SITE_FILE)
  const contenu = await lireJson(IMAGES_CONTENU_FILE)
  if (site[nom] && !remplacer) throw new Error(`L'image « ${nom} » existe déjà sur le site. Choisir un autre nom, ou --remplacer si c'est bien elle qu'il faut changer partout où elle paraît.`)

  await mkdir(IMAGES_PUBLIC_DIR, { recursive: true })
  if (extname(source).toLowerCase() === '.gif') return enregistrer(nom, await copierGif(source, nom), { site, contenu, origine, empreinte })

  const img = (await ouvrir(source)).rotate()
  const meta = await img.metadata()
  const png = extname(source).toLowerCase() === '.png'
  const ext = png ? '.png' : '.jpg'
  const pipeline = img.resize({ width: PHOTO_MAX, withoutEnlargement: true })
  await nettoyer(nom, ext)
  const cible = join(IMAGES_PUBLIC_DIR, nom + ext)
  const info = png
    ? await pipeline.png({ compressionLevel: 9 }).toFile(cible)
    : await pipeline.flatten({ background: '#ffffff' }).jpeg({ quality: PHOTO_QUALITE, mozjpeg: true }).toFile(cible)
  const entree = { src: `/images/${nom}${ext}`, width: info.width, height: info.height }
  return { ...(await enregistrer(nom, entree, { site, contenu, origine, empreinte })), avant: `${meta.width}×${meta.height}` }
}

/** un ancien fichier du même nom dans un autre format resterait sinon dans public/images sans registre */
async function nettoyer(nom, ext) {
  for (const f of await readdir(IMAGES_PUBLIC_DIR)) {
    if (basename(f, extname(f)) === nom && extname(f) !== ext) await rm(join(IMAGES_PUBLIC_DIR, f))
  }
}

/** GIF (plan animé) : copié tel quel, l'animation serait perdue à la conversion ; SiteImg l'affiche sans variantes */
async function copierGif(source, nom) {
  await nettoyer(nom, '.gif')
  await copyFile(source, join(IMAGES_PUBLIC_DIR, nom + '.gif'))
  const meta = await sharp(source, { animated: true }).metadata()
  return { src: `/images/${nom}.gif`, width: meta.width, height: meta.pageHeight ?? meta.height, ...(meta.pages > 1 ? { animated: true } : {}) }
}

async function enregistrer(nom, entree, { site, contenu, origine, empreinte }) {
  contenu[nom] = { ...entree, source: origine, empreinte }
  site[nom] = entree
  await writeFile(IMAGES_CONTENU_FILE, JSON.stringify(trie(contenu), null, 2) + '\n')
  await writeFile(IMAGES_SITE_FILE, JSON.stringify(trie(site), null, 2) + '\n')
  return { ...entree, avant: `${entree.width}×${entree.height}` }
}

/** retire une image importée : fichier, registre du contenu et registre du site */
export async function retirer(nom) {
  const site = await lireJson(IMAGES_SITE_FILE)
  const contenu = await lireJson(IMAGES_CONTENU_FILE)
  if (!contenu[nom]) throw new Error(`« ${nom} » ne vient pas du dossier de Léa (absente de contenu/images.json) : la retirer à la main si besoin.`)
  await rm(join(IMAGES_PUBLIC_DIR, basename(contenu[nom].src)), { force: true })
  delete contenu[nom]
  delete site[nom]
  await writeFile(IMAGES_CONTENU_FILE, JSON.stringify(trie(contenu), null, 2) + '\n')
  await writeFile(IMAGES_SITE_FILE, JSON.stringify(trie(site), null, 2) + '\n')
}

export async function imagesContenu() {
  return lireJson(IMAGES_CONTENU_FILE)
}
