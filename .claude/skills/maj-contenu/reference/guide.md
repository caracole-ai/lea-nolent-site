# Guides : un article dans « Guides »

Un dossier `Guides/<titre>` contient le texte de l'article (`texte.txt`, Word…) et, souvent, une photo
d'en-tête. Pour un guide déjà en ligne, `texte.txt` reprend la page : intertitres `##`, tableaux en lignes
`a | b | c`, la ligne `[grille des tarifs : …]` (la grille vient de `app/data/prestations.ts`,
pas du guide), et les sources en fin d'article.

## Le modèle

Les trois guides en ligne (`app/pages/guides/*.vue`) ont la même structure : `<GuideHeader>` (titre,
surtitre, photo, `<GuideByline>`), puis `<GuideArticle>` avec le sommaire (`toc`, un lien par `<h2 id>`),
l'encadré « En bref » (`.bref`), les tableaux (`.tscroll`), l'appel à l'action et « À lire aussi ».
Le JSON-LD `Article` se construit dans la page : recopie celui d'un guide existant.

## Nouveau guide

1. **Lire** le texte. Un guide donne des conseils et parfois des règles (urbanisme, copropriété) :
   ne rien affirmer qui ne soit pas dans le texte de Léa ou dans ses sources. Si une règle te paraît
   inexacte ou datée, signale-le-lui, sans corriger d'office.
2. **Nommer** : clé `guide<Sujet>` (`guideCuisine`), adresse `/guides/<titre-court>/`.
3. **`app/data/pages.ts`** : l'entrée, à côté des autres guides.
4. **`app/data/guides.ts`** : la clé dans `GuideKey`, l'entrée dans `GUIDES` (titre, titre court, carte,
   photo et `alt`, `datePublished` : aujourd'hui, sources), et la place dans `GUIDE_KEYS`
   (ordre de la page `/guides/`).
5. **La page** `app/pages/guides/<adresse>.vue` : copier le guide le plus proche. Mettre en forme le texte
   de Léa : un encadré « En bref » qui résume l'article en trois phrases, des `<h2 id>` repris dans `toc`,
   des liens internes vers les prestations ou les projets cités (`path('cle')`).
   « À lire aussi » : deux pages proches. La date affichée vient de `updated` dans `pages.ts`.
6. **`seo/llms.txt`**, section « Guides » : une ligne. Les compteurs : `grep -rni "trois guides" app seo`.
7. Les pages locales montrent des cartes de guides (`<SeoQuestions :guides="[…]">` dans
   `architecte-*.vue`) : propose à Léa d'y ajouter le nouveau s'il concerne la ville.

## Guide modifié

`diff`, puis reporter chaque changement dans la page. Des sources qui changent se reportent dans `GUIDES`.
`updated` de la page dans `pages.ts` : aujourd'hui (c'est la date « Mis à jour le » affichée).

## Guide retiré du site

Après confirmation de Léa : page, entrée de `pages.ts`, entrée de `GUIDES`, clés `GuideKey` et `GUIDE_KEYS`,
puis `grep -rn "<clé>" app seo` (« À lire aussi » des autres guides, pages locales, `llms.txt`).
