// Les 4 projets de Léa : une seule source pour la page Réalisations (cartes et filtre), la navigation
// « projet précédent / suivant » des fiches, et toute autre page qui cite un projet (pages locales, guides).
// Textes des cartes repris de la maquette Page-Projets ; chiffres repris des fiches Page-Projet-*.
// Le tableau .facts de chaque fiche reste écrit dans la fiche : sa formulation varie d'un projet à l'autre.
import type { ImageName } from '~/components/SiteImg.vue'
import { path, type PageKey } from './pages'
import { FOOTER_ARCHITECTE } from './navigation'

/** façons de travailler, pour le filtre de la page Réalisations */
export type Facon = 'auto' | 'ent' | '3d'

export const FILTRES: { id: Facon | 'all', label: string }[] = [
  { id: 'all', label: 'Tous les projets' },
  { id: 'auto', label: 'En auto-rénovation' },
  { id: 'ent', label: 'Avec une entreprise' },
  { id: '3d', label: 'Avec des vues 3D' },
]

export type ProjetKey = 'studio33' | 'nuitPrat' | 'houseVt' | 'garbin'

/** pages locales vers lesquelles une fiche projet renvoie (HANDOFF-SEO.md §5) */
export type VillePage = 'seoAix' | 'seoMarseille' | 'seoPennes'

export interface Projet {
  /** clé de la fiche dans app/data/pages.ts */
  page: ProjetKey & PageKey
  /** nom court : fil d'Ariane, navigation entre projets */
  nom: string
  /** ville affichée (« Marseille 8e » : arrondissement compris) */
  ville: string
  /** page locale de la ville */
  villePage: VillePage
  /** surface concernée, en m² */
  surface: number
  /** budget des travaux en euros ; null : non communiqué ou pas encore connu */
  budgetTravaux: number | null
  /** prix global de la prestation de Léa, en euros ; null : non publié (mission complète) */
  honoraires: number | null
  /** qui réalise les travaux */
  realisation: string
  /** l'accompagnement de Léa, en une ligne */
  accompagnement: string
  facons: Facon[]
  /** image principale : couverture de la fiche, carte, navigation, image de partage */
  image: ImageName
  /** carte .selb de la page Réalisations */
  carte: {
    alt: string
    /** surtitre « Ville · surface · mode » */
    kicker: string
    /** titre en deux temps, la seconde partie en italique (<em>) */
    titre: [string, string]
    description: string
    /** seconde ligne du tableau de la carte, après « Accompagnement » : le budget des travaux,
     *  qui réalise, ou le prix de la prestation */
    info: 'budget' | 'realisation' | 'honoraires'
  }
}

export interface Detail {
  terme: string
  valeur: string
}

