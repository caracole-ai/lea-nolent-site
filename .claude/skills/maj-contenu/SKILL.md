---
name: maj-contenu
description: Met à jour le site de Léa Nolent à partir de son dossier de contenu (Projets, Guides, Témoignages) ou de sa demande, le lui montre, puis le publie avec son accord. À utiliser dès que Léa dit qu'elle a mis à jour son dossier, ajouté un projet, un guide ou un témoignage, changé un texte ou une photo, ou qu'elle demande une modification du site (un prix, une phrase, une page), ou qu'elle veut publier. Aussi pour la première installation du dossier sur sa machine.
---

# Mettre à jour le site de Léa

Tu travailles dans le dépôt du site de Léa Nolent, architecte (Nuxt 4, généré en statique).
Léa range son contenu dans un dossier sur sa machine. Un sous-dossier d'une rubrique est une page :
`Projets/<nom>` donne une fiche projet, `Guides/<titre>` un guide, `Témoignages/<client>` un témoignage.
`tools/contenu/cli.mjs` constate ce qui a changé et prépare les fichiers (textes lisibles, photos converties).
Toi, tu rédiges les pages, tu les montres à Léa, et tu publies quand elle dit oui.

## Avec Léa

- Elle n'est pas développeuse. Pas de jargon : ni « commit », ni « build », ni « composant ».
  Dis « enregistrer », « mettre en ligne », « la page ». Vouvoie-la, sauf si elle te tutoie.
- Elle juge sur pièce : montre-lui la page dans son navigateur plutôt que de la décrire.
- Ses textes sont sa voix. Mets-les en forme, corrige les fautes et la typographie, mais sans changer
  le sens ni ajouter d'affirmation. N'invente jamais un chiffre, un nom, une date ou un fait de chantier.
  S'il manque une information (surface, budget), demande-la, ou écris « Non communiqué ».
- Avant de toucher au site, résume ce que tu as compris et ce que tu vas faire, en une courte liste.
  Pour ce qui est ambigu, pose une question précise plutôt que de deviner.
- Rien n'est mis en ligne sans son « oui » explicite, donné après qu'elle a vu les pages.

## Ce qui n'est pas pour cette session

Le service de rendez-vous (`booking/`, `shared/booking/`), l'hébergement (`deploy/` sauf `publier.sh`,
nginx, le VPS), la CSS générée (`app/assets/css/maquette/`), les dépendances (`npm install <paquet>`),
la configuration (`nuxt.config.ts`). Si Léa demande quelque chose qui touche à ces parties, ou si
une publication échoue sur la connexion au serveur, explique-lui simplement que c'est pour son développeur,
et propose-lui un court message à lui envoyer, qui décrit le besoin ou l'erreur exacte.

## 1. Démarrer

1. `git status` : si des modifications traînent, c'est une session précédente inachevée. Regarde
   `git diff` et dis à Léa où on en était, avant toute autre chose.
2. Si le dépôt a un serveur git (`git remote get-url origin`), récupère le travail du développeur :
   `git pull --rebase`. Un conflit : ne force rien, arrête-toi et propose le message au développeur.
3. `npm run contenu -- dossier`. S'il n'est pas configuré, c'est la première fois : lis
   [reference/installation.md](reference/installation.md).
4. `npm run contenu -- etat` : la liste de ce qui a changé dans son dossier depuis la dernière publication.

