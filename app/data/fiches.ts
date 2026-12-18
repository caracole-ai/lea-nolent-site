// Les 5 fiches prestation (visite avant achat, workshop, dossier de conception, accompagnement chantier,
// dépôts administratifs) : même gabarit, textes repris de chaque maquette Page-Presta-*.
// L'étape (« Pour préparer le projet »), le prix et la description courte viennent de la carte
// (CARTE dans prestations.ts) : une seule source pour la carte, les cartes « prestation » et le JSON-LD.
import type { IconName } from '~/components/AppIcon.vue'
import type { ImageName } from '~/components/SiteImg.vue'
import type { Crumb } from '~/composables/usePageSeo'
import { CARTE, prixEntree, type GroupeCarte, type LigneCarte } from './prestations'
import { PAGES } from './pages'
import { SITE } from './site'

export type FicheKey = 'prestaVisite' | 'prestaWorkshop' | 'prestaDossier' | 'prestaChantier' | 'prestaDepots'

/** texte à accent : [début, partie soulignée ou en italique, suite éventuelle], espaces compris */
export type Accent = [string, string] | [string, string, string]

export interface Fiche {
  page: FicheKey
  /** icône des cartes « prestation » (page Prestations, « Les autres prestations ») */
  icon: IconName
  /** intitulé : titre de la fiche, fil d'Ariane, cartes */
  nom: Accent
  lead: string
  /** image du hero ; surBlanc : croquis posé sur fond blanc */
  image: { name: ImageName, alt: string, surBlanc?: boolean }
  pourQui: {
    eyebrow: string
    titre: Accent
    cartes: { icon: IconName, titre: string, texte: string }[]
  }
  deroule: Etape[]
  /** « Concrètement, vous repartez avec : » */
  obtenu: string[]
  bonASavoir: string
}

/** étape numérotée (.stp) : titre avec sa partie en italique, puis le texte */
export interface Etape {
  titre: Accent
  texte: string
}

