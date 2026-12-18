// Registre des pages : une seule source pour les liens, le <head>, le sitemap et le fil d'Ariane.
// Titres et descriptions repris du <head> de chaque maquette (HANDOFF-SEO.md §2 : « le fichier fait foi »).

export interface PageEntry {
  /** chemin public, toujours avec un / final (HANDOFF-SEO.md §2) */
  path: string
  title: string
  description: string
  /** maquette d'origine, dans maquettes/ */
  maquette: string
  /** dernière modification réelle du contenu (sitemap lastmod, dateModified des guides) */
  updated: string
  /** priorité dans le sitemap (HANDOFF-SEO.md §2 : mentions légales indexables, hors sitemap prioritaire) */
  priority?: number
}

export const PAGES = {
  home: {
    path: '/',
    title: 'Architecte à Aix-en-Provence et Marseille, rénovation | Léa Nolent',
    description: 'Rénovez votre maison ou votre appartement avec une architecte, à Aix-en-Provence et Marseille : conseil, plans, chantier. À la carte, dès 150 €. Devis gratuit.',
    maquette: 'C-Pervenche',
    updated: '2026-12-17',
  },
  quiSuisJe: {
    path: '/qui-suis-je/',
    title: 'Léa Nolent, architecte à Aix-en-Provence : qui suis-je ?',
    description: 'Architecte diplômée d’État et urbaniste, inscrite à l’Ordre, sept ans d’expérience : mon parcours et pourquoi j’aide les particuliers à rénover eux-mêmes.',
    maquette: 'Page-APropos',
    updated: '2026-12-17',
  },
  prestations: {
    path: '/prestations/',
    title: 'Prestations et tarifs d’architecte, à la carte dès 150 € | Léa Nolent',
    description: 'Visite avant achat, workshop, dossier de conception, démarches, suivi de chantier : les prestations d’une architecte à Aix et Marseille, avec les prix.',
    maquette: 'Page-Prestations',
    updated: '2026-12-17',
  },
  prestaVisite: {
    path: '/prestations/visite-avant-achat/',
    title: 'Visite avant achat avec une architecte, dès 150 € | Léa Nolent',
    description: 'Une architecte visite le bien avec vous avant votre offre : état, travaux à prévoir, points à vérifier. Aix-en-Provence et Marseille, dès 150 €.',
    maquette: 'Page-Presta-VisiteAvantAchat',
    updated: '2026-12-17',
  },
  prestaWorkshop: {
    path: '/prestations/workshop-renovation/',
    title: 'Workshop rénovation avec une architecte, dès 300 € | Léa Nolent',
    description: 'Une demi-journée ou une journée avec une architecte, chez vous : priorités, budget, planning, matériaux. Vous repartez avec un plan d’action. Dès 300 €.',
    maquette: 'Page-Presta-Workshop',
    updated: '2026-12-17',
  },
  prestaDossier: {
    path: '/prestations/dossier-de-conception/',
    title: 'Dossier de conception de rénovation, dès 700 € | Léa Nolent',
    description: 'Plans, détails, matériaux et liste d’achats : un dossier de rénovation à suivre vous-même ou à faire chiffrer par des artisans. Pour une pièce ou un logement.',
    maquette: 'Page-Presta-DossierConception',
    updated: '2026-12-17',
  },
  prestaChantier: {
    path: '/prestations/accompagnement-chantier/',
    title: 'Suivi de chantier par une architecte, dès 150 € | Léa Nolent',
    description: 'Suivi des entreprises ou de vos propres travaux par une architecte, à Aix et Marseille. À la visite ou au forfait, avec un compte rendu à chaque fois.',
    maquette: 'Page-Presta-AccompagnementChantier',
    updated: '2026-12-17',
  },
  prestaDepots: {
    path: '/prestations/depots-administratifs/',
    title: 'Déclaration préalable et permis de construire | Léa Nolent, architecte',
    description: 'Déclaration préalable ou permis de construire : une architecte prépare les pièces, dépose le dossier en mairie et suit l’instruction. Aix et Marseille.',
    maquette: 'Page-Presta-DepotsAdministratifs',
    updated: '2026-12-17',
  },
  realisations: {
    path: '/realisations/',
    title: 'Projets de rénovation à Marseille et Aix-en-Provence | Léa Nolent',
    description: 'Quatre rénovations avec une architecte, surfaces et budgets compris : un studio et une chambre à Marseille, un séjour à Aix, un dressing à Calas.',
    maquette: 'Page-Projets',
    updated: '2026-12-17',
  },
  studio33: {
    path: '/realisations/studio-33/',
    title: 'Studio 33 à Marseille : 33 m² rénovés en famille | Léa Nolent',
    description: 'Un studio de 33 m² à Marseille, conçu par une architecte et rénové par son frère : coin nuit sur estrade, verrière, rangements. 20 000 € de travaux.',
    maquette: 'Page-Projet-Studio33',
    updated: '2026-12-17',
  },
  nuitPrat: {
    path: '/realisations/nuit-prat/',
    title: 'Nuit Prat, Marseille 8e : chambre et bureau échangés | Léa Nolent',
    description: 'Mission complète d’architecture à Marseille 8e : la chambre et le bureau échangent leur place, avec un dressing. 27 m², chantier en cours.',
    maquette: 'Page-Projet-NuitPrat',
    updated: '2026-12-17',
  },
  houseVt: {
    path: '/realisations/house-vt/',
    title: 'House V.T., Aix-en-Provence : un séjour repensé en 3D | Léa Nolent',
    description: 'À Aix-en-Provence, cinq scénarios en 3D pour mettre en valeur une cheminée et un escalier : 400 € de conception, 1 100 € de travaux en auto-rénovation.',
    maquette: 'Page-Projet-HouseVT',
    updated: '2026-12-17',
  },
  garbin: {
    path: '/realisations/le-garbin/',
    title: 'Le Garbin, Calas : un placard devient dressing | Léa Nolent',
    description: 'À Calas, une visite conseil et trois scénarios en 3D pour intégrer un placard de couloir à la chambre parentale. Prestation : 300 €.',
    maquette: 'Page-Projet-Garbin',
    updated: '2026-12-17',
  },
  temoignages: {
    path: '/temoignages/',
    title: 'Témoignages clients | Léa Nolent, architecte',
    description: 'Des particuliers racontent leur rénovation accompagnée par Léa Nolent, architecte à Aix-en-Provence et Marseille.',
    maquette: 'Page-Temoignages',
    updated: '2026-12-17',
  },
  contact: {
    path: '/contact/',
    title: 'Contact et rendez-vous découverte | Léa Nolent, architecte à Aix',
    description: 'Une question, un projet de rénovation à Aix-en-Provence, Marseille ou aux Pennes-Mirabeau ? Réservez un rendez-vous découverte ou demandez un devis gratuit.',
    maquette: 'Page-Contact',
    updated: '2026-12-17',
  },
  mentions: {
    path: '/mentions-legales/',
    title: 'Mentions légales | Léa Nolent Architecture',
    description: 'Éditeur, hébergement, propriété intellectuelle et données personnelles : mentions légales du site de Léa Nolent Architecture.',
    maquette: 'Page-MentionsLegales',
    updated: '2026-12-17',
    priority: 0.1,
  },
  seoAix: {
    path: '/architecte-aix-en-provence/',
    title: 'Architecte à Aix-en-Provence pour votre rénovation | Léa Nolent',
    description: 'Architecte à Aix-en-Provence pour rénover un appartement ou une maison : visite avant achat, plans, dossier en mairie, chantier. À la carte, dès 150 €.',
    maquette: 'Page-SEO-Architecte-Aix',
    updated: '2026-12-17',
  },
  seoMarseille: {
    path: '/architecte-marseille/',
    title: 'Architecte à Marseille, rénovation d’appartement | Léa Nolent',
    description: 'Architecte à Marseille pour rénover un appartement : visite avant achat, plans, copropriété, suivi de chantier. À la carte, dès 150 €. Devis gratuit.',
    maquette: 'Page-SEO-Architecte-Marseille',
    updated: '2026-12-17',
  },
  seoPennes: {
    path: '/architecte-les-pennes-mirabeau/',
    title: 'Architecte aux Pennes-Mirabeau : maison et extension | Léa Nolent',
    description: 'Architecte aux Pennes-Mirabeau : agrandir, transformer un garage ou réorganiser une maison. Plans, déclaration préalable ou permis. Devis gratuit.',
    maquette: 'Page-SEO-Architecte-PennesMirabeau',
    updated: '2026-12-17',
  },
  seoRenovation: {
    path: '/architecte-renovation/',
    title: 'Architecte rénovation à Aix et Marseille, dès 150 € | Léa Nolent',
    description: 'Conseil, plans, dossier en mairie, suivi de chantier : une architecte pour votre rénovation, à la carte et dès 150 €. Aix-en-Provence et Marseille.',
    maquette: 'Page-SEO-Architecte-Renovation',
    updated: '2026-12-17',
  },
  guideAix: {
    path: '/guides/renover-centre-ancien-aix-en-provence/',
    title: 'Rénover dans le centre ancien d’Aix : les démarches | Léa Nolent',
    description: 'Fenêtres, volets, façade, toiture : quelles autorisations pour rénover dans le centre historique d’Aix-en-Provence, quels délais, quelles erreurs éviter.',
    maquette: 'Page-Guide-Aix-CentreAncien',
    updated: '2026-12-17',
  },
  guidePrix: {
    path: '/guides/prix-architecte-renovation/',
    title: 'Combien coûte un architecte pour une rénovation ? | Léa Nolent',
    description: '8 à 15 % des travaux, forfait ou prestation à la carte dès 150 € : combien coûte un architecte pour une rénovation, avec trois exemples réels chiffrés.',
    maquette: 'Page-Guide-Prix-Architecte',
    updated: '2026-12-17',
  },
  guideAuto: {
    path: '/guides/auto-renovation-par-ou-commencer/',
    title: 'Auto-rénovation : par où commencer ? | Léa Nolent, architecte',
    description: 'Rénover soi-même : l’état des lieux, ce qu’on peut faire seul, l’ordre des travaux, les autorisations et un exemple chiffré. Les conseils d’une architecte.',
    maquette: 'Page-Guide-AutoRenovation',
    updated: '2026-12-17',
  },
  guides: {
    path: '/guides/',
    title: 'Guides rénovation d’une architecte | Léa Nolent',
    description: 'Démarches, prix, auto-rénovation : les guides pratiques de Léa Nolent, architecte à Aix-en-Provence et Marseille.',
    maquette: '(à créer, handoff §2)',
    updated: '2026-12-17',
  },
} as const satisfies Record<string, PageEntry>

export type PageKey = keyof typeof PAGES

/** chemin d'une page, ancre facultative (ex. path('home', 'methode') → '/#methode') */
export function path(key: PageKey, hash?: string): string {
  return hash ? `${PAGES[key].path}#${hash}` : PAGES[key].path
}

/**
 * Pages du registre qui ne sont pas publiées : pas de route (nuxt.config.ts), pas de lien de menu
 * (navigation.ts), pas de ligne dans le sitemap. `temoignages` : ses témoignages sont fictifs
 * (temoignages.ts) ; à retirer de cette liste avec le premier vrai témoignage.
 */
export const PAGES_HORS_LIGNE: readonly PageKey[] = ['temoignages']

export function enLigne(key: PageKey): boolean {
  return !PAGES_HORS_LIGNE.includes(key)
}