export const PROJETS: Projet[] = [
  {
    page: 'studio33',
    nom: 'Studio 33',
    ville: 'Marseille',
    villePage: 'seoMarseille',
    surface: 33,
    budgetTravaux: 20000,
    honoraires: 4500,
    realisation: 'Auto-rénovation',
    accompagnement: 'Visite avant achat, conception, suivi de chantier ponctuel',
    facons: ['auto'],
    image: 'studio-33-marseille-sejour',
    carte: {
      alt: 'Le séjour du Studio 33 et sa cloison vitrée verte',
      kicker: 'Marseille · 33 m² · auto-rénovation',
      titre: ['Un studio lumineux, ', 'rénové en famille'],
      description: 'Conçu avec mon frère, puis rénové par lui-même et nos proches : un coin nuit sur estrade derrière une verrière verte, des rangements partout.',
      info: 'budget',
    },
  },
  {
    page: 'nuitPrat',
    nom: 'Nuit Prat',
    ville: 'Marseille 8e',
    villePage: 'seoMarseille',
    surface: 27,
    budgetTravaux: null,
    honoraires: null,
    realisation: 'Par une entreprise',
    accompagnement: 'Mission complète d’architecture',
    facons: ['ent', '3d'],
    image: 'nuit-prat-marseille-chambre-3d',
    carte: {
      alt: 'Vue 3D de la future chambre de Nuit Prat',
      kicker: 'Marseille 8e · 27 m² · chantier en cours',
      titre: ['La chambre et le bureau ', 'échangent leur place'],
      description: 'Une mission complète pour un bureau généreux, un coin nuit compact et un dressing optimisé, dans des teintes ivoire, terracotta et bois clair.',
      info: 'realisation',
    },
  },
  {
    page: 'houseVt',
    nom: 'House V.T.',
    ville: 'Aix-en-Provence',
    villePage: 'seoAix',
    surface: 7,
    budgetTravaux: 1100,
    honoraires: 400,
    realisation: 'Auto-rénovation',
    accompagnement: 'Visite avec relevé, 5 scénarios en 3D',
    facons: ['auto', '3d'],
    image: 'house-vt-aix-collage-ambiance',
    carte: {
      alt: 'Collage d’ambiance du projet House V.T.',
      kicker: 'Aix-en-Provence · 7 m² · auto-rénovation',
      titre: ['La cheminée et l’escalier ', 'mis en valeur'],
      description: 'Cinq scénarios en 3D pour éclaircir un coin sombre, créer de généreux rangements et révéler la cheminée, dans l’esprit méditerranéen de la maison.',
      info: 'budget',
    },
  },
  {
    page: 'garbin',
    nom: 'Dressing Le Garbin',
    ville: 'Calas',
    villePage: 'seoPennes',
    surface: 3,
    budgetTravaux: null,
    honoraires: 300,
    realisation: 'Par une entreprise générale',
    accompagnement: 'Visite conseil, 3 scénarios en 3D',
    facons: ['ent', '3d'],
    image: 'le-garbin-calas-scenario-b-3d',
    carte: {
      alt: 'Vue 3D d’un scénario du dressing Le Garbin',
      kicker: 'Calas · 3 m² · visite conseil',
      titre: ['Un placard devient ', 'dressing'],
      description: 'Trois scénarios en 3D pour intégrer un placard du couloir à la chambre parentale, au cœur d’une rénovation complète.',
      info: 'honoraires',
    },
  },
]

/** un projet par sa clé */
export function projet(key: ProjetKey): Projet {
  const p = PROJETS.find(x => x.page === key)
  if (!p) throw new Error(`Projet inconnu : ${key}`)
  return p
}

/** projets voisins dans l'ordre de la page Réalisations, en boucle (navigation .pnav des fiches) */
export function voisins(key: ProjetKey): { precedent: Projet, suivant: Projet } {
  const i = PROJETS.findIndex(x => x.page === key)
  const n = PROJETS.length
  return { precedent: PROJETS[(i - 1 + n) % n]!, suivant: PROJETS[(i + 1) % n]! }
}

/** lignes de la carte .selb de la page Réalisations */
export function detailsCarte(p: Projet): Detail[] {
  const info: Record<Projet['carte']['info'], Detail> = {
    budget: { terme: 'Budget travaux', valeur: montant(p.budgetTravaux) },
    realisation: { terme: 'Réalisation', valeur: p.realisation },
    honoraires: { terme: 'Prestation', valeur: montant(p.honoraires) },
  }
  return [{ terme: 'Accompagnement', valeur: p.accompagnement }, info[p.carte.info]]
}

/** montant en euros, ou « Non communiqué » (budget ou prix non publié) */
export function montant(n: number | null): string {
  return n === null ? 'Non communiqué' : euros(n)
}

/** lien vers la page locale de la ville du projet, libellé repris de la ligne « Architecte » du footer */
export function lienVille(p: Projet): { to: string, label: string } {
  const to = path(p.villePage)
  const item = FOOTER_ARCHITECTE.find(x => x.to === to)
  if (!item) throw new Error(`Page locale absente du footer : ${p.villePage}`)
  return { to, label: item.label }
}

/** montant en euros, espaces insécables (« 4 500 € ») */
export function euros(n: number): string {
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u00A0€`
}
