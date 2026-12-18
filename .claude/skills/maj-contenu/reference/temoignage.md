# Témoignages

Un dossier `Témoignages/<client>` contient `temoignage.txt` (nom affiché, lieu, prestations, accord écrit,
texte), et parfois une photo du projet.

## L'accord du client d'abord

Pas de publication sans « Accord écrit du client pour publier : oui ». Absent ou « non » : explique à Léa
qu'il faut l'accord écrit (un mail suffit) et laisse ce témoignage de côté (ne pas le valider).
Ne jamais publier de témoignage en données structurées (`Review`, `AggregateRating`) : les règles de Google
l'interdisent pour des avis qu'on choisit soi-même.

## Les témoignages du dépôt sont fictifs, et hors ligne

Ceux de `app/data/temoignages.ts` (page Témoignages) et de `app/components/home/HomeTemoignages.vue`
(accueil, écrits dans le gabarit) ont été inventés pour la maquette. Ils ne sont pas en ligne :
`temoignages` est dans `PAGES_HORS_LIGNE` (`app/data/pages.ts`), ce qui retire la page Témoignages, la
section de l'accueil, les liens des menus et la ligne du sitemap. Avec le premier vrai témoignage, retire-le
de cette liste, après avoir retiré tous les fictifs des sections qui sortent. Un vrai témoignage en remplace
un fictif, jamais l'inverse : on ne garde pas de faux témoignage à côté d'un vrai.

La page attend un témoignage « à la une » (`TEMOIGNAGE_UNE`) et trois cartes (`TEMOIGNAGES`, la deuxième
en sombre) ; l'accueil, trois cartes. Tant que Léa n'en a pas assez :
- 1 vrai témoignage : il passe à la une de la page Témoignages ; la section des cartes et celle de l'accueil
  sont masquées (pas de faux témoignage) ;
- 2 ou 3 : la une, puis les cartes disponibles ; à l'accueil, les vrais seulement.
Avant de masquer une section, montre à Léa le rendu proposé et demande-lui si elle préfère attendre
d'avoir d'autres témoignages.

## Écrire le témoignage

- La citation reprend les mots du client, sans réécriture (sauf fautes de frappe). Elle se découpe en
  trois temps : début, un mot ou deux mis en valeur (en italique), fin.
- `prestations` en minuscules, séparées par « · ».
- La photo : celle du dossier (importée comme d'habitude), sinon une photo d'un projet de Léa qui
  ressemble au logement, en vignette décorative. Demande-lui laquelle si rien ne s'impose.
- Une fois tous les témoignages fictifs remplacés, retirer le commentaire « ATTENTION : FICTIFS » de
  `temoignages.ts` et le commentaire « FICTIF » de `HomeTemoignages.vue`, et prévenir Léa que le point
  « Témoignages fictifs » de `HANDOFF-SEO.md` §1.1 est réglé.

`valider` avec `--page temoignages`.
