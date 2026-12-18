// Les guides : une seule source pour leurs en-têtes, les cartes « Guide » (.gcards) des pages locales
// et de la page /guides/, et leur JSON-LD Article (HANDOFF-SEO.md §3.2).
// Textes repris des maquettes Page-Guide-*.dc.html, au caractère près (\u00A0 = espace insécable).
// La date « Mis à jour le » et dateModified viennent de PAGES.<cle>.updated (app/data/pages.ts).
import type { ImageName } from '~/components/SiteImg.vue'

export type GuideKey = 'guideAix' | 'guidePrix' | 'guideAuto'

export interface Source {
  href: string
  label: string
}

export interface Guide {
  /** titre complet, sans retour à la ligne : headline du JSON-LD, liens « À lire aussi » */
  titre: string
  /** dernier élément du fil d'Ariane */
  titreCourt: string
  /** carte .gcards : titre et description */
  carte: { titre: string, description: string }
  /** photo de l'en-tête, aussi image du JSON-LD et de l'Open Graph */
  image: ImageName
  alt: string
  datePublished: string
  /** sources officielles citées en fin d'article (JSON-LD citation) */
  sources: Source[]
}

export const GUIDES: Record<GuideKey, Guide> = {
  guideAix: {
    titre: 'Rénover dans le centre ancien d’Aix-en-Provence',
    titreCourt: 'Centre ancien d’Aix',
    carte: { titre: 'Rénover dans le centre ancien d’Aix', description: 'Autorisations, fenêtres, délais.' },
    image: 'house-vt-aix-sejour-cheminee',
    alt: 'Séjour d’une maison d’Aix-en-Provence avant travaux, poutres apparentes et cheminée',
    datePublished: '2026-12-17',
    sources: [
      { href: 'https://www.culture.gouv.fr/catalogue-des-demarches-et-subventions/mes-travaux-en-site-protege/foire-aux-questions', label: 'Ministère de la Culture, travaux en site protégé\u00A0: questions fréquentes' },
      { href: 'https://www.culture.gouv.fr/Media/medias-creation-rapide/fiche-pratique-demande-autorisation-d-urbanisme-en-espace-protege.pdf', label: 'Ministère de la Culture, demander une autorisation en espace protégé (PDF)' },
      { href: 'https://www.culture.gouv.fr/Media/Regions/Drac-Paca/Files/Aides-demarches/Demarches-et-conseils-architecture-patrimoine/Fiches-conseil/udap-des-bouches-du-rhone/les-fenetres', label: 'Architectes des Bâtiments de France et CAUE 13, fiche conseil sur les fenêtres (PDF)' },
      { href: 'https://www.doctrine.fr/d/TA/Marseille/2026/TADA61B7BF232BE3D4C858', label: 'Plan de sauvegarde d’Aix, article US 11.2.2.4, cité par le tribunal administratif de Marseille, 3 février 2026' },
    ],
  },
  guidePrix: {
    titre: 'Combien coûte un architecte pour une rénovation\u00A0?',
    titreCourt: 'Prix d’un architecte',
    carte: { titre: 'Combien coûte un architecte\u00A0?', description: 'Ordres de grandeur et trois exemples réels.' },
    image: 'lea-nolent-rendez-vous-client',
    alt: 'Léa Nolent en rendez-vous avec un client, devant une bibliothèque',
    datePublished: '2026-12-17',
    sources: [
      { href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F20568', label: 'Service-public.gouv.fr, le recours à un architecte est-il obligatoire\u00A0?' },
    ],
  },
  guideAuto: {
    titre: 'Auto-rénovation\u00A0: par où commencer\u00A0?',
    titreCourt: 'Auto-rénovation',
    carte: { titre: 'Auto-rénovation\u00A0: par où commencer\u00A0?', description: 'Quoi faire soi-même, et dans quel ordre.' },
    image: 'studio-33-table-basse-bois-recupere',
    alt: 'La table basse et le banc du Studio 33, fabriqués avec le bois de l’ancienne mezzanine',
    datePublished: '2026-12-17',
    sources: [
      { href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F17578', label: 'Service-public.gouv.fr, déclaration préalable de travaux' },
      { href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F36776', label: 'Service-public.gouv.fr, transformer un garage en pièce de vie' },
      { href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31513', label: 'Service-public.gouv.fr, travaux en copropriété' },
      { href: 'https://www.service-public.gouv.fr/particuliers/actualites/A18102', label: 'Service-public.gouv.fr, vendre un logement après des travaux faits soi-même' },
    ],
  },
}

/** ordre de la page /guides/ */
export const GUIDE_KEYS: GuideKey[] = ['guideAix', 'guidePrix', 'guideAuto']

/** « 17 décembre 2026 » à partir de « 2026-12-17 » */
export function dateLongue(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))
}
