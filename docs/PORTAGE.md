# Porter une maquette en page Nuxt

Règles communes pour passer d'une maquette Claude Design (`maquettes/*.dc.html`) à une page du site.
Objectif : **une intégration fidèle au pixel près à 1440 px**, propre, responsive.

## Où sont les choses

| Quoi | Où |
|---|---|
| Maquettes (source de vérité visuelle et textuelle) | `maquettes/<Nom>.dc.html` |
| Maquettes affichées comme sur le canvas | `npm run maquettes` puis `http://127.0.0.1:4401/<Nom>.dc.html` |
| Site en développement | `npm run dev` (port 3000 par défaut) |
| Capture pour comparer | `node tools/shoot.mjs <url> <png> --selector=<css> --width=1440 --hide=header` |
| Mesure dans la page | `node tools/measure.mjs <url> <largeur> "<expression JS>"` |
| Registre des pages (chemins, titres, descriptions) | `app/data/pages.ts` → `path('cle')` |
| Coordonnées (téléphone, e-mail, Instagram, zones) | `app/data/site.ts` → `SITE` |
| Menus | `app/data/navigation.ts` |
| Prestations (colonnes, carte, prix) | `app/data/prestations.ts` |
| Images (nom → fichier, dimensions) | `app/data/images.json` ; correspondance `/_blob/<id>` → nom : `tools/image-names.json` |
| CSS des maquettes (générée, ne pas éditer) | `app/assets/css/maquette/*.css` (`python3 tools/build-css.py`) |
| Adaptations responsives | `app/assets/css/responsive/*.css` |
| SEO de la page | `usePageSeo('cle', { breadcrumb, image, type, jsonld })` |

## Correspondance des liens

`C-Pervenche` → `path('home')` · `Page-APropos` → `quiSuisJe` · `Page-Prestations` → `prestations` ·
`Page-Presta-VisiteAvantAchat` → `prestaVisite` · `-Workshop` → `prestaWorkshop` · `-DossierConception` → `prestaDossier` ·
`-AccompagnementChantier` → `prestaChantier` · `-DepotsAdministratifs` → `prestaDepots` · `Page-Projets` → `realisations` ·
`Page-Projet-Studio33` → `studio33` · `-NuitPrat` → `nuitPrat` · `-HouseVT` → `houseVt` · `-Garbin` → `garbin` ·
`Page-Temoignages` → `temoignages` · `Page-Contact` → `contact` · `Page-MentionsLegales` → `mentions` ·
`Page-SEO-Architecte-Aix` → `seoAix` · `-Marseille` → `seoMarseille` · `-PennesMirabeau` → `seoPennes` · `-Renovation` → `seoRenovation` ·
`Page-Guide-Aix-CentreAncien` → `guideAix` · `-Prix-Architecte` → `guidePrix` · `-AutoRenovation` → `guideAuto` · page des guides → `guides`.

`C-Pervenche.dc.html#methode` → `path('home', 'methode')`. Sur une page intérieure, `#contact` → `path('contact')` et `#accueil` → `#top`.
Liens internes : `<NuxtLink :to="path('cle')">`. Ancre dans la même page : `<a href="#id">`. Liens externes : `<a href>` tel quel.

## Structure d'une page

```vue
<script setup lang="ts">
import { path } from '~/data/pages'
const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Prestations', page: 'prestations' }] as const
usePageSeo('prestations', { breadcrumb: [...crumb] })
</script>

<template>
  <main id="contenu" class="p-prestations">
    <section class="…">…</section>   <!-- chaque <section> enfant direct de <main> : c'est elle qui porte le grain -->
    <PreFooter />                     <!-- toutes les pages intérieures sauf Contact ; jamais l'accueil -->
  </main>
</template>
```

Le layout pose déjà le header, le footer et la barre d'action mobile : ne pas les recopier.

## Composants partagés

- `<SiteImg name="…" alt="…" sizes="…" :priority="true" img-class="…" />` : toute image. `priority` seulement pour l'image principale de la page (au-dessus de la ligne de flottaison). `sizes` réaliste (ex. `(max-width: 760px) 100vw, 640px`). La balise `<picture>` est en `display: contents` : les sélecteurs `.ph img` de la maquette continuent de fonctionner. Garder **le texte alternatif de la maquette, mot pour mot**.
- Images en fond CSS : versions WebP dans `/images/bg/` (voir `tools/build-images.mjs`, liste `BACKGROUNDS`). Si une maquette pose une autre image en fond, l'ajouter à cette liste et relancer `npm run images`.
- `<AppIcon name="phone" :size="18" :stroke-width="1.7" />` : icônes au trait. Une icône utilisée une seule fois peut rester en SVG dans le gabarit.
- `<PageCrumb :items="crumb" />` : fil d'Ariane (`.crumb`), même liste que `usePageSeo`.
- `<SectionFormules to="…" />`, `<PrestationsColonnes />`, `<CarteMenu />`, `<PreFooter />`.

## Fidélité

