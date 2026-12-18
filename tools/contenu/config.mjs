// Réglages de l'outil de contenu : le dossier de Léa, ses rubriques, ce qui compte comme texte ou photo.
// Seule source de ces règles : le skill (.claude/skills/maj-contenu), docs/CONTENU.md et le LISEZ-MOI
// du dossier (contenu/modele-dossier/) s'y réfèrent.
import { readFile } from 'node:fs/promises'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

/** dossier du dépôt qui garde la trace de ce qui est publié */
export const CONTENU_DIR = join(ROOT, 'contenu')
/** empreinte de chaque fichier du dossier de Léa, telle que publiée */
export const ETAT_FILE = join(CONTENU_DIR, 'etat.json')
/** copie des textes publiés, pour montrer à Claude ce qui a changé (commande diff) */
export const TEXTES_DIR = join(CONTENU_DIR, 'textes')
/** images importées depuis le dossier de Léa ; fusionnées dans app/data/images.json */
export const IMAGES_CONTENU_FILE = join(CONTENU_DIR, 'images.json')
export const IMAGES_SITE_FILE = join(ROOT, 'app', 'data', 'images.json')
export const IMAGES_PUBLIC_DIR = join(ROOT, 'public', 'images')
/** registre des pages : `valider --page` vérifie que la clé y est déclarée */
export const PAGES_FILE = join(ROOT, 'app', 'data', 'pages.ts')
/** gabarit du dossier de Léa : LISEZ-MOI et modèles, recopiés par `initialiser` */
export const MODELE_DIR = join(CONTENU_DIR, 'modele-dossier')
/** chemin du dossier de Léa sur sa machine ; propre à chaque machine, jamais versionné */
export const LOCAL_FILE = join(CONTENU_DIR, 'dossier.local.json')
/**
 * Le dossier de Léa par défaut : dans le dossier du site, pour qu'elle n'en ait qu'un à connaître.
 * Ignoré par git (.gitignore) : ses originaux ne partent pas sur GitHub, qui est public.
 */
export const DOSSIER_DEFAUT = 'Mon contenu'
/** vignettes à regarder avant de nommer les photos ; jetables */
export const APERCUS_DIR = join(ROOT, '.cache', 'contenu-apercus')

/**
 * Rubriques du dossier de Léa : le nom du dossier de premier niveau dit le type de page.
 * Comparaison sans accents ni casse (« temoignages » = « Témoignages »).
 */
export const RUBRIQUES = [
  { dossier: 'Projets', type: 'projet' },
  { dossier: 'Guides', type: 'guide' },
  { dossier: 'Témoignages', type: 'temoignage' },
]

/** extensions lues comme du texte, et comment les lire */
export const TEXTES = {
  '.txt': 'brut',
  '.md': 'brut',
  '.docx': 'document',
  '.doc': 'document',
  '.rtf': 'document',
  '.odt': 'document',
  '.pdf': 'pdf',
}

/** extensions de photos acceptées ; HEIC passe par sips (macOS seulement), sharp ne le décode pas ; GIF copié tel quel (animation) */
export const PHOTOS = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.tif', '.tiff', '.avif', '.gif']

/** fichiers et dossiers ignorés : système, verrous d'Office, modèles (« _Modèle projet ») */
export function ignore(nom) {
  return nom.startsWith('.') || nom.startsWith('~$') || nom.startsWith('_') || nom === 'Thumbs.db'
    || nom === 'desktop.ini' || nom.startsWith('Icon\r') || nom === 'LISEZ-MOI.txt'
}

/** photos publiées : plus grande largeur générée par SiteImg (WIDTHS), qualité JPEG */
export const PHOTO_MAX = 2400
export const PHOTO_QUALITE = 82

export function sansAccents(s) {
  return s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

export function rubrique(nomDossier) {
  return RUBRIQUES.find(r => sansAccents(r.dossier) === sansAccents(nomDossier.normalize('NFC')))
}

/** chemin du dossier de Léa, ou erreur claire s'il n'est pas configuré sur cette machine */
export async function dossierLea() {
  let conf
  try {
    conf = JSON.parse(await readFile(LOCAL_FILE, 'utf8'))
  }
  catch {
    throw new Error(`Dossier de contenu non configuré sur cette machine : lancer \`npm run contenu -- initialiser\` (crée ${LOCAL_FILE}, et le dossier « ${DOSSIER_DEFAUT} » dans celui du site).`)
  }
  if (!conf.dossier) throw new Error(`${LOCAL_FILE} : clé « dossier » manquante.`)
  // relatif au dossier du site (le dossier par défaut), ou absolu (un dossier ailleurs sur la machine)
  return resolve(ROOT, conf.dossier)
}
