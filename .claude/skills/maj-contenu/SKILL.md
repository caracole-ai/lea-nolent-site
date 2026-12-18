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

**Les règles permanentes du dépôt (`CLAUDE.md`) s'appliquent à chaque page créée ou modifiée** :
réutiliser les gabarits et la direction artistique, aucune valeur en dur, référencement (SEO) et
moteurs IA (GEO) traités à chaque mise à jour. Relis-les avant de toucher à une page.

## Avec Léa

- Elle n'est pas développeuse. Pas de jargon : ni « commit », ni « build », ni « composant ».
  Dis « enregistrer », « mettre en ligne », « la page ». Vouvoie-la, sauf si elle te tutoie.
- Elle juge sur pièce : montre-lui la page dans son navigateur plutôt que de la décrire.
- Ses textes sont sa voix. Mets-les en forme, corrige les fautes et la typographie, mais sans changer
  le sens ni ajouter d'affirmation. N'invente jamais un chiffre, un nom, une date ou un fait de chantier.
  S'il manque une information (surface, budget), demande-la, ou écris « Non communiqué ».
- Avant de toucher au site, résume ce que tu as compris et ce que tu vas faire, en une courte liste.
  Pour ce qui est ambigu, pose une question précise plutôt que de deviner. Une demande simple et sans
  ambiguïté (une phrase corrigée, un prix) peut se faire tout de suite : tu la montres à l'étape 4.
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
   `git pull --rebase`, puis `npm ci` si `package-lock.json` a changé. Pas de connexion : continue, la
   publication réessaiera. Un conflit : ne force rien, arrête-toi et propose le message au développeur.
3. `npm run contenu -- dossier`. S'il n'est pas configuré, c'est la première fois : lis
   [reference/installation.md](reference/installation.md).
   Si `npm` est introuvable (« command not found »), demande à Léa de quitter complètement Claude
   (Mac : Cmd+Q ; Windows : clic droit sur l'icône Claude près de l'horloge, puis Quitter) et de le
   rouvrir sur ce dossier ; si ça persiste, c'est pour son développeur.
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
  Si une photo contredit son rangement (une chambre terminée dans `avant/`, un rendu 3D dans `apres/`),
  ou ressemble à une photo d'un autre projet du site, demande à Léa plutôt que de trancher.

## 3. Construire les pages

Règles communes à toutes les rubriques :

- **Les photos** passent toujours par `npm run contenu -- image "<Rubrique/Dossier/fichier>" <nom>`.
  La commande redresse la photo, la ramène à 2 400 px, retire la position GPS et l'inscrit dans
  `app/data/images.json`. Nom : minuscules et tirets, préfixé par le projet, descriptif
  (`loft-endoume-cuisine-verriere`), jamais `img-0042` ; la photo principale porte aussi la ville
  (`studio-33-marseille-sejour`, `loft-endoume-marseille-sejour`). Puis `<SiteImg name="…" alt="…" sizes="…" />`.
- **Une photo déjà sur le site** : `image` refuse un fichier identique à une image publiée et donne son nom.
  Demande à Léa si c'est bien la bonne photo (une erreur de fichier est fréquente). Si oui, utilise
  l'image existante par son nom, sans réimporter.
- **Une photo remplacée** (~ dans `etat`) : si son image n'est utilisée que sur cette page
  (`grep -rn "<nom>" app/`), réimporte-la sous le même nom avec `--remplacer`. Sinon, importe-la sous
  un nouveau nom et change seulement cette page.
- **Le texte alternatif** (`alt`) décrit ce qu'on voit, en une phrase, pour un lecteur qui ne voit pas
  la photo : ce que montre la vignette, le nom du projet et la pièce. Pour une page existante, le texte
  après le tiret des lignes `[photo : fichier — description]` de Léa fait foi.
- **La typographie** du texte affiché : espaces insécables (`&nbsp;` dans le gabarit, `\u00A0` dans les
  textes des `.ts` affichés dans la page) devant `: ; ? !` et dans les montants (`4&nbsp;500&nbsp;€`),
  apostrophe typographique `’`. Le titre et la description de `pages.ts` et les tableaux `.facts` suivent
  les entrées voisines (espaces simples). Règles complètes : `docs/PORTAGE.md`.