export const FICHES: Record<FicheKey, Fiche> = {
  prestaVisite: {
    page: 'prestaVisite',
    icon: 'house',
    nom: ['La visite ', 'avant achat'],
    lead: 'Vous avez repéré un bien\u00A0? Je le visite avec vous, je regarde ce qu’on ne voit pas toujours, et vous décidez en connaissance de cause.',
    image: { name: 'visite-avant-achat-salon-cheminee', alt: 'Salon d’une maison visitée avant achat, cheminée et poutres' },
    pourQui: {
      eyebrow: 'Pour qui',
      titre: ['Pour ', 'qui', '\u00A0?'],
      cartes: [
        { icon: 'eye', titre: 'Vous hésitez sur un bien', texte: 'Vous voulez un regard d’architecte avant de faire une offre.' },
        { icon: 'wrench', titre: 'Vous prévoyez des travaux', texte: 'Vous voulez savoir ce qu’ils impliquent et dans quel ordre les mener.' },
        { icon: 'key', titre: 'Vous voulez faire vous-même', texte: 'Vous vous demandez ce qui sera à votre portée, et ce qui demandera un artisan.' },
      ],
    },
    deroule: [
      { titre: ['On prépare ', 'la visite'], texte: 'Un échange avant la visite\u00A0: vos envies, votre budget, les questions que vous vous posez sur le bien.' },
      { titre: ['On visite ', 'ensemble'], texte: 'Structure, humidité, réseaux, lumière, potentiel d’aménagement\u00A0: je regarde le bien avec vous, pièce par pièce.' },
      { titre: ['Je vous fais ', 'un retour'], texte: 'Les points de vigilance, les travaux à prévoir et leur priorité, et les premières pistes d’aménagement.' },
    ],
    obtenu: [
      'Un avis d’architecte sur le bien, à chaud et argumenté',
      'Les points de vigilance à vérifier avant de signer',
      'Les travaux à prévoir, classés par priorité',
      'Des premières pistes d’aménagement',
    ],
    bonASavoir: 'Après l’achat, un workshop rénovation permet d’organiser vos travaux.',
  },
  prestaWorkshop: {
    page: 'prestaWorkshop',
    icon: 'people',
    nom: ['Le workshop ', 'rénovation'],
    lead: 'Une demi-journée ou une journée ensemble, chez vous, pour mettre de l’ordre dans vos idées et repartir avec un plan d’action.',
    image: { name: 'studio-33-cuisine-tomettes', alt: 'Cuisine rénovée sur tomettes' },
    pourQui: {
      eyebrow: 'Pour qui',
      titre: ['Pour ', 'qui', '\u00A0?'],
      cartes: [
        { icon: 'pencil', titre: 'Vous avez mille idées', texte: '…et aucun ordre. On trie, on hiérarchise, on décide.' },
        { icon: 'euro', titre: 'Vous voulez cadrer le budget', texte: 'Savoir ce qui est réaliste, ce qui peut attendre, ce qui coûtera le plus.' },
        { icon: 'clock', titre: 'Vous voulez un plan d’action', texte: 'Un planning clair\u00A0: qui fait quoi, dans quel ordre, avec quels matériaux.' },
      ],
    },
    deroule: [
      { titre: ['Vous m’envoyez ', 'l’essentiel'], texte: 'Photos, plans s’il y en a, vos inspirations et vos questions\u00A0: je prépare la séance en amont.' },
      { titre: ['On travaille ', 'ensemble'], texte: 'Une demi-journée ou une journée sur place\u00A0: aménagement, matériaux, budget, planning, ce que vous pouvez faire vous-même.' },
      { titre: ['Vous repartez ', 'avec un plan'], texte: 'Une synthèse claire de nos décisions, pour lancer les travaux sereinement.' },
    ],
    obtenu: [
      'Les priorités de travaux, dans le bon ordre',
      'Les grandes lignes du budget et du planning',
      'Le choix des matériaux et des solutions d’aménagement',
      'La répartition entre ce que vous faites et ce que font les artisans',
    ],
    bonASavoir: 'Le workshop est souvent la première étape avant un dossier de conception ou un accompagnement chantier.',
  },
  prestaDossier: {
    page: 'prestaDossier',
    icon: 'pencil',
    nom: ['Le dossier de conception ', 'autonome'],
    lead: 'Plans, matériaux, liste d’achats\u00A0: tout ce qu’il faut pour faire les travaux vous-même ou les faire chiffrer par des artisans. Pour une pièce ou tout un logement.',
    image: { name: 'croquis-coupe-alcove', alt: 'Croquis en coupe d’une alcôve', surBlanc: true },
    pourQui: {
      eyebrow: 'Pour qui',
      titre: ['Pour ', 'qui', '\u00A0?'],
      cartes: [
        { icon: 'wrench', titre: 'Vous réalisez vous-même', texte: 'Vous voulez savoir exactement quoi faire, et comment.' },
        { icon: 'people', titre: 'Vous consultez des artisans', texte: 'Vous voulez des devis comparables, sur une base précise.' },
        { icon: 'house', titre: 'Vous rénovez une zone', texte: 'Une cuisine, une salle de bain, une chambre\u00A0: le dossier s’adapte au périmètre.' },
      ],
    },
    deroule: [
      { titre: ['On relève ', 'l’existant'], texte: 'Mesures, photos, contraintes techniques du logement\u00A0: on part de la réalité.' },
      { titre: ['On compare ', 'les solutions'], texte: 'Plans d’aménagement, matériaux, vues\u00A0: on choisit ensemble la bonne solution avant d’acheter ou de démolir.' },
      { titre: ['Je finalise ', 'le dossier'], texte: 'Plans, détails, caractéristiques techniques et liste d’achats, rassemblés dans un dossier clair.' },
    ],
    obtenu: [
      'Les plans de l’existant et du projet',
      'Les détails utiles pour réaliser (coupes, élévations)',
      'Le choix des matériaux et la liste d’achats',
      'Les caractéristiques techniques, lisibles par tous',
    ],
    bonASavoir: 'Le dossier peut servir de base aux dépôts administratifs si vos travaux en demandent.',
  },
  prestaChantier: {
    page: 'prestaChantier',
    icon: 'wrench',
    nom: ['L’accompagnement ', 'chantier'],
    lead: 'Je suis vos entreprises, ou je vous guide si vous faites une partie des travaux. À l’unité ou au forfait, pour ne jamais rester seul face à une difficulté.',
    image: { name: 'studio-mezzanine-verriere', alt: 'Studio rénové avec mezzanine et verrière verte' },
    pourQui: {
      eyebrow: 'Pour qui',
      titre: ['Pour ', 'qui', '\u00A0?'],
      cartes: [
        { icon: 'people', titre: 'Des entreprises interviennent', texte: 'Vous voulez un regard d’architecte sur le chantier et sur ce qui est livré.' },
        { icon: 'wrench', titre: 'Vous faites une partie vous-même', texte: 'Vous voulez apprendre les bons gestes et vérifier avant de passer à la suite.' },
        { icon: 'clock', titre: 'Un point bloque', texte: 'Une question technique, une surprise à la démolition\u00A0: on trouve la solution.' },
      ],
    },
    deroule: [
      { titre: ['On fixe ', 'les rendez-vous'], texte: 'Selon votre planning, aux étapes clés du chantier\u00A0: à l’unité ou au forfait.' },
      { titre: ['Je viens ', 'sur place'], texte: 'Je vérifie la cohérence des solutions, je réponds à vos questions, je vous montre comment faire.' },
      { titre: ['Vous avancez ', 'sereinement'], texte: 'Un compte rendu des points vus et des prochaines étapes, et je vous oriente vers un professionnel si besoin.' },
    ],
    obtenu: [
      'Des visites aux étapes clés du chantier',
      'La vérification des points importants avant de passer à la suite',
      'Des conseils pratiques pour les tâches à votre portée',
      'Un compte rendu après chaque visite',
    ],
    bonASavoir: 'Le forfait sur plusieurs visites permet de suivre le chantier du début à la fin.',
  },
  prestaDepots: {
    page: 'prestaDepots',
    icon: 'document',
    nom: ['Les dépôts ', 'administratifs'],
    lead: 'Déclaration préalable ou permis de construire\u00A0: je prépare les pièces, je dépose le dossier et je suis l’instruction avec la mairie.',
    image: { name: 'loft-milan-verriere', alt: 'Plan de travail et maquette d’étude sous verrière' },
    pourQui: {
      eyebrow: 'Quel dossier\u00A0?',
      titre: ['Les situations ', 'concernées'],
      cartes: [
        { icon: 'document', titre: 'Déclaration préalable', texte: 'Fenêtres, façade, garage de plus de 5\u00A0m² transformé en pièce, extension jusqu’à 20\u00A0m², ou 40\u00A0m² en zone urbaine.' },
        { icon: 'house', titre: 'Permis de construire', texte: 'Pour une extension plus grande. L’architecte est obligatoire au-delà de 150\u00A0m² de surface de plancher.' },
        { icon: 'shield', titre: 'Autorisation de travaux', texte: 'Pour les lieux qui reçoivent du public, comme un commerce ou un cabinet.' },
      ],
    },
    deroule: [
      { titre: ['On vérifie ', 'les règles'], texte: 'Je regarde quelle autorisation s’applique à votre projet et ce que dit le règlement d’urbanisme.' },
      { titre: ['Je constitue ', 'le dossier'], texte: 'Plans, notices, insertions et formulaires\u00A0: toutes les pièces demandées, au bon format.' },
      { titre: ['Je dépose ', 'et je suis'], texte: 'Dépôt en mairie et suivi de l’instruction, jusqu’à la réponse.' },
    ],
    obtenu: [
      'Le bon type d’autorisation, identifié avec vous',
      'Un dossier complet, conforme aux attentes de la mairie',
      'Le dépôt et le suivi de l’instruction',
      'Des réponses aux éventuelles demandes de pièces',
    ],
    bonASavoir: 'On confirme ensemble l’autorisation nécessaire avant d’engager le dossier, d’où un tarif sur devis.',
  },
}

