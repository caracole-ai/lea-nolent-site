# Site de Léa Nolent — règles permanentes

Ces règles valent pour toute session de Claude dans ce dépôt : celle du développeur, et celle de Léa
qui met à jour son contenu (skill `.claude/skills/maj-contenu`). Elles s'appliquent à chaque page créée
et à chaque page modifiée, sans exception, même pour une retouche d'une ligne.

## 1. Réutiliser, ne pas réinventer

- **Gabarits** : une nouvelle page part de la page existante la plus proche (fiche projet, guide, page
  locale, fiche prestation) et en garde la structure et les composants (`ProjetHero`, `ProjetNav`,
  `GuideHeader`, `GuideArticle`, `SeoProjets`, `PreFooter`…). Un besoin nouveau se résout d'abord avec
  les blocs existants ; un nouveau composant seulement si aucun ne convient, sur le modèle des autres.
- **Direction artistique** : celle des maquettes (`maquettes/`, palette C-Pervenche, Fraunces et
  Instrument Sans, grain de fond, soulignés `.u`, surtitres `.eyeb`). Classes existantes avant tout ;
  pas de couleur, de taille ou de police nouvelles. La CSS des maquettes est générée
  (`app/assets/css/maquette/`, ne pas éditer) ; les adaptations vont dans `responsive/*.css`.
- Règles de portage détaillées : `docs/PORTAGE.md`.

## 2. Pas de valeur en dur

Chaque donnée vient de sa source unique ; une source qui manque se crée dans `app/data/`.

| Donnée | Source |
|---|---|
| Lien interne | `path('cle')` (`app/data/pages.ts`), jamais une URL écrite à la main |
| Titre, description, date de mise à jour d'une page | `PAGES` (`app/data/pages.ts`), via `usePageSeo` |
| Téléphone, e-mail, Instagram, zones, adresse | `SITE` (`app/data/site.ts`) |
| Prix des prestations | `CARTE` et `prixEntree` (`app/data/prestations.ts`) |
| Chiffres d'un projet (ville, surface, budget, honoraires) | `PROJETS` (`app/data/projets.ts`) : `p.surface`, `montant(p.budgetTravaux)`, `euros(…)` |
| Guide (titre, carte, photo, sources, dates) | `GUIDES` (`app/data/guides.ts`) |
| Image | `<SiteImg name="…">`, nom inscrit dans `app/data/images.json` |
| Menus, footer | `app/data/navigation.ts` |

Les fiches projet et le guide des prix déjà en ligne écrivent encore certains chiffres dans le gabarit
(tableaux `.facts`, exemples chiffrés) : une page nouvelle ou réécrite les lie à `PROJETS`.

## 3. Référencement (SEO), à chaque mise à jour

Référence : `HANDOFF-SEO.md`. Sur toute page créée ou modifiée :

- une entrée dans `PAGES` : chemin en minuscules sans accent avec `/` final, titre unique qui finit par
  « | Léa Nolent », description unique de 140 à 160 caractères ; `updated` à la date du jour dès que
  le texte change (sitemap, `dateModified`, « Mis à jour le ») ;
- `usePageSeo` : canonique, Open Graph, fil d'Ariane (`BreadcrumbList`) cohérent avec le fil visible ;
- un seul `<h1>`, des intertitres dans l'ordre ;
- JSON-LD du type de la page (`HANDOFF-SEO.md` §3) : `Article` pour un guide, `Service` pour une
  prestation, `FAQPage` identique au texte visible ; jamais de `Review` ni d'`AggregateRating` ;
- images : texte alternatif descriptif (la ville pour la photo principale d'un projet), `priority` pour
  l'image principale seulement ;
- maillage interne (`HANDOFF-SEO.md` §5) : une fiche projet renvoie à la page locale de sa ville, un guide
  à des prestations et des projets, « À lire aussi » ;
- après la génération : `node tools/check-site.mjs <url>` sans problème sur les pages touchées.

## 4. Moteurs IA (GEO), à chaque mise à jour

- `seo/llms.txt` reflète le site : une ligne par projet et par guide, prix à jour.
- Tout le contenu est dans le HTML servi (génération statique), sans attendre le JavaScript.
- Des faits citables : lieu, surface, budget, prix, délais, en chiffres, dans le texte visible. Une réponse
  directe en tête (l'encadré « En bref » des guides), puis le détail.
- Les règles (urbanisme, copropriété) citent leur source officielle ; à revérifier à chaque mise à jour
  d'un guide (`HANDOFF-SEO.md` §1, « Règles citées »).
- Une seule identité partout : « Léa Nolent Architecture », Léa Nolent architecte, mêmes coordonnées
  (`SITE`), mêmes villes ; le JSON-LD renvoie à `#entreprise` et `#lea`.
- `robots.txt` laisse passer les robots des IA.

## 5. Vérifier avant de dire « fini »

`npm run typecheck`, puis un aperçu de chaque page touchée à 1440 et 390 px. Le skill `maj-contenu`
détaille la marche pour les mises à jour de Léa ; `npm run publier` refait la recette avant tout envoi.
