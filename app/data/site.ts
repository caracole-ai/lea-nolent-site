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
  // fiche Google Business Profile : à créer par Léa (HANDOFF-SEO.md §6), affichée « [à venir] » d'ici là
  googleBusinessUrl: null as string | null,
  zones: ['Aix-en-Provence', 'Marseille', 'Les Pennes-Mirabeau'],
  // ville et code postal seulement : l'adresse complète n'est pas publiée (HANDOFF-SEO.md §3.1)
  address: {
    locality: 'Aix-en-Provence',
    postalCode: '13090',
    region: 'Provence-Alpes-Côte d’Azur',
    country: 'FR',
  },
  priceRange: 'dès 150 €',
  copyrightYear: 2026,
} as const
