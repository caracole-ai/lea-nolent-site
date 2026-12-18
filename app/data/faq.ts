// Questions fréquentes des pages locales : un seul tableau par page, rendu deux fois,
// en <details> visibles (SeoQuestions) et en JSON-LD FAQPage (HANDOFF-SEO.md §3.2 : questions identiques au texte visible).
// Textes repris des maquettes Page-SEO-Architecte-*.dc.html, au caractère près (\u00A0 = espace insécable).
import { PAGES } from './pages'

export interface FaqItem {
  q: string
  a: string
}

export type SeoPageKey = 'seoAix' | 'seoMarseille' | 'seoPennes' | 'seoRenovation'

export const FAQ: Record<SeoPageKey, FaqItem[]> = {
  seoAix: [
    { q: 'Combien coûte un architecte à Aix-en-Provence\u00A0?', a: 'Chez moi, à partir de 150\u00A0€ pour une visite avant achat, 300\u00A0€ pour un workshop et 700\u00A0€ pour un dossier de conception. Exemple à Aix\u00A0: 400\u00A0€ pour une visite avec relevé et cinq scénarios en 3D (projet House V.T.). Le devis est gratuit.' },
    { q: 'Faut-il une autorisation pour changer ses fenêtres dans le centre d’Aix\u00A0?', a: 'Oui\u00A0: une déclaration préalable en mairie, avec l’accord de l’Architecte des Bâtiments de France. Comptez deux mois une fois le dossier complet. Le plan de sauvegarde proscrit le PVC et les coffres de volets roulants apparents.' },
    { q: 'Puis-je faire une partie des travaux moi-même\u00A0?', a: 'Oui, c’est ma façon de travailler\u00A0: je conçois le projet, vous réalisez ce qui est à votre portée, et des artisans font le reste.' },
    { q: 'Où intervenez-vous autour d’Aix\u00A0?', a: 'À Aix-en-Provence, à Marseille, aux Pennes-Mirabeau et dans les communes voisines, comme à Calas.' },
  ],
  seoMarseille: [
    { q: 'Combien coûte un architecte à Marseille\u00A0?', a: 'Chez moi, à partir de 150\u00A0€ pour une visite avant achat, 300\u00A0€ pour un workshop et 700\u00A0€ pour un dossier de conception. Exemple à Marseille\u00A0: 4\u00A0500\u00A0€ pour le Studio 33 (33\u00A0m²), de la visite avant achat au suivi ponctuel du chantier, pour 20\u00A0000\u00A0€ de travaux.' },
    { q: 'Faut-il l’accord de la copropriété pour mes travaux\u00A0?', a: 'Oui pour ce qui touche la structure ou l’aspect extérieur\u00A0: mur porteur, fenêtres, climatisation. L’assemblée générale vote à la majorité absolue. Une cuisine, des peintures ou une cloison non porteuse n’en demandent pas, sauf règle particulière du règlement de copropriété.' },
    { q: 'Pouvez-vous visiter un appartement avec moi avant l’achat\u00A0?', a: 'Oui, dès 150\u00A0€. Vous repartez avec un avis argumenté, les points à vérifier avant de signer et les travaux à prévoir, classés par priorité.' },
    { q: 'Je rénove moi-même\u00A0: comment m’aidez-vous\u00A0?', a: 'Je conçois le projet et je vous donne des plans clairs, les matériaux et une liste d’achats. Je viens sur le chantier quand vous en avez besoin.' },
  ],
  seoPennes: [
    { q: 'Faut-il un permis pour agrandir ma maison aux Pennes-Mirabeau\u00A0?', a: 'En zone urbaine, oui au-delà de 40\u00A0m². Entre 20 et 40\u00A0m², une déclaration préalable suffit, sauf si la maison dépasse 150\u00A0m² une fois agrandie\u00A0: il faut alors un permis et un architecte. Hors zone urbaine, le permis est requis au-delà de 20\u00A0m².' },
    { q: 'Un architecte est-il obligatoire\u00A0?', a: 'Oui pour un permis de construire, quand la maison dépasse 150\u00A0m² de surface de plancher. Jamais pour une déclaration préalable.' },
    { q: 'Peut-on transformer un garage en pièce de vie\u00A0?', a: 'Oui, avec une déclaration préalable dès que la pièce dépasse 5\u00A0m². Créer une fenêtre en demande une quelle que soit la surface. Le plan local d’urbanisme peut aussi imposer de garder une place de stationnement.' },
    { q: 'Combien coûte votre accompagnement\u00A0?', a: 'À partir de 150\u00A0€ pour une visite et 700\u00A0€ pour un dossier de conception. Les déclarations préalables et les permis sont sur devis. Exemple tout près, à Calas\u00A0: 300\u00A0€ pour une visite et trois scénarios en 3D.' },
  ],
  seoRenovation: [
    { q: 'Quand faire appel à un architecte pour une rénovation\u00A0?', a: 'Avant d’acheter, ou avant de demander des devis aux artisans. Une erreur corrigée sur un plan coûte bien moins cher que sur un chantier.' },
    { q: 'Un architecte est-il obligatoire pour rénover\u00A0?', a: 'Non, sauf pour un permis de construire quand le logement dépasse 150\u00A0m² de surface de plancher. Une déclaration préalable ou des travaux intérieurs n’en demandent pas.' },
    { q: 'Combien coûte un architecte pour une rénovation\u00A0?', a: 'Pour une mission complète, souvent entre 8 et 15\u00A0% du montant des travaux. Chez moi, tout est à la carte\u00A0: dès 150\u00A0€ la visite, 300\u00A0€ le workshop et 700\u00A0€ le dossier de conception.' },
    { q: 'Qu’est-ce que l’auto-rénovation accompagnée\u00A0?', a: 'Vous réalisez les travaux à votre portée. Une architecte conçoit le projet, vérifie les points importants et vous guide sur le chantier. Vous économisez de la main-d’œuvre sans avancer seul.' },
  ],
}

/** JSON-LD FAQPage d'une page locale, relié à l'entreprise et au site du graphe commun (app.vue).
 *  `abs` : useSiteUrl() */
export function faqPageJsonLd(page: SeoPageKey, abs: (path: string) => string) {
  const home = abs('/')
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'url': abs(PAGES[page].path),
    'about': { '@id': `${home}#entreprise` },
    'isPartOf': { '@id': `${home}#site` },
    'mainEntity': FAQ[page].map(i => ({
      '@type': 'Question',
      'name': i.q,
      'acceptedAnswer': { '@type': 'Answer', 'text': i.a },
    })),
  }
}