- **Le référencement** : chaque page a son entrée dans `app/data/pages.ts` (chemin avec `/` final, titre
  d'environ 50 à 65 caractères qui finit par « | Léa Nolent », description de 140 à 160 caractères qui donne
  le lieu, ce qui a été fait et un chiffre). Le titre et la description de chaque page sont uniques.
  Quand le texte d'une page change, sa date `updated` passe à aujourd'hui.
- **`seo/llms.txt`** liste les projets et les guides : une ligne par page, dans l'ordre de `PROJETS`
  et de `GUIDE_KEYS`.
- **Les compteurs** : des textes affichés disent « quatre rénovations », « trois guides ».
  `grep -rniE "quatre|trois|cinq|[0-9] (projets|guides|rénovations)" app seo` après un ajout ou un retrait,
  et ne corrige que ce qui compte les pages de la rubrique (« trois étapes » n'en est pas). Une page qui
  montre une sélection choisie à la main (« Quatre rénovations » de `architecte-renovation.vue`, l'accueil)
  reste exacte : n'y touche pas sans la demande de Léa. Les commentaires du code (« les 4 projets ») se
  mettent à jour aussi.
- Pas de nouvelle CSS si une classe existante fait l'affaire : les fiches existantes sont le catalogue.

## 4. Vérifier, puis montrer à Léa

1. `npm run typecheck` : aucune erreur.
   Puis relis tes changements contre `CLAUDE.md` : liens par `path()`, chiffres depuis `app/data/`,
   entrée `PAGES` (titre, description, `updated`), JSON-LD du type de page, maillage, `seo/llms.txt`.
2. Un serveur de développement tourne peut-être déjà (une séance précédente) : `curl -fsS -o /dev/null http://localhost:3000/`.
   S'il répond, réutilise-le (Nuxt refuse d'en lancer un second dans le même dépôt) ; sinon `npm run dev`
   en arrière-plan. Ouvre chaque page touchée dans le navigateur de Léa :
   `open http://localhost:3000/realisations/<adresse>/` (sur Windows : `start` à la place de `open`).
3. Regarde-la aussi toi-même si Google Chrome est installé (`curl` ne suffit pas : la page se construit
   dans le navigateur). Une capture par section, à chaque largeur, chacune dans son fichier :
   `node tools/shoot.mjs <url> .cache/apercu-<page>-<n>-1440.png --width=1440 --scroll --selector="main > section:nth-of-type(<n>)"`,
   puis la même chose avec `--width=390` (mobile). Une capture `--full` fait plusieurs milliers de pixels
   de haut, illisible d'un bloc, et son pied de page sort vide (c'est la capture, pas la page).
   Corrige ce qui déborde, se chevauche, manque, ou une photo principale mal recadrée.
4. Dis à Léa quelles pages regarder, ce qui a changé sur chacune, et ce que tu as décidé seul
   (la place d'une photo, un titre). Demande-lui si tout est bon pour la mise en ligne.
5. Elle demande des retouches : fais-les, puis montre de nouveau.

## 5. Mettre en ligne (seulement après son « oui »)

1. Pour chaque élément traité : `npm run contenu -- valider "<Rubrique/Dossier>"`, avec
   `--page <clé de pages.ts>` pour un nouvel élément (pour un témoignage : `--page temoignages`).
   Si la commande liste des « photos non utilisées » que tu comptais publier, c'est qu'il manque un import.
2. `npm run contenu -- etat` : il ne doit rester que ce que Léa a choisi de laisser de côté.
3. Enregistre : `git add -A`, puis `git commit` avec un message en français qui dit ce qui change
   sur le site (« Nouveau projet Loft Endoume ; prix de la visite à 180 € »).
4. `npm run publier` : il récupère le code du développeur, génère le site, le vérifie page par page
   (`tools/check-site.mjs`), l'envoie, puis en garde une copie sur GitHub. S'il affiche « Sauvegarde
   GitHub : NON FAITE », le site est quand même en ligne : dis-le à Léa et propose le message au développeur. Si la vérification signale un problème dans une page que tu as
   touchée, corrige, enregistre de nouveau et relance. Pour une page que tu n'as pas touchée, ou une erreur
   de connexion, d'accès ou de configuration : ne tente rien, explique à Léa et propose le message au développeur.
5. Arrête le serveur `npm run dev`. Dis à Léa ce qui est en ligne, avec les adresses des pages.

Si Léa demande seulement de « publier le site » (souvent à la demande du développeur, pour mettre en ligne
son code), sans rien changer : `git status` vide, puis `npm run publier` après son accord.