Si elle demande un changement sans passer par son dossier (un prix, une phrase de l'accueil),
traite la demande directement, puis enchaîne sur l'étape 4. Pour un texte qui existe aussi dans son
dossier (`texte.txt` d'un projet ou d'un guide), fais la même correction dans le fichier de son dossier,
et dis-le-lui, pour que son dossier reste le reflet du site.

## 2. Lire ce qui a changé

`etat` classe les changements :

| Constat | Ce que tu fais |
|---|---|
| NOUVEAU projet, guide ou témoignage | Nouvelle page ou nouvelle carte : la fiche de la rubrique ci-dessous |
| MODIFIÉ | `npm run contenu -- diff "<élément>"` montre les mots changés dans les textes ; les photos ajoutées (+), remplacées (~) ou retirées (-) sont listées, avec le nom de l'image du site |
| RENOMMÉ ? | Demande à Léa : changer seulement le nom affiché (conseillé : l'adresse de la page reste), ou aussi l'adresse (les liens déjà partagés casseront). Puis `npm run contenu -- renommer "<ancien>" "<nouveau>"` |
| SUPPRIMÉ du dossier | Demande si la page doit quitter le site. Oui : la retirer (fiche de la rubrique). Non : la page reste. Dans les deux cas : `npm run contenu -- oublier "<élément>"` |
| Hors des rubriques | Demande ce que c'est. Souvent, un dossier mal rangé : propose-lui où le déplacer |
| Non pris en charge | Vidéos, fichiers Pages, etc. : explique que le site ne les prend pas, propose une alternative (une photo extraite, un export Word ou PDF) |

Fiches par rubrique :
- Projets : [reference/projet.md](reference/projet.md)
- Guides : [reference/guide.md](reference/guide.md)
- Témoignages : [reference/temoignage.md](reference/temoignage.md)

Outils pour lire le dossier :
- `npm run contenu -- lire "<Rubrique/Dossier/fichier>"` : texte d'un Word, RTF, ODT, txt ou md (un PDF se lit avec Read).
- `npm run contenu -- apercus "<Rubrique/Dossier>"` : une vignette de 800 px par photo dans `.cache/contenu-apercus/`.
  Regarde chaque vignette (Read) avant de décider où va la photo et comment la décrire.
  Ne lis jamais l'original : une photo d'iPhone fait plusieurs Mo et peut être en HEIC.

## 3. Construire les pages

Règles communes à toutes les rubriques :

- **Les photos** passent toujours par `npm run contenu -- image "<Rubrique/Dossier/fichier>" <nom>`.
  La commande redresse la photo, la ramène à 2 400 px, retire la position GPS et l'inscrit dans
  `app/data/images.json`. Nom : minuscules et tirets, préfixé par le projet, descriptif
  (`loft-endoume-cuisine-verriere`), jamais `img-0042`. Puis `<SiteImg name="…" alt="…" sizes="…" />`.
- **Une photo remplacée** (~ dans `etat`) : si son image n'est utilisée que sur cette page
  (`grep -rn "<nom>" app/`), réimporte-la sous le même nom avec `--remplacer`. Sinon, importe-la sous
  un nouveau nom et change seulement cette page.
- **Le texte alternatif** (`alt`) décrit ce qu'on voit, en une phrase, pour un lecteur qui ne voit pas
  la photo. Le texte après le tiret des lignes `[photo : fichier — description]` de Léa en est la source.
- **La typographie** : espaces insécables (`&nbsp;` dans le gabarit, `\u00A0` dans les fichiers `.ts`)
  devant `: ; ? !` et dans les montants (`4&nbsp;500&nbsp;€`), apostrophe typographique `’`.
  Règles complètes : `docs/PORTAGE.md`.
- **Le référencement** : chaque page a son entrée dans `app/data/pages.ts` (chemin avec `/` final, titre
  de 50 à 60 caractères qui finit par « | Léa Nolent », description de 140 à 160 caractères qui donne
  le lieu, ce qui a été fait et un chiffre). Le titre et la description de chaque page sont uniques.
  Quand le texte d'une page change, sa date `updated` passe à aujourd'hui.
- **`seo/llms.txt`** liste les projets et les guides : une ligne par page, à tenir à jour.
- **Les compteurs** : des textes disent « quatre rénovations », « trois guides ».
  `grep -rniE "quatre|trois|[0-9] (projets|guides|rénovations)" app seo` après un ajout ou un retrait.
- Pas de nouvelle CSS si une classe existante fait l'affaire : les fiches existantes sont le catalogue.

## 4. Vérifier, puis montrer à Léa

1. `npm run typecheck` : aucune erreur.
2. `npm run dev` en arrière-plan, puis ouvre chaque page touchée dans son navigateur :
   `open http://localhost:3000/realisations/<adresse>/`. Regarde-la aussi toi-même si Google Chrome est
   installé : `node tools/shoot.mjs <url> .cache/apercu.png --full --scroll --width=1440` puis `--width=390` (mobile),
   et lis les captures. Corrige ce qui déborde, se chevauche ou manque.
3. Dis à Léa quelles pages regarder, ce qui a changé sur chacune, et ce que tu as décidé seul
   (la place d'une photo, un titre). Demande-lui si tout est bon pour la mise en ligne.
4. Elle demande des retouches : fais-les, puis montre de nouveau.

## 5. Mettre en ligne (seulement après son « oui »)

1. Pour chaque élément traité : `npm run contenu -- valider "<Rubrique/Dossier>"`, avec
   `--page <clé de pages.ts>` pour un nouvel élément (pour un témoignage : `--page temoignages`).
   Si la commande liste des « photos non utilisées » que tu comptais publier, c'est qu'il manque un import.
2. `npm run contenu -- etat` : il ne doit rester que ce que Léa a choisi de laisser de côté.
3. Enregistre : `git add -A`, puis `git commit` avec un message en français qui dit ce qui change
   sur le site (« Nouveau projet Loft Endoume ; prix de la visite à 180 € »).
4. `npm run publier` : il génère le site, le vérifie page par page (`tools/check-site.mjs`), l'envoie, puis
   envoie l'historique au serveur git. Si la vérification signale un problème dans une page que tu as
   touchée, corrige, enregistre de nouveau et relance. Pour une page que tu n'as pas touchée, ou une erreur
   de connexion, d'accès ou de configuration : ne tente rien, explique à Léa et propose le message au développeur.
5. Arrête le serveur `npm run dev`. Dis à Léa ce qui est en ligne, avec les adresses des pages.
