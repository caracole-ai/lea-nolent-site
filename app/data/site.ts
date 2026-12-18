// Coordonnées et identité : une seule source pour le header, le footer, les boutons d'appel,
// le JSON-LD et llms.txt. Ne pas recopier ces valeurs ailleurs.

export const SITE = {
  name: 'Léa Nolent Architecture',
  person: 'Léa Nolent',
  jobTitle: 'Architecte diplômée d’État et urbaniste',
  phone: {
    display: '06 35 51 38 89',
    e164: '+33635513889',
    href: 'tel:+33635513889',
    label: 'Appeler le 06 35 51 38 89',
  },
  email: {
    address: 'lea.nolent@gmail.com',
    href: 'mailto:lea.nolent@gmail.com',
  },
  instagram: {
    handle: 'lea.nolent.archi',
    url: 'https://www.instagram.com/lea.nolent.archi/',
  },
  // fiche Google Business Profile : à créer par Léa (HANDOFF-SEO.md §6), absente du footer d'ici là
  googleBusinessUrl: null as string | null,
  zones: ['Aix-en-Provence', 'Marseille', 'Les Pennes-Mirabeau'],
  // ville et code postal seulement : l'adresse complète n'est pas publiée (HANDOFF-SEO.md §3.1)
  address: {
    locality: 'Aix-en-Provence',
    postalCode: '13090',
    region: 'Provence-Alpes-Côte d’Azur',
    country: 'FR',
  },
  // mentions légales, fournies par Léa le 18 décembre 2026 ; le n° de contrat d'assurance n'est pas publié (choix de Léa)
  legal: {
    ordreNumber: '094745',
    legalForm: 'Entreprise individuelle',
    siret: '131 073 926 00019',
    vat: 'non assujettie',
    insurer: 'Mutuelle des Architectes Français (MAF)',
    // hébergeur : entité contractante pour l'UE, conditions générales Hostinger (révisées le 15/12/2026) ; aucun téléphone publié
    host: {
      name: 'Hostinger International Limited',
      address: '61 Lordou Vironos Street, 6023 Larnaca, Chypre',
      web: 'www.hostinger.fr',
    },
    // durée choisie par Claude, Léa n'ayant pas de préférence : recommandation de la CNIL pour les contacts commerciaux
    retention: '3\u00A0ans après notre dernier échange',
  },
  priceRange: 'dès 150 €',
  copyrightYear: 2026,
} as const
