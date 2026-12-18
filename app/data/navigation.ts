// Menus du header et du footer, d'après les maquettes.
// Sur l'accueil, la navigation principale mène aux sections de la page (maquette C-Pervenche) ;
// ailleurs, elle mène aux pages (maquettes Page-*).
import { enLigne, path, type PageKey } from './pages'

export interface NavItem {
  label: string
  to: string
  /** page dont ce lien est l'entrée : sert à marquer la page courante */
  page?: PageKey
  /** id de la section de l'accueil visée par ce lien */
  section?: string
}

/** Le lien « Témoignages » ne sort pas tant que la page est hors ligne (`PAGES_HORS_LIGNE`, pages.ts). */
const siTemoignages = (item: NavItem): NavItem[] => (enLigne('temoignages') ? [item] : [])

export const MAIN_NAV_HOME: NavItem[] = [
  { label: 'Qui suis-je', to: '#apropos', section: 'apropos' },
  // mène à la page Réalisations, mais s'allume au passage de la section #projets de l'accueil
  { label: 'Réalisations', to: path('realisations'), page: 'realisations', section: 'projets' },
  { label: 'Méthode', to: '#methode', section: 'methode' },
  { label: 'Prestations', to: '#prestations', section: 'prestations' },
  ...siTemoignages({ label: 'Témoignages', to: '#temoignages', section: 'temoignages' }),
  { label: 'Contact', to: '#contact', section: 'contact' },
]

export const MAIN_NAV: NavItem[] = [
  { label: 'Qui suis-je', to: path('quiSuisJe'), page: 'quiSuisJe' },
  { label: 'Réalisations', to: path('realisations'), page: 'realisations' },
  { label: 'Méthode', to: path('home', 'methode') },
  { label: 'Prestations', to: path('prestations'), page: 'prestations' },
  ...siTemoignages({ label: 'Témoignages', to: path('temoignages'), page: 'temoignages' }),
  { label: 'Contact', to: path('contact'), page: 'contact' },
]

// Colonne « Explorer » du footer. « Guides » est ajouté à la demande du handoff (HANDOFF-SEO.md §5).
export const FOOTER_EXPLORE_HOME: NavItem[] = [
  { label: 'Projets', to: path('realisations') },
  { label: 'Prestations', to: '#prestations' },
  { label: 'Méthode', to: '#methode' },
  ...siTemoignages({ label: 'Témoignages', to: '#temoignages' }),
  { label: 'À propos', to: '#apropos' },
  { label: 'Guides', to: path('guides') },
]

export const FOOTER_EXPLORE: NavItem[] = [
  { label: 'Qui suis-je', to: path('quiSuisJe') },
  { label: 'Réalisations', to: path('realisations') },
  { label: 'Prestations', to: path('prestations') },
  ...siTemoignages({ label: 'Témoignages', to: path('temoignages') }),
  { label: 'Contact', to: path('contact') },
  { label: 'Guides', to: path('guides') },
]

// Ligne « Architecte » du footer : les 4 pages locales (HANDOFF-SEO.md §5)
export const FOOTER_ARCHITECTE: NavItem[] = [
  { label: 'Architecte à Aix-en-Provence', to: path('seoAix') },
  { label: 'Architecte à Marseille', to: path('seoMarseille') },
  { label: 'Architecte aux Pennes-Mirabeau', to: path('seoPennes') },
  { label: 'Architecte rénovation', to: path('seoRenovation') },
]
