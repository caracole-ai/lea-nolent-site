// Témoignages de la page Témoignages (maquette Page-Temoignages).
//
// ATTENTION : ces témoignages sont FICTIFS. Ils ont été inventés pour visualiser le rendu de la maquette
// (« Pablo, Marseille 5e », « Isabelle et Claude, Aix-en-Provence »…). Ils doivent être remplacés par de
// vrais témoignages, avec l'accord écrit des clients, avant toute mise en ligne ; d'ici là la page est hors ligne
// (`PAGES_HORS_LIGNE`, pages.ts)
// (HANDOFF-SEO.md §1.1). Ne jamais les publier en données structurées (Review, AggregateRating).
import type { ImageName } from '~/components/SiteImg.vue'

export interface Temoignage {
  /** citation en trois temps : début, mot souligné en italique, fin */
  citation: [string, string, string]
  /** prestations suivies, en minuscules (pastille de la carte) */
  prestations: string
  nom: string
  /** lieu et type de logement */
  lieu: string
  /** photo du projet, en vignette ronde (décorative) */
  image: ImageName
  /** carte mise en avant : fond sombre, plus grande */
  sombre?: boolean
}

/** témoignage à la une, en grand sous l'en-tête */
export const TEMOIGNAGE_UNE = {
  citation: ['La visite avant achat nous a évité une mauvaise surprise sur la toiture. Ensuite, on savait exactement quoi faire ', 'nous-mêmes', '.'],
  nom: 'Isabelle et Claude',
  lieu: 'Aix-en-Provence · maison individuelle · visite avant achat et workshop',
  image: 'visite-avant-achat-salon-cheminee',
  alt: 'Salon de la maison d’Isabelle et Claude, cheminée mise en valeur',
} as const satisfies Omit<Temoignage, 'prestations' | 'sombre'> & { alt: string }

/** « Ce qu'ils en retiennent » : trois cartes, la deuxième en avant */
export const TEMOIGNAGES: Temoignage[] = [
  {
    citation: ['Je pensais devoir tout confier à une entreprise. Léa m’a dessiné une mezzanine sur mesure et m’a montré comment poser moi-même les rangements. Mon studio paraît deux fois plus grand, et j’en suis ', 'fier', '.'],
    prestations: 'dossier de conception · chantier',
    nom: 'Pablo',
    lieu: 'Marseille 5e · studio',
    image: 'studio-mezzanine-verriere',
  },
  {
    citation: ['La visite avant achat nous a évité une mauvaise surprise sur la toiture. Ensuite, le workshop nous a donné un plan clair\u00A0: on savait exactement quoi faire nous-mêmes, et quand appeler un ', 'artisan', '.'],
    prestations: 'visite avant achat · workshop',
    nom: 'Isabelle et Claude',
    lieu: 'Aix-en-Provence · maison individuelle',
    image: 'visite-avant-achat-salon-cheminee',
    sombre: true,
  },
  {
    citation: ['On avait mille idées et aucun ordre. En une journée, Léa a tout remis à plat\u00A0: budget, planning, matériaux. Nous avons refait la cuisine nous-mêmes, ', 'sereinement', '.'],
    prestations: 'workshop rénovation',
    nom: 'Marik et Gérard',
    lieu: 'Marseille 8e · appartement T3',
    image: 'studio-33-cuisine-tomettes',
  },
]
