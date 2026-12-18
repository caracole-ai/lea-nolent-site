// Outil de contenu : fait le lien entre le dossier de Léa et le site.
// Le script constate (qu'est-ce qui a changé ?) et prépare (textes lisibles, photos converties) ;
// Claude rédige les pages, en suivant le skill .claude/skills/maj-contenu. Voir docs/CONTENU.md.
//
//   npm run contenu -- etat [--json]                 ce qui a changé depuis la dernière publication
//   npm run contenu -- diff "Projets/Studio 33"      ce qui a changé dans les textes de l'élément
//   npm run contenu -- lire "<fichier>"              texte d'un fichier (Word, RTF, ODT, txt, md)
//   npm run contenu -- apercus "Projets/Loft"        vignettes des photos, à regarder avant de les nommer
//   npm run contenu -- image "<fichier>" <nom> [--remplacer] [--doublon]   importe une photo dans le site
//   npm run contenu -- retirer-image <nom>           retire une photo importée
//   npm run contenu -- valider "Projets/Loft" [--page cle]     l'élément est intégré : enregistre son état
//   npm run contenu -- renommer "<ancien>" "<nouveau>"          suit un dossier renommé
//   npm run contenu -- oublier "Projets/Loft"        retire de l'état un élément supprimé du dossier
//   npm run contenu -- initialiser ["<chemin>"]      configure le dossier sur cette machine et le remplit ;
//                                                    sans chemin : « Mon contenu », dans le dossier du site
//   npm run contenu -- dossier                       affiche le chemin configuré
import { readFile, writeFile, mkdir, rm, cp, readdir, copyFile, stat } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { join, dirname, isAbsolute, relative, resolve, extname } from 'node:path'
import {
  APERCUS_DIR, DOSSIER_DEFAUT, IMAGES_PUBLIC_DIR, LOCAL_FILE, MODELE_DIR, PAGES_FILE, ROOT, RUBRIQUES, TEXTES_DIR, dossierLea,
} from './config.mjs'
import { comparer, ecrireEtat, empreinte, fichiersDe, genre, inventaire, lireEtat, lireTexte, nfc } from './fichiers.mjs'
import { NOM_VALIDE, imagesContenu, importer, retirer, vignette } from './images.mjs'

const run = promisify(execFile)
const [cmd, ...args] = process.argv.slice(2)
const option = nom => args.includes(`--${nom}`)
const valeur = (nom) => {
  const i = args.indexOf(`--${nom}`)
  return i >= 0 ? args[i + 1] : undefined
}
const positionnels = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1] === '--page'))

function exiger(n, usage) {
  if (positionnels.length < n) throw new Error(`Usage : npm run contenu -- ${usage}`)
}

/** élément désigné par « Rubrique/Dossier » ; dossier absolu sur cette machine */
async function element(cle) {
  const dossier = await dossierLea()
  return { cle: nfc(cle).replace(/\/+$/, ''), abs: join(dossier, nfc(cle)) }
}

/** copie des textes publiés : contenu/textes/<élément>/<fichier>.txt */
const copieTexte = (cle, rel) => join(TEXTES_DIR, cle, `${rel}.txt`)

async function existe(p) {
  try {
    await stat(p)
    return true
  }
  catch {
    return false
  }
}