/** ordre des cartes : page Prestations et « Les autres prestations » de chaque fiche */
export const ORDRE_FICHES: FicheKey[] = ['prestaVisite', 'prestaWorkshop', 'prestaDossier', 'prestaChantier', 'prestaDepots']

/** la ligne de la carte des prix et son groupe (étape) pour une fiche */
export function ligneCarte(page: FicheKey): { groupe: GroupeCarte, ligne: LigneCarte } {
  for (const groupe of CARTE) {
    const ligne = groupe.lignes.find(l => l.page === page)
    if (ligne) return { groupe, ligne }
  }
  throw new Error(`Fiche absente de la carte des prix : ${page}`)
}

/** fil d'Ariane d'une fiche : Accueil / Prestations / <nom> */
export function ficheCrumb(fiche: Fiche): Crumb[] {
  return [
    { label: 'Accueil', page: 'home' },
    { label: 'Prestations', page: 'prestations' },
    { label: fiche.nom.join(''), page: fiche.page },
  ]
}

/** JSON-LD Service d'une fiche (HANDOFF-SEO.md §3.2) ; abs = useSiteUrl() */
export function ficheService(fiche: Fiche, abs: (path: string) => string): Record<string, unknown> {
  const url = abs(PAGES[fiche.page].path)
  const price = prixEntree(fiche.page)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': fiche.nom.join(''),
    'description': PAGES[fiche.page].description,
    'url': url,
    'provider': { '@id': `${abs('/')}#entreprise` },
    'areaServed': SITE.zones.map(name => ({ '@type': 'City', name })),
    // « sur devis » : pas de prix
    'offers': {
      '@type': 'Offer',
      'url': url,
      ...(price === undefined ? {} : { price }),
      'priceCurrency': 'EUR',
    },
  }
}
