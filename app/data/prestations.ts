// Prestations : les 3 colonnes (« Trois façons de vous accompagner ») et la carte des prix.
// Utilisées sur l'accueil, la page Prestations et les pages locales. Textes repris des maquettes ;
// la maquette mobile raccourcit les intitulés et les descriptions de la carte (champs *Mobile).
import type { IconName } from '~/components/AppIcon.vue'
import type { PageKey } from './pages'

export interface Colonne {
  num: string
  icon: IconName
  /** largeur du trait de l'icône, comme dans la maquette */
  iconStroke: number
  /** titre en deux temps : « Le coaching » / « rénovation » (en italique) */
  titre: [string, string]
  description: string
  inclus: string
  page: PageKey
}

export const COLONNES: Colonne[] = [
  {
    num: '01', icon: 'star', iconStroke: 1.5,
    titre: ['Le coaching', 'rénovation'],
    description: 'Comprendre et développer son projet',
    inclus: 'Visite avant achat · workshop',
    page: 'prestaWorkshop',
  },
  {
    num: '02', icon: 'spark', iconStroke: 1.8,
    titre: ['Le dossier de', 'conception'],
    description: 'Savoir exactement quoi faire et comment',
    inclus: 'Dossier de conception · dépôts administratifs',
    page: 'prestaDossier',
  },
  {
    num: '03', icon: 'heart', iconStroke: 1.5,
    titre: ['L’accompagnement', 'chantier'],
    description: 'Ne pas rester seul face aux difficultés',
    inclus: 'Visites de chantier, à l’unité ou au forfait',
    page: 'prestaChantier',
  },
]

export interface Prix {
  /** « dès » devant le montant */
  des: boolean
  /** montant en euros ; absent = « sur devis » */
  montant?: number
  /** suffixe, ex. « / visite » */
  unite?: string
}

export interface LigneCarte {
  /** intitulé : [début, mot souligné] */
  nom: [string, string]
  nomMobile: [string, string]
  description: string
  descriptionMobile: string
  prix: Prix
  page: PageKey
}

export interface GroupeCarte {
  titre: string
  titreMobile: string
  lignes: LigneCarte[]
}

export const CARTE: GroupeCarte[] = [
  {
    titre: 'Avant d’acheter',
    titreMobile: 'Avant d’acheter',
    lignes: [{
      nom: ['La visite', 'avant achat'],
      nomMobile: ['Visite', 'avant achat'],
      description: 'Un avis d’architecte sur un bien immobilier, avant de faire une offre.',
      descriptionMobile: 'Un regard d’architecte pendant la visite.',
      prix: { des: true, montant: 150 },
      page: 'prestaVisite',
    }],
  },
  {
    titre: 'Pour préparer le projet',
    titreMobile: 'Pour préparer',
    lignes: [
      {
        nom: ['Le workshop', 'rénovation'],
        nomMobile: ['Workshop', 'rénovation'],
        description: 'Une demi-journée ou une journée ensemble\u00A0: priorités, budget, planning.',
        descriptionMobile: '½ ou 1 journée de travail avec vous.',
        prix: { des: true, montant: 300 },
        page: 'prestaWorkshop',
      },
      {
        nom: ['Le dossier de', 'conception'],
        nomMobile: ['Dossier de', 'conception'],
        description: 'Plans, matériaux et liste d’achats, à suivre vous-même ou à faire chiffrer.',
        descriptionMobile: 'Complet, clair, exploitable par tous.',
        prix: { des: true, montant: 700 },
        page: 'prestaDossier',
      },
      {
        nom: ['Les dépôts', 'administratifs'],
        nomMobile: ['Dépôts', 'administratifs'],
        description: 'Déclaration préalable ou permis de construire, jusqu’à la réponse de la mairie.',
        descriptionMobile: 'Déclaration préalable, permis, autorisations.',
        prix: { des: false },
        page: 'prestaDepots',
      },
    ],
  },
  {
    titre: 'Pendant le chantier',
    titreMobile: 'Pendant le chantier',
    lignes: [{
      nom: ['L’accompagnement', 'chantier'],
      nomMobile: ['Accompagnement', 'chantier'],
      description: 'Le suivi des entreprises ou de vos propres travaux, à l’unité ou au forfait.',
      descriptionMobile: 'Suivi des entreprises ou aide sur vos travaux.',
      prix: { des: true, montant: 150, unite: 'visite' },
      page: 'prestaChantier',
    }],
  },
]

/** prix d'entrée d'une prestation, pour le JSON-LD Service (absent si « sur devis ») */
export function prixEntree(page: PageKey): number | undefined {
  for (const g of CARTE) for (const l of g.lignes) if (l.page === page) return l.prix.montant
  return undefined
}