1. **Textes au caractère près** : apostrophes typographiques (’), espaces insécables (`&nbsp;` avant `?`, `:`, `!`, `;`, `€`), guillemets « », tirets, majuscules. Copier depuis la maquette, ne pas retaper.
2. **Retours à la ligne** : chaque `<br>` de la maquette est voulu par un humain, à un endroit qui peut sembler peu naturel. Les garder tous, exactement au même endroit. Ne pas en ajouter. Quand la maquette mobile coupe autrement, utiliser `<br class="br-d">` (desktop seulement) et `<br class="br-m">` (mobile seulement). Même chose pour `white-space: nowrap` et les `&nbsp;` qui empêchent une coupure.
3. **Classes de la maquette** : les garder telles quelles (elles sont stylées par la CSS globale générée). Exemple : `ttl`, `u`, `eyeb`, `lead`, `crumb`, `stp`, `selb`, `pbcard`, `fig`, `ph`…
4. **Styles en ligne** : aucun `style="…"` dans les gabarits. Chaque style en ligne devient une classe du `<style scoped>` du composant, avec **les mêmes valeurs**. Nommer les classes d'après leur rôle (`.hero`, `.hero-title`), pas d'après leur valeur.
   - Exception : une variable CSS qui change d'un élément à l'autre (`--d: .42s`, position d'un repère sur une photo) peut rester en `:style` lié.
5. **Mot souligné coloré** : `.u` prend la couleur pervenche dans un titre `.ttl`. Si la maquette posait une couleur à la main sur un `.u` (`style="color: …"`), utiliser `u--pervenche` (#86A6EA), `u--fonce` (#4F6EB8) ou `u--brun` (#4A362E) : la règle globale s'efface devant ces classes.
6. **Sélecteurs qui lisaient `style`** : la maquette avait `.ttl .u:not([style*="color"])` ; c'est devenu `:not([class*="u--"])`. Rien d'autre à faire.
7. **Contenu entièrement dans le HTML** : pas de contenu chargé par JavaScript. Les éléments interactifs (filtres, onglets, carrousels, accordéons) ont tout leur contenu dans le DOM initial ; un filtre masque, il ne supprime pas du HTML servi. FAQ en `<details>`.
8. Vérifier chaque section à 1440 px contre la maquette avec `tools/shoot.mjs` (même sélecteur des deux côtés) et corriger jusqu'à ce que ce soit identique : hauteurs, retours à la ligne, couleurs, espacements.

## Responsive

**Échelle** : écrire les tailles en `px`, comme les maquettes ; elles sont converties en `rem` au build (`postcss-pxtorem`, dans `nuxt.config.ts`), sauf les filets de 1 px. La police racine est à `0.75rem` (12 px) : tout le site s'affiche à 75 % des maquettes, sur toutes les tailles d'écran (`app/assets/css/layout.css`). Conséquence : pas de `px` dans un `:style` lié ni dans un attribut `width`/`height` de SVG (ils ne seraient pas convertis) ; passer par une classe, ou par `AppIcon`, qui convertit sa taille.

Points de rupture, les mêmes partout : **mobile ≤ 760 px**, **tablette ≤ 1100 px**, **grand écran ≥ 1680 px**.

- **Grand écran** : seule l'accueil a une maquette 1920 px (`C-Pervenche-XL`). Ailleurs, la mise en page 1440 reste centrée.
- **Mobile** : seule l'accueil a une maquette 390 px (`C-Pervenche-Mobile`, à lire pour les motifs). Pour les autres pages, adapter en suivant ses principes :
  - marges latérales 20 px ; sections 64 px en haut, 56 px en bas ;
  - titres de section autour de 40 px (h1 de page 40 à 48 px), Fraunces, interlignage serré ;
  - grilles en une colonne ; carrousels à faire glisser (`scroll-snap`, la carte suivante dépasse de 16 %) quand une rangée de cartes ou de photos est longue ;
  - accordéons natifs `<details>` pour les listes longues ;
  - rien ne dépend du survol ; cibles tactiles de 44 px au moins ; l'action principale en bouton `.btn` pleine largeur ;
  - aucun débordement horizontal à 390 px : `document.documentElement.scrollWidth` doit valoir 390.
- Les retours à la ligne desktop gardés sur mobile doivent rester lisibles ; s'ils cassent une ligne en deux mots orphelins sur 390 px, passer ce `<br>` en `br-d`.
- Où écrire : les règles propres à un composant vont dans son `<style scoped>` (avec leurs `@media`). Les adaptations des classes globales de la maquette vont dans **le** fichier `app/assets/css/responsive/*.css` attribué au lot. Ne pas modifier les fichiers des autres lots.

## Vérification avant de rendre

- Chaque page répond 200 en dev, sans avertissement Vue ni erreur console.
- `npm run typecheck` passe.
- Captures 1440 px comparées à la maquette (sections clés) ; captures 390 px relues.
- À 390 px : pas de débordement horizontal.
- Le HTML servi (`curl`) contient tous les textes.
