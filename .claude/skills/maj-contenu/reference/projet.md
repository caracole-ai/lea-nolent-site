# Projets : une fiche dans « Réalisations »

Un dossier `Projets/<nom>` contient `infos.txt` (les chiffres), un texte (`texte.txt`, Word…) et des photos,
parfois rangées dans `avant/`, `apres/`, `3D/`, `plans/`. Pour un projet déjà en ligne, `texte.txt`
reprend le texte de la page, section par section, avec des lignes `[photo : fichier — description]`.

## Les fiches existantes sont le catalogue

Avant d'écrire une fiche, lis les quatre fiches en ligne : elles montrent tous les blocs disponibles.
Pars de celle qui ressemble le plus au nouveau projet et garde sa structure.

| Bloc | Où le voir | Pour |
|---|---|---|
| `<ProjetHero>` : titre, accroche, tableau `.facts`, photo principale | toutes | toujours, en tête |
| `.story` : surtitre, titre, paragraphes (`.big` pour le premier) | `studio-33.vue`, `le-garbin.vue` | la demande, l'histoire |
| `.pairs` > `.pair` : deux photos côte à côte, étiquettes `Avant` / `Après` (`.tag`, `.tag.dk`) | `studio-33.vue` | avant / après, pièce par pièce ; sans étiquette, deux photos côte à côte |
| `.pairs` > `.scen` : vue de dessus (`.plan`) et vue 3D | `le-garbin.vue` | scénarios |
| existant / projet | `nuit-prat.vue` | l'état des lieux face au projet |
| `.plans`, `.plans.two` | `studio-33.vue`, `nuit-prat.vue` | plans, dessins (PNG) |
| idées clés | `studio-33.vue` | photo + titre + texte court, en série |
| `.gal` (`.g4`, `.gal-existant`) | `studio-33.vue`, `house-vt.vue` | galerie de fin, photos de l'existant |
| `<ProjetNav>` puis `<PreFooter />` | toutes | toujours, en fin de page |

Chemin des fichiers : `app/pages/realisations/<adresse>.vue`. Le tableau `.facts` s'écrit dans la fiche
(sa formulation varie d'un projet à l'autre), mais ses chiffres viennent de `PROJETS`, jamais en dur
(`CLAUDE.md` §2) : `{{ p.ville }}`, `{{ p.surface }}&nbsp;m²`, `{{ montant(p.budgetTravaux) }}`,
`{{ montant(p.honoraires) }}`. Les quatre fiches existantes écrivent encore leurs chiffres en dur :
ne pas copier ce point-là.

## Nouveau projet

1. **Lire** `infos.txt`, le texte (`lire`), et regarder chaque photo (`apercus`). Repérer ce qui manque.
   Les questions à Léa portent sur les faits (chiffres, qui a fait quoi), pas sur la mise en page.
2. **Nommer** : clé en camelCase (`loftEndoume`), adresse en minuscules sans accents
   (`/realisations/loft-endoume/`), tirée du nom du dossier.
3. **`app/data/pages.ts`** : l'entrée de la page, après les autres projets
   (`maquette: '(dossier de contenu)'`, `updated` : aujourd'hui).
4. **`app/data/projets.ts`** : ajouter la clé à `ProjetKey`, puis l'entrée dans `PROJETS` :
   - `ville` et `villePage` : la page locale la plus proche (`seoAix`, `seoMarseille` ou `seoPennes`) ;
   - `surface`, `budgetTravaux`, `honoraires` : nombres, ou `null` si Léa ne les publie pas ;
   - `facons` : `auto` (auto-rénovation), `ent` (avec une entreprise), `3d` (avec des vues 3D) ;
   - `carte` : surtitre « Ville · surface · mode », où le mode dit en deux ou trois mots ce qui caractérise
     le projet (« auto-rénovation », « visite conseil », « chantier en cours »), titre en deux temps (la seconde partie en italique),
     un résumé de deux lignes, et `info` (la ligne du tableau la plus parlante : budget, réalisation ou prix).
   - Place : un nouveau projet va en tête de `PROJETS` (le plus récent d'abord) : dis-le à Léa.
     L'image de partage de la page Réalisations est celle du premier projet.
   - **`app/components/seo/SeoProjet.vue`** : son tableau `PROJETS` est un `Record<ProjetKey, …>`, il exige
     une entrée par projet (sinon `typecheck` échoue). C'est le texte du projet quand une page locale le
     montre : photo, surtitre, description, repères (mission, honoraires, travaux), résumé, tirés de
     `infos.txt` et du texte, sur le modèle des autres entrées.
5. **Les photos** : les importer (SKILL.md, étape 3), la photo principale d'abord. Toutes ne vont pas
   forcément sur la page : en cas de doute, demande à Léa lesquelles elle préfère.
6. **La fiche** `app/pages/realisations/<adresse>.vue` : copier la fiche la plus proche et la réécrire.
   Commentaire d'en-tête : `// Fiche projet <Nom> (dossier de contenu de Léa).`
   Une photo principale avec `priority` (déjà le cas dans `ProjetHero`), les autres en lazy (par défaut).
7. **Les autres pages** :
   - `seo/llms.txt`, section « Réalisations » : une ligne, sur le modèle des autres ;
   - les compteurs (SKILL.md, étape 3) : la description de `realisations` dans `pages.ts`, et la liste des
     villes de l'accroche de `realisations/index.vue` ;
   - les pages locales (`architecte-marseille.vue`…) montrent deux projets avec `<SeoProjet>` :
     propose à Léa d'y mettre le nouveau si c'est sa ville, sans le faire d'office ;
   - l'accueil (`HomeProjets.vue`) montre quatre photos choisies à la main : ne change rien sans sa demande.

## Projet modifié

- **Texte** : `diff` montre les mots changés. Reporte chaque changement à sa place dans la fiche `.vue`
  (le titre de section du `texte.txt` indique laquelle). Un chiffre qui change (`infos.txt`) se reporte
  aussi dans `projets.ts`, et dans le titre ou la description de `pages.ts`, de `llms.txt`
  et du guide des prix (`guides/prix-architecte-renovation.vue`) s'ils le citent : `grep -rn "<ancien chiffre>" app seo`.
- **Photos** : ajoutée, la placer (demander si la place n'est pas évidente) ; remplacée ou retirée, voir SKILL.md.
  Une photo retirée qui venait du dossier : `npm run contenu -- retirer-image <nom>` si plus aucune page ne l'utilise.
- `updated` de la page dans `pages.ts` : aujourd'hui.

## Projet retiré du site

Seulement si Léa l'a confirmé : supprimer la fiche, l'entrée de `pages.ts`, celle de `PROJETS` et la clé
de `ProjetKey`, puis chercher la clé partout (`grep -rn "<clé>" app seo`) : liens des guides, pages locales,
`llms.txt`. Revoir les compteurs. Retirer ses images importées (`retirer-image`) si plus rien ne les utilise.
Préviens Léa que l'ancienne adresse de la page ne répondra plus.