const commandes = {
  async dossier() {
    console.log(await dossierLea())
  },

  async etat() {
    const dossier = await dossierLea()
    const r = comparer(await inventaire(dossier), await lireEtat())
    if (option('json')) {
      console.log(JSON.stringify({ dossier, ...r }, null, 2))
      return
    }
    const rien = !r.nouveaux.length && !r.modifies.length && !r.supprimes.length && !r.renommes.length
    console.log(`Dossier : ${dossier}`)
    if (rien) console.log('\nRien de nouveau depuis la dernière publication.')
    for (const n of r.nouveaux) {
      console.log(`\nNOUVEAU ${n.type} : ${n.element}`)
      for (const f of n.fichiers) console.log(`  + ${f}`)
    }
    for (const m of r.modifies) {
      console.log(`\nMODIFIÉ ${m.type} : ${m.element} (page ${m.page})`)
      for (const f of m.ajoutes) console.log(`  + ${f}`)
      for (const f of m.modifies) console.log(`  ~ ${f}`)
      for (const f of m.supprimes) console.log(`  - ${f}`)
    }
    for (const x of r.renommes) {
      const type = x.typeAvant === x.typeApres ? '' : ` (rubrique changée : ${x.typeAvant} → ${x.typeApres})`
      console.log(`\nRENOMMÉ ? « ${x.de} » → « ${x.vers} » (page ${x.page})${type}`)
    }
    for (const s of r.supprimes) console.log(`\nSUPPRIMÉ du dossier ${s.type} : ${s.element} (page ${s.page}, toujours en ligne)`)
    if (r.horsRubrique.length) {
      console.log(`\nHors des rubriques (${RUBRIQUES.map(x => x.dossier).join(', ')}) : non traité`)
      for (const h of r.horsRubrique) console.log(`  ? ${h}`)
    }
    if (r.nonPrisEnCharge.length) {
      console.log('\nFichiers non pris en charge (ni texte ni photo) :')
      for (const f of r.nonPrisEnCharge) console.log(`  ? ${f}`)
    }
  },

  async diff() {
    exiger(1, 'diff "<Rubrique/Dossier>"')
    const { cle, abs } = await element(positionnels[0])
    const etat = await lireEtat()
    const publie = etat.elements[cle]
    const presents = await existe(abs) ? await fichiersDe(abs) : []
    const rels = new Set([...presents.map(f => f.rel), ...Object.keys(publie?.fichiers ?? {})])
    for (const rel of [...rels].sort()) {
      if (genre(rel) !== 'texte') continue
      const f = presents.find(x => x.rel === rel)
      const avant = publie?.fichiers[rel] ? await readFile(copieTexte(cle, rel), 'utf8').catch(() => '') : ''
      const apres = f ? await lireTexte(f.abs) : ''
      if (apres === null) {
        console.log(`\n=== ${rel} : PDF, à relire en entier (Read)`)
        continue
      }
      if (avant === apres) continue
      const tmp = join(APERCUS_DIR, '.diff')
      await mkdir(tmp, { recursive: true })
      await writeFile(join(tmp, 'publie.txt'), avant)
      await writeFile(join(tmp, 'nouveau.txt'), apres)
      // --word-diff : un paragraphe est une seule ligne, on veut voir les mots changés
      const out = await run('git', ['diff', '--no-index', '--no-color', '--word-diff=plain', '-U2', 'publie.txt', 'nouveau.txt'], { cwd: tmp })
        .then(() => '', e => e.stdout)
      console.log(`\n=== ${rel}${!publie?.fichiers[rel] ? ' (nouveau)' : !f ? ' (supprimé)' : ''}`)
      console.log(out.split('\n').slice(4).join('\n'))
    }
  },

  async lire() {
    exiger(1, 'lire "<fichier>"')
    const p = positionnels[0]
    const abs = isAbsolute(p) ? p : join(await dossierLea(), nfc(p))
    const t = await lireTexte(abs)
    console.log(t ?? `PDF : le lire directement (outil Read) : ${abs}`)
  },

  async apercus() {
    exiger(1, 'apercus "<Rubrique/Dossier>"')
    const { cle, abs } = await element(positionnels[0])
    const dest = join(APERCUS_DIR, cle.replace(/[^\p{L}\p{N}]+/gu, '-'))
    await rm(dest, { recursive: true, force: true })
    await mkdir(dest, { recursive: true })
    let i = 0
    for (const f of await fichiersDe(abs)) {
      if (genre(f.rel) !== 'photo') continue
      i++
      const v = join(dest, `${String(i).padStart(2, '0')}.jpg`)
      await vignette(f.abs, v)
      console.log(`${v}  ←  ${f.rel}`)
    }
    if (!i) console.log('Aucune photo.')
  },

  async image() {
    exiger(2, 'image "<Rubrique/Dossier/fichier>" <nom-de-l-image> [--remplacer]')
    const [p, nom] = positionnels
    const dossier = await dossierLea()
    const abs = isAbsolute(p) ? p : join(dossier, nfc(p))
    const origine = isAbsolute(p) ? undefined : nfc(p)
    const e = await empreinte(abs)
    // même fichier déjà publié (autre projet, autre guide) : réutiliser son nom plutôt qu'en faire un doublon
    if (!option('doublon')) {
      const deja = new Set()
      for (const f of await readdir(IMAGES_PUBLIC_DIR)) {
        if (f.includes('.') && await empreinte(join(IMAGES_PUBLIC_DIR, f)) === e) deja.add(f.replace(/\.[^.]+$/, ''))
      }
      for (const el of Object.values((await lireEtat()).elements)) {
        for (const f of Object.values(el.fichiers)) if (f.empreinte === e && f.image) deja.add(f.image)
      }
      for (const [n, v] of Object.entries(await imagesContenu())) if (v.empreinte === e) deja.add(n)
      deja.delete(nom)
      if (deja.size) throw new Error(`Cette photo est déjà sur le site : ${[...deja].join(', ')}. Vérifier avec Léa que c'est la bonne ; si oui, utiliser ce nom dans la page sans réimporter (ou --doublon pour l'importer quand même).`)
    }
    const r = await importer(abs, nom, { remplacer: option('remplacer'), origine, empreinte: e })
    console.log(`${r.src} : ${r.width}×${r.height} (original ${r.avant}). Utiliser <SiteImg name="${nom}" …>.`)
  },

  async 'retirer-image'() {
    exiger(1, 'retirer-image <nom>')
    await retirer(positionnels[0])
    console.log(`Image « ${positionnels[0]} » retirée.`)
  },

  /** l'élément est intégré au site : on enregistre l'empreinte de ses fichiers et la copie de ses textes */
  async valider() {
    exiger(1, 'valider "<Rubrique/Dossier>" [--page cle]')
    const { cle, abs } = await element(positionnels[0])
    if (!(await existe(abs))) throw new Error(`« ${cle} » n'existe pas dans le dossier. Pour un élément supprimé : oublier ; pour un renommage : renommer.`)
    const rub = RUBRIQUES.find(r => cle.startsWith(r.dossier + '/'))
    if (!rub) throw new Error(`« ${cle} » n'est pas dans une rubrique (${RUBRIQUES.map(r => r.dossier).join(', ')}).`)
    const etat = await lireEtat()
    const avant = etat.elements[cle]
    const page = valeur('page') ?? avant?.page
    if (!page) throw new Error('Nouvel élément : préciser --page <clé de app/data/pages.ts>.')
    const registre = await readFile(PAGES_FILE, 'utf8')
    if (!new RegExp(`^  ${page}: \\{`, 'm').test(registre)) throw new Error(`Page « ${page} » absente de app/data/pages.ts : l'y déclarer d'abord.`)
    const images = await imagesContenu()
    const fichiers = {}
    await rm(join(TEXTES_DIR, cle), { recursive: true, force: true })
    for (const f of await fichiersDe(abs)) {
      const e = await empreinte(f.abs)
      const entree = { empreinte: e }
      if (genre(f.rel) === 'photo') {
        const importee = Object.entries(images).find(([, v]) => v.source === `${cle}/${f.rel}` && v.empreinte === e)?.[0]
        const deja = avant?.fichiers[f.rel]?.empreinte === e ? avant.fichiers[f.rel].image : undefined
        if (importee ?? deja) entree.image = importee ?? deja
      }
      if (genre(f.rel) === 'texte') {
        const t = await lireTexte(f.abs)
        if (t !== null) {
          await mkdir(dirname(copieTexte(cle, f.rel)), { recursive: true })
          await writeFile(copieTexte(cle, f.rel), t)
        }
      }
      fichiers[f.rel] = entree
    }
    etat.elements[cle] = { type: rub.type, page, fichiers }
    await ecrireEtat(etat)
    const sansImage = Object.entries(fichiers).filter(([rel, f]) => genre(rel) === 'photo' && !f.image).map(([rel]) => rel)
    console.log(`« ${cle} » enregistré (page ${page}, ${Object.keys(fichiers).length} fichiers).`)
    if (sansImage.length) console.log(`Photos non utilisées sur le site : ${sansImage.join(', ')}`)
  },

  async renommer() {
    exiger(2, 'renommer "<ancien>" "<nouveau>"')
    const [de, vers] = positionnels.map(x => nfc(x).replace(/\/+$/, ''))
    const etat = await lireEtat()
    if (!etat.elements[de]) throw new Error(`« ${de} » absent de l'état.`)
    if (etat.elements[vers]) throw new Error(`« ${vers} » existe déjà dans l'état.`)
    etat.elements[vers] = etat.elements[de]
    delete etat.elements[de]
    if (await existe(join(TEXTES_DIR, de))) {
      await mkdir(dirname(join(TEXTES_DIR, vers)), { recursive: true })
      await cp(join(TEXTES_DIR, de), join(TEXTES_DIR, vers), { recursive: true })
      await rm(join(TEXTES_DIR, de), { recursive: true })
    }
    const images = await imagesContenu()
    if (Object.values(images).some(v => v.source?.startsWith(de + '/'))) {
      console.log('Note : des images importées citent encore l\'ancien chemin dans contenu/images.json (sans effet sur le site).')
    }
    await ecrireEtat(etat)
    console.log(`État : « ${de} » suit désormais « ${vers} ». Lancer etat pour voir les autres changements.`)
  },

  async oublier() {
    exiger(1, 'oublier "<Rubrique/Dossier>"')
    const cle = nfc(positionnels[0]).replace(/\/+$/, '')
    const etat = await lireEtat()
    if (!etat.elements[cle]) throw new Error(`« ${cle} » absent de l'état.`)
    delete etat.elements[cle]
    await rm(join(TEXTES_DIR, cle), { recursive: true, force: true })
    await ecrireEtat(etat)
    console.log(`« ${cle} » retiré de l'état. La page n'est pas touchée par cette commande.`)
  },

  /**
   * Configure le dossier sur cette machine, puis le remplit à partir du dépôt : LISEZ-MOI, modèles,
   * rubriques, et chaque élément publié (textes depuis contenu/textes, photos depuis public/images).
   * N'écrase jamais un fichier existant.
   */
  async initialiser() {
    const dossier = positionnels[0] ? resolve(positionnels[0]) : join(ROOT, DOSSIER_DEFAUT)
    // dans le dossier du site, un seul nom est permis : celui que git ignore
    const dansLeSite = relative(ROOT, dossier)
    const interne = !dansLeSite.startsWith('..') && !isAbsolute(dansLeSite)
    if (interne && dansLeSite !== DOSSIER_DEFAUT) {
      throw new Error(`Dans le dossier du site, le dossier de contenu s'appelle « ${DOSSIER_DEFAUT} » : lancer \`npm run contenu -- initialiser\` sans chemin.`)
    }
    await mkdir(dossier, { recursive: true })
    // chemin relatif pour le dossier par défaut : le dossier du site peut être déplacé
    await writeFile(LOCAL_FILE, JSON.stringify({ dossier: interne ? dansLeSite : dossier }, null, 2) + '\n')
    let crees = 0
    async function poser(cible, ecrire) {
      if (await existe(cible)) return
      await mkdir(dirname(cible), { recursive: true })
      await ecrire(cible)
      crees++
    }
    async function copierArbre(src, dest) {
      for (const e of await readdir(src, { withFileTypes: true })) {
        if (e.name === '.DS_Store') continue
        if (e.isDirectory()) await copierArbre(join(src, e.name), join(dest, e.name))
        else await poser(join(dest, e.name), c => copyFile(join(src, e.name), c))
      }
    }
    await copierArbre(MODELE_DIR, dossier)
    for (const r of RUBRIQUES) await mkdir(join(dossier, r.dossier), { recursive: true })

    const publics = await readdir(IMAGES_PUBLIC_DIR)
    const etat = await lireEtat()
    const manquants = []
    for (const [cle, el] of Object.entries(etat.elements)) {
      for (const [rel, f] of Object.entries(el.fichiers)) {
        const cible = join(dossier, cle, rel)
        if (genre(rel) === 'texte' && ['.txt', '.md'].includes(extname(rel).toLowerCase())) {
          await poser(cible, c => copyFile(copieTexte(cle, rel), c))
        }
        else if (f.image) {
          const pub = publics.find(p => p.replace(/\.[^.]+$/, '') === f.image)
          if (pub && await empreinte(join(IMAGES_PUBLIC_DIR, pub)) === f.empreinte) await poser(cible, c => copyFile(join(IMAGES_PUBLIC_DIR, pub), c))
          else manquants.push(`${cle}/${rel}`)
        }
        else manquants.push(`${cle}/${rel}`)
      }
    }
    console.log(`Dossier configuré : ${dossier} (${LOCAL_FILE})`)
    console.log(`${crees} fichiers créés, les fichiers existants sont gardés.`)
    if (manquants.length) {
      console.log('Fichiers publiés impossibles à recréer depuis le dépôt (originaux restés sur une autre machine) :')
      for (const m of manquants) console.log(`  ? ${m}`)
    }
  },
}

try {
  if (!commandes[cmd]) {
    console.error(`Commandes : ${Object.keys(commandes).join(', ')}. Voir l'en-tête de tools/contenu/cli.mjs.`)
    process.exit(2)
  }
  await commandes[cmd]()
}
catch (e) {
  console.error(e.message)
  process.exit(1)
}
