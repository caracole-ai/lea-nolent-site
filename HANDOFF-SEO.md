# Handoff SEO et GEO — site de Léa Nolent, architecte

Ce document est lu par l'agent de code au moment de l'implémentation. Il dit ce qui existe déjà dans la maquette, ce qu'il faut coder pour le référencement (Google) et la citation par les moteurs IA (ChatGPT, Perplexity, Gemini, Claude), et ce qui reste à faire hors du code.

Date de rédaction : 17 décembre 2026.

## 0. Source de vérité

- **Maquette** : artifact Claude Design « Léa Nolent — Landing », https://claude.ai/artifact/TD5M1gh3Pg82z43LhVhE4B. Chaque page est un fichier `project/<Nom>.dc.html`. `project/canvas.json` liste les planches.
- **Conventions de la maquette à ne pas reprendre telles quelles** :
  - `<x-dc>`, `<helmet>`, `<script src="./support.js">`, le bloc `<script type="text/x-dc">` et `{{grain}}` sont propres à l'outil de maquette ;
  - `/_blob/<id>` désigne une image téléversée sur la maquette : récupérer le fichier et l'exporter optimisé (section 4) ;
  - les liens internes pointent vers `Page-xxx.dc.html` : les remplacer par les URL de la section 2.
- **À ne pas porter** (planches de propositions, pas des pages du site) : `Hero-Illu-*`, `Methode-M*`, `Presta-Q*`, et les `PreFooter-*` s'il en reste dans `project/`.
- **Déjà dans la maquette, à conserver** :
  - le `<title>` et la `<meta name="description">` de toutes les pages, et le JSON-LD des 4 pages SEO et des 3 guides ;
  - la ligne « Architecte » du footer de toutes les pages ;
  - les blocs « Guides » et « Où j'interviens » des pages SEO ;
  - le bloc « À lire aussi » des guides ;
  - les FAQ en `<details>`.
- **Domaine final** : `www.leanolentarchi.fr`, depuis le 2026-12-18. Dans ce document et dans `seo/`, `https://www.DOMAINE.fr` le désigne ; la génération le remplace par `NUXT_PUBLIC_SITE_URL`.

## 1. Bloquants avant la mise en ligne

Ne pas publier tant que ces points ne sont pas réglés.

1. **Témoignages fictifs.** Les 3 cartes de la section `#temoignages` de la landing (versions normale, grand écran et mobile) et celles de `Page-Temoignages` ont été inventées pour visualiser le rendu (« Pablo, Marseille 5e », « Isabelle et Claude, Aix-en-Provence »…). Il faut les remplacer par de vrais témoignages, avec l'accord écrit des clients, ou masquer ces sections. Ne jamais les mettre en données structurées (`Review`).
2. **Mentions légales** : 10 mentions entre crochets restent à remplir (`[à compléter]`, `[à confirmer]`, `[à préciser]`, `[à venir]` : forme juridique, SIRET, TVA, assurance, hébergeur, cookies, crédits, date). Léa doit les fournir.
3. **Numéro d'inscription à l'Ordre** : l'ajouter dans les mentions légales et sur la page « Qui suis-je », avec un lien vers la fiche de Léa dans l'annuaire de l'Ordre des architectes.
4. **Liens à terminer** : la navigation, le footer, les fiches et les boutons mènent déjà aux bonnes pages. Il reste :
   - sur `Page-Contact` : « Choisir un créneau » mène à la prise de rendez-vous en bas de page (cal.com et Google Agenda, `docs/RENDEZ-VOUS.md`, à activer avec le compte de Léa) ; « ou remplir le questionnaire projet » mène au formulaire ; reste l'adresse de l'atelier (lien carte) ;
   - sur `Page-Temoignages` : « Laisser un avis » (fiche Google) ;
   - dans le footer des pages intérieures : `#accueil` doit remonter en haut de la page, et `#contact` (« Google Business ») doit mener à la fiche Google.
5. **Délai de réponse** : « sous 48 h [à valider] » sur la page Contact.
6. **Relecture par Léa** : les textes de « Qui suis-je » et des projets ont été resserrés à partir des siens, et les règles d'urbanisme ci-dessous sont citées dans les pages SEO, les guides et la fiche « dépôts administratifs ».

