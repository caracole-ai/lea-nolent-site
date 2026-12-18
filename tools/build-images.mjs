// Prépare les images du site à partir des images téléversées sur la maquette.
//
// Entrée  : maquettes/assets/<id>.<ext>   (récupérées depuis le canvas Claude Design)
//           tools/image-names.json         (id -> nom de fichier parlant)
//           contenu/images.json            (photos importées du dossier de Léa : npm run contenu -- image)
// Sortie  : public/images/<nom>.<ext>      (source unique, optimisée à la volée par @nuxt/image)
//           public/images/bg/<nom>.webp    (images posées en fond CSS, déjà compressées)
//           app/data/images.json           (dimensions de chaque image, pour width/height)
//
// Une image importée du dossier de Léa sous le nom d'une image de la maquette l'emporte sur elle :
// son fichier n'est pas écrasé par celui de la maquette.
//
// Usage : npm run images
import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises'
import { join, extname, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assetsDir = join(root, 'maquettes', 'assets')
const outDir = join(root, 'public', 'images')
const bgDir = join(outDir, 'bg')

// Images utilisées en fond CSS : largeur cible de la version WebP.
// Le grain est une tuile affichée à 520 px en répétition : 780 px suffisent (1,5x),
// et l'original est déjà en niveaux de gris. Le bruit se compresse mal : 230 Ko au lieu de 770.
const BACKGROUNDS = {
  'texture-grain': { width: 780, quality: 60, grayscale: true },
  'sejour-colore-banquette': { width: 2000, quality: 62 },
  'visite-avant-achat-salon-cheminee': { width: 1600, quality: 62 },
  'croquis-coupe-alcove': { width: 1200, quality: 70 },
  'studio-mezzanine-verriere': { width: 1600, quality: 62 },
  'studio-33-sejour-bureau-canape': { width: 1600, quality: 62 },
}

const names = JSON.parse(await readFile(join(root, 'tools', 'image-names.json'), 'utf8'))
const contenu = JSON.parse(await readFile(join(root, 'contenu', 'images.json'), 'utf8').catch((e) => {
  if (e.code === 'ENOENT') return '{}'
  throw e
}))
await mkdir(bgDir, { recursive: true })

const files = await readdir(assetsDir)
const manifest = {}
for (const [id, name] of Object.entries(names)) {
  const file = files.find(f => f.startsWith(id + '.'))
  if (!file) throw new Error(`Image manquante : ${id} (${name})`)
  if (contenu[name]) continue
  const ext = extname(file).toLowerCase()
  const src = join(assetsDir, file)
  await copyFile(src, join(outDir, name + ext))
  const meta = await sharp(src, { animated: true }).metadata()
  const height = meta.pageHeight ?? meta.height
  manifest[name] = {
    src: `/images/${name}${ext}`,
    width: meta.width,
    height,
    ...(meta.pages > 1 ? { animated: true } : {}),
  }
  const bg = BACKGROUNDS[name]
  if (bg) {
    let pipeline = sharp(src)
    if (bg.width && meta.width > bg.width) pipeline = pipeline.resize({ width: bg.width })
    if (bg.grayscale) pipeline = pipeline.grayscale()
    await pipeline.webp({ quality: bg.quality }).toFile(join(bgDir, name + '.webp'))
  }
}

for (const [name, { source, empreinte, ...entree }] of Object.entries(contenu)) manifest[name] = entree

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
await mkdir(join(root, 'app', 'data'), { recursive: true })
await writeFile(join(root, 'app', 'data', 'images.json'), JSON.stringify(sorted, null, 2) + '\n')
console.log(`${Object.keys(sorted).length} images, ${Object.keys(BACKGROUNDS).length} fonds WebP`)