### Règles citées, vérifiées le 17 décembre 2026

| Règle | Source |
|---|---|
| En site patrimonial remarquable, l'accord de l'Architecte des Bâtiments de France s'impose à la mairie. Délai : 2 mois pour une déclaration préalable, 3 mois pour le permis d'une maison, à partir du dossier complet. Recours auprès du préfet de région sous 2 mois. | [Ministère de la Culture](https://www.culture.gouv.fr/catalogue-des-demarches-et-subventions/mes-travaux-en-site-protege/foire-aux-questions) et [fiche pratique](https://www.culture.gouv.fr/Media/medias-creation-rapide/fiche-pratique-demande-autorisation-d-urbanisme-en-espace-protege.pdf) |
| À Aix, le plan de sauvegarde (article US 11.2.2.4) proscrit le PVC et les coffres de volets roulants apparents. | [Tribunal administratif de Marseille, 3 février 2026](https://www.doctrine.fr/d/TA/Marseille/2026/TADA61B7BF232BE3D4C858), qui cite l'article. Le règlement lui-même n'a pas pu être lu. |
| Extension en zone urbaine : déclaration préalable jusqu'à 40 m², sauf entre 20 et 40 m² si le total dépasse 150 m² (permis et architecte). Hors zone urbaine : 20 m². | [F36777](https://www.service-public.gouv.fr/particuliers/vosdroits/F36777) |
| Architecte obligatoire pour un permis au-delà de 150 m² de surface de plancher, jamais pour une déclaration préalable. | [F20568](https://www.service-public.gouv.fr/particuliers/vosdroits/F20568) |
| Garage transformé en pièce : déclaration préalable au-delà de 5 m². | [F36776](https://www.service-public.gouv.fr/particuliers/vosdroits/F36776) |
| Copropriété : vote à la majorité absolue pour un mur porteur ou l'aspect extérieur. | [F31513](https://www.service-public.gouv.fr/particuliers/vosdroits/F31513) |
| Revente dans les dix ans : le particulier répond de ses travaux comme un constructeur. | [A18102](https://www.service-public.gouv.fr/particuliers/actualites/A18102) |
| Honoraires de 8 à 15 % pour une mission complète : ordre de grandeur relevé sur plusieurs guides de prix, sans barème officiel. | À confirmer par Léa |

Revérifier ces règles à chaque mise à jour de la date des guides.

## 2. Plan des URL, titres et descriptions

Règles :
- **Adresses** : URL en minuscules, sans accent, avec un `/` final partout et une redirection 301 de la variante sans `/` vers celle avec.
- **Balises de tête** :
  - une balise canonique sur chaque page, qui pointe vers elle-même ;
  - `<html lang="fr">` ;
  - une balise Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) sur chaque page.
- **Titres** : un seul `<h1>` par page (c'est déjà le cas dans la maquette).

Ces titres et descriptions sont déjà dans le `<head>` de chaque fichier de la maquette. En cas d'écart, le fichier fait foi.

| Fichier maquette | URL | `<title>` | Meta description |
|---|---|---|---|
| `C-Pervenche` (+ `-XL`, `-Mobile` : mêmes contenus, versions responsives) | `/` | Architecte à Aix-en-Provence et Marseille, rénovation \| Léa Nolent | Rénovez votre maison ou votre appartement avec une architecte, à Aix-en-Provence et Marseille : conseil, plans, chantier. À la carte, dès 150 €. Devis gratuit. |
| `Page-APropos` | `/qui-suis-je/` | Léa Nolent, architecte à Aix-en-Provence : qui suis-je ? | Architecte diplômée d’État et urbaniste, inscrite à l’Ordre, sept ans d’expérience : mon parcours et pourquoi j’aide les particuliers à rénover eux-mêmes. |
| `Page-Prestations` | `/prestations/` | Prestations et tarifs d’architecte, à la carte dès 150 € \| Léa Nolent | Visite avant achat, workshop, dossier de conception, démarches, suivi de chantier : les prestations d’une architecte à Aix et Marseille, avec les prix. |
| `Page-Presta-VisiteAvantAchat` | `/prestations/visite-avant-achat/` | Visite avant achat avec une architecte, dès 150 € \| Léa Nolent | Une architecte visite le bien avec vous avant votre offre : état, travaux à prévoir, points à vérifier. Aix-en-Provence et Marseille, dès 150 €. |
| `Page-Presta-Workshop` | `/prestations/workshop-renovation/` | Workshop rénovation avec une architecte, dès 300 € \| Léa Nolent | Une demi-journée ou une journée avec une architecte, chez vous : priorités, budget, planning, matériaux. Vous repartez avec un plan d’action. Dès 300 €. |
| `Page-Presta-DossierConception` | `/prestations/dossier-de-conception/` | Dossier de conception de rénovation, dès 700 € \| Léa Nolent | Plans, détails, matériaux et liste d’achats : un dossier de rénovation à suivre vous-même ou à faire chiffrer par des artisans. Pour une pièce ou un logement. |
| `Page-Presta-AccompagnementChantier` | `/prestations/accompagnement-chantier/` | Suivi de chantier par une architecte, dès 150 € \| Léa Nolent | Suivi des entreprises ou de vos propres travaux par une architecte, à Aix et Marseille. À la visite ou au forfait, avec un compte rendu à chaque fois. |
| `Page-Presta-DepotsAdministratifs` | `/prestations/depots-administratifs/` | Déclaration préalable et permis de construire \| Léa Nolent, architecte | Déclaration préalable ou permis de construire : une architecte prépare les pièces, dépose le dossier en mairie et suit l’instruction. Aix et Marseille. |
| `Page-Projets` | `/realisations/` | Projets de rénovation à Marseille et Aix-en-Provence \| Léa Nolent | Quatre rénovations avec une architecte, surfaces et budgets compris : un studio et une chambre à Marseille, un séjour à Aix, un dressing à Calas. |
| `Page-Projet-Studio33` | `/realisations/studio-33/` | Studio 33 à Marseille : 33 m² rénovés en famille \| Léa Nolent | Un studio de 33 m² à Marseille, conçu par une architecte et rénové par son frère : coin nuit sur estrade, verrière, rangements. 20 000 € de travaux. |
| `Page-Projet-NuitPrat` | `/realisations/nuit-prat/` | Nuit Prat, Marseille 8e : chambre et bureau échangés \| Léa Nolent | Mission complète d’architecture à Marseille 8e : la chambre et le bureau échangent leur place, avec un dressing. 27 m², chantier en cours. |
| `Page-Projet-HouseVT` | `/realisations/house-vt/` | House V.T., Aix-en-Provence : un séjour repensé en 3D \| Léa Nolent | À Aix-en-Provence, cinq scénarios en 3D pour mettre en valeur une cheminée et un escalier : 400 € de conception, 1 100 € de travaux en auto-rénovation. |
| `Page-Projet-Garbin` | `/realisations/le-garbin/` | Le Garbin, Calas : un placard devient dressing \| Léa Nolent | À Calas, une visite conseil et trois scénarios en 3D pour intégrer un placard de couloir à la chambre parentale. Prestation : 300 €. |
| `Page-Temoignages` | `/temoignages/` | Témoignages clients \| Léa Nolent, architecte | Des particuliers racontent leur rénovation accompagnée par Léa Nolent, architecte à Aix-en-Provence et Marseille. |
| `Page-Contact` | `/contact/` | Contact et rendez-vous découverte \| Léa Nolent, architecte à Aix | Une question, un projet de rénovation à Aix-en-Provence, Marseille ou aux Pennes-Mirabeau ? Réservez un rendez-vous découverte ou demandez un devis gratuit. |
| `Page-MentionsLegales` | `/mentions-legales/` | Mentions légales \| Léa Nolent Architecture | Éditeur, hébergement, propriété intellectuelle et données personnelles : mentions légales du site de Léa Nolent Architecture. |
| `Page-SEO-Architecte-Aix` | `/architecte-aix-en-provence/` | Architecte à Aix-en-Provence pour votre rénovation \| Léa Nolent | Architecte à Aix-en-Provence pour rénover un appartement ou une maison : visite avant achat, plans, dossier en mairie, chantier. À la carte, dès 150 €. |
| `Page-SEO-Architecte-Marseille` | `/architecte-marseille/` | Architecte à Marseille, rénovation d’appartement \| Léa Nolent | Architecte à Marseille pour rénover un appartement : visite avant achat, plans, copropriété, suivi de chantier. À la carte, dès 150 €. Devis gratuit. |
| `Page-SEO-Architecte-PennesMirabeau` | `/architecte-les-pennes-mirabeau/` | Architecte aux Pennes-Mirabeau : maison et extension \| Léa Nolent | Architecte aux Pennes-Mirabeau : agrandir, transformer un garage ou réorganiser une maison. Plans, déclaration préalable ou permis. Devis gratuit. |
| `Page-SEO-Architecte-Renovation` | `/architecte-renovation/` | Architecte rénovation à Aix et Marseille, dès 150 € \| Léa Nolent | Conseil, plans, dossier en mairie, suivi de chantier : une architecte pour votre rénovation, à la carte et dès 150 €. Aix-en-Provence et Marseille. |
| `Page-Guide-Aix-CentreAncien` | `/guides/renover-centre-ancien-aix-en-provence/` | Rénover dans le centre ancien d’Aix : les démarches \| Léa Nolent | Fenêtres, volets, façade, toiture : quelles autorisations pour rénover dans le centre historique d’Aix-en-Provence, quels délais, quelles erreurs éviter. |
| `Page-Guide-Prix-Architecte` | `/guides/prix-architecte-renovation/` | Combien coûte un architecte pour une rénovation ? \| Léa Nolent | 8 à 15 % des travaux, forfait ou prestation à la carte dès 150 € : combien coûte un architecte pour une rénovation, avec trois exemples réels chiffrés. |
| `Page-Guide-AutoRenovation` | `/guides/auto-renovation-par-ou-commencer/` | Auto-rénovation : par où commencer ? \| Léa Nolent, architecte | Rénover soi-même : l’état des lieux, ce qu’on peut faire seul, l’ordre des travaux, les autorisations et un exemple chiffré. Les conseils d’une architecte. |
| (à créer) | `/guides/` | Guides rénovation d’une architecte \| Léa Nolent | Démarches, prix, auto-rénovation : les guides pratiques de Léa Nolent, architecte à Aix-en-Provence et Marseille. |

- **Page `/guides/` à créer** : une page simple qui liste les 3 guides avec le composant `.gcards` des pages SEO. Le fil d'Ariane des guides (« Accueil / Guides / … ») doit pointer vers elle.
- **Mentions légales** : indexables, sans lien dans le sitemap prioritaire.

## 3. Données structurées (JSON-LD)

Toujours en `<script type="application/ld+json">` dans le `<head>`, en HTML rendu côté serveur.

### 3.1 Sur toutes les pages : l'entreprise, la personne, le site

Un seul bloc `@graph`, avec des `@id` stables :

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://www.DOMAINE.fr/#entreprise",
      "name": "Léa Nolent Architecture",
      "url": "https://www.DOMAINE.fr/",
      "telephone": "+33635513889",
      "email": "lea.nolent@gmail.com",
      "image": "https://www.DOMAINE.fr/images/lea-nolent-portrait.webp",
      "priceRange": "dès 150 €",
      "address": { "@type": "PostalAddress", "addressLocality": "Aix-en-Provence", "postalCode": "13090", "addressRegion": "Provence-Alpes-Côte d’Azur", "addressCountry": "FR" },
      "areaServed": [
        { "@type": "City", "name": "Aix-en-Provence" },
        { "@type": "City", "name": "Marseille" },
        { "@type": "City", "name": "Les Pennes-Mirabeau" }
      ],
      "founder": { "@id": "https://www.DOMAINE.fr/#lea" },
      "sameAs": ["https://www.instagram.com/lea.nolent.archi/"]
    },
    {
      "@type": "Person",
      "@id": "https://www.DOMAINE.fr/#lea",
      "name": "Léa Nolent",
      "jobTitle": "Architecte diplômée d’État et urbaniste",
      "memberOf": { "@type": "Organization", "name": "Ordre des architectes" },
      "worksFor": { "@id": "https://www.DOMAINE.fr/#entreprise" },
      "url": "https://www.DOMAINE.fr/qui-suis-je/",
      "sameAs": ["https://www.instagram.com/lea.nolent.archi/"]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.DOMAINE.fr/#site",
      "url": "https://www.DOMAINE.fr/",
      "name": "Léa Nolent Architecture",
      "inLanguage": "fr-FR",
      "publisher": { "@id": "https://www.DOMAINE.fr/#entreprise" }
    }
  ]
}
```

Notes :
- **Adresse** : l'adresse postale complète n'est pas affichée sur le site (choix de l'utilisateur). Ne mettre que la ville et le code postal, ou demander à Léa.
- **Profils à ajouter dans `sameAs`** dès qu'ils existent : fiche Google, fiche de l'annuaire de l'Ordre, Houzz, LinkedIn.

### 3.2 Par type de page

- **Fil d'Ariane** : un `BreadcrumbList` sur toutes les pages sauf l'accueil, cohérent avec le fil d'Ariane visible.
- **Pages SEO** : `ProfessionalService` et `FAQPage` sont déjà dans le `<head>`. Remplacer le `ProfessionalService` local par une référence `{"@id": "https://www.DOMAINE.fr/#entreprise"}` pour éviter les doublons, et garder le `FAQPage`. Les questions du JSON-LD doivent rester identiques au texte visible.
- **Guides** : le JSON-LD `Article` est déjà dans le `<head>`. Ajouter :
  - `"author": {"@id": "https://www.DOMAINE.fr/#lea"}` ;
  - `"publisher": {"@id": "https://www.DOMAINE.fr/#entreprise"}` ;
  - `"mainEntityOfPage"` ;
  - `"image"`.

  Garder `dateModified` synchronisé avec le « Mis à jour le » visible, et le mettre à jour à chaque modification réelle du texte.
- **Prestations** : un `Service` par fiche, avec `provider` pointant vers `#entreprise`, `areaServed`, et `offers` (`price` = prix d'entrée, `priceCurrency` EUR ; pour « sur devis », pas de `price`).
- **Témoignages** : rien tant que les témoignages ne sont pas réels (voir 1.1).

Valider chaque gabarit avec le validateur schema.org, et avec le test des résultats enrichis de Google pour les types encore pris en charge (`Article`, `BreadcrumbList`).

**À propos du `FAQPage`** : Google n'affiche plus les questions fréquentes dans ses résultats depuis le 7 mai 2026. Le balisage reste valide et aide les moteurs à comprendre la page : le garder, sans en attendre un affichage particulier.

## 4. Technique

- **Rendu** : tout le contenu doit être dans le HTML servi, sans attendre le JavaScript (site statique ou rendu côté serveur ; par exemple Astro ou Next en génération statique). Les éléments interactifs gardent leur contenu dans le DOM initial : les FAQ en `<details>`, le filtre du hub `/realisations/` (toutes les cartes présentes dès le chargement), les carrousels mobiles.
- **Fichiers à la racine** :
  - `robots.txt` : copier `seo/robots.txt` en remplaçant le domaine. Les robots des IA y sont autorisés : ne pas les bloquer.
  - `llms.txt` : copier `seo/llms.txt` en remplaçant le domaine, et le tenir à jour quand les prix ou les pages changent.
  - `sitemap.xml` : toutes les URL de la section 2, avec `lastmod` réel.
- **Images** :
  - export en WebP ou AVIF avec `srcset` et `sizes`, `width` et `height` explicites, `loading="lazy"` sauf pour l'image principale de chaque page (`fetchpriority="high"`) ;
  - les 56 images téléversées sur la maquette pèsent de 90 à 770 Ko : viser moins de 150 Ko pour une image pleine largeur ;
  - garder les textes alternatifs de la maquette : ils sont descriptifs, et l'image principale de chaque projet mentionne la ville.
- **Polices** : héberger Fraunces et Instrument Sans sur le site (woff2, `font-display: swap`, préchargement des deux fichiers principaux) au lieu de Google Fonts.
- **Performances** : viser LCP < 2,5 s, CLS < 0,1 et INP < 200 ms sur mobile. Le grain de fond (SVG) et les animations ne doivent pas bloquer l'affichage. Respecter `prefers-reduced-motion` (déjà prévu dans la CSS de la maquette).
- **Divers** : HTTPS, une page 404 utile (liens vers prestations, réalisations, contact), favicon et icônes, pas de contenu dupliqué entre les versions grand écran et mobile (ce sont les mêmes URL en responsive, pas des pages distinctes).

## 5. Maillage interne

Déjà en place dans la maquette, à garder :
- **Footer de toutes les pages** : ligne « Architecte » vers les 4 pages SEO.
- **Pages SEO** :
  - bloc « Où j'interviens », qui relie les 4 pages entre elles ;
  - bloc « Guides » ;
  - liens vers les fiches prestation et les projets du lieu.
- **Guides** : liens dans le texte vers les prestations et les projets, et bloc « À lire aussi ».

À ajouter :
- un lien « Guides » vers `/guides/` dans le footer (colonne « Explorer ») ;
- sur chaque page projet, un lien vers la page SEO de sa ville :
  - Studio 33 et Nuit Prat vers `/architecte-marseille/` ;
  - House V.T. vers `/architecte-aix-en-provence/` ;
  - Le Garbin vers `/architecte-les-pennes-mirabeau/`.
- sur chaque fiche prestation, un lien vers le guide des prix.

## 6. Hors du code (à faire par Léa, à suivre par l'agent dans le compte rendu)

1. **Fiche Google Business Profile** : catégorie « Architecte », zone desservie Aix-en-Provence, Marseille et Les Pennes-Mirabeau, prestations avec leurs prix, photos des 4 projets, lien vers le site. Remplacer ensuite « Google Business [à venir] » du footer par le lien réel.
2. **Avis Google** : en demander un à chaque client accompagné.
3. **Annuaires** : fiche à jour dans l'annuaire de l'Ordre des architectes, puis Houzz et PagesJaunes. Utiliser exactement le même nom (« Léa Nolent Architecture »), le même téléphone (06 35 51 38 89) et la même ville partout.
4. **Présence ailleurs** : articles LinkedIn signés Léa, qui reprennent les guides ; un sujet pour la presse locale sur l'auto-rénovation accompagnée ; dans les légendes Instagram, la ville et le type de travaux.
5. **Nouveaux contenus** : un nouveau guide quand une question revient souvent en rendez-vous, et une fiche projet à chaque chantier terminé (ville, surface, budget, durée, photos avant et après).

## 7. Suivi après la mise en ligne

- **Outils pour webmasters** : Google Search Console et Bing Webmaster Tools. Bing alimente Copilot et une partie de ChatGPT. Soumettre le sitemap dans les deux.
- **Contrôle mensuel des moteurs IA** : poser chacune de ces questions 3 fois dans ChatGPT, Perplexity et Google (Aperçus IA), et noter combien de fois Léa est citée et avec quelle page.
  - architecte Aix-en-Provence rénovation appartement
  - architecte Marseille visite avant achat
  - architecte Les Pennes-Mirabeau extension maison
  - combien coûte un architecte pour une rénovation
  - auto-rénovation accompagnée par un architecte
  - travaux fenêtres centre historique Aix-en-Provence autorisation
  - architecte rénovation à la carte prix

## 8. Recette, critères d'acceptation

- [ ] Chaque URL de la section 2 répond 200 et a un `<title>` unique, une meta description unique, un seul `<h1>`, une balise canonique et les balises Open Graph.
- [ ] Le HTML servi sans JavaScript contient tout le texte des pages (vérifier avec `curl`).
- [ ] Les JSON-LD passent sans erreur au validateur schema.org.
- [ ] Les fichiers `robots.txt`, `llms.txt` et `sitemap.xml` sont accessibles et contiennent le bon domaine.
- [ ] Aucun `href="#"`, aucun `[à compléter]` et aucun témoignage fictif n'est en ligne.
- [ ] Lighthouse mobile : 90 ou plus en SEO, en accessibilité et en bonnes pratiques ; LCP < 2,5 s.
- [ ] Les images sont en WebP ou AVIF, avec `width` et `height` et des textes alternatifs conservés.
- [ ] Les pages SEO et les guides sont accessibles en 3 clics au plus depuis l'accueil (footer et blocs de liens).
