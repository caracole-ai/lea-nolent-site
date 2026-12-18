# Mises à jour de contenu par Léa

Léa met à jour son site seule, avec Claude (Claude Code, sur son abonnement), sur sa propre machine.
Elle range son contenu dans un dossier ; Claude constate ce qui a changé, construit les pages,
les lui montre, puis les publie avec son accord.

## Le principe

```
Mon contenu/                     ← le dossier de Léa, dans le dossier du site (ignoré par git)
  LISEZ-MOI.txt                  ← son mode d'emploi (contenu/modele-dossier/)
  _Modèle projet/  _Modèle guide/  _Modèle témoignage/
  Projets/<nom>/                 ← une fiche dans Réalisations : infos.txt, texte, photos
  Guides/<titre>/                ← un guide
  Témoignages/<client>/          ← un témoignage (accord écrit obligatoire)
```

- **La place d'un dossier dit le type de page.** Un nouveau sous-dossier d'une rubrique est une nouvelle page.
  Rubriques et règles : `tools/contenu/config.mjs` (`RUBRIQUES`, `TEXTES`, `PHOTOS`, `ignore`).
- **Le script constate, Claude rédige.** La détection est déterministe : `contenu/etat.json` garde
  l'empreinte (SHA-1) de chaque fichier publié ; `npm run contenu -- etat` compare le dossier à cet état.
  Claude interprète (textes, place des photos, SEO) en suivant le skill `.claude/skills/maj-contenu/`.
- **Rien ne part sans Léa.** Claude lui montre les pages en local, elle dit oui, puis `npm run publier`.

## Ce que le dépôt garde

| Fichier | Rôle |
|---|---|
| `contenu/etat.json` | ce qui est publié : pour chaque élément (`Projets/Studio 33`), sa page (`studio33`), l'empreinte de chaque fichier, et pour une photo l'image du site qui en vient |
| `contenu/textes/` | copie des textes publiés (Word converti en texte) : `diff` montre à Claude les mots changés |
| `contenu/images.json` | photos importées du dossier de Léa : dimensions, fichier d'origine. Fusionné dans `app/data/images.json` par l'import et par `npm run images` ; une image importée sous le nom d'une image de maquette l'emporte sur elle |
| `contenu/modele-dossier/` | le `LISEZ-MOI.txt` et les modèles, recopiés par `initialiser` |
| `contenu/dossier.local.json` | chemin du dossier sur la machine ; jamais versionné |

Les quatre projets et les trois guides en ligne au 18 décembre 2026 ont été exportés une fois depuis le site
généré : leur `texte.txt` reprend la page section par section, avec des lignes `[photo : fichier — alt]`.
Les témoignages actuels, fictifs, n'ont pas été exportés.

## Commandes

`npm run contenu -- <commande>` (détail en tête de `tools/contenu/cli.mjs`) :

| Commande | Rôle |
|---|---|
| `etat [--json]` | nouveaux, modifiés, renommés probables (moitié des fichiers en commun), supprimés, fichiers mal rangés ou non pris en charge |
| `diff "<élément>"` | mots changés dans les textes (`git diff --word-diff`) |
| `lire "<fichier>"` | texte d'un Word, RTF, ODT, txt ou md (`textutil` sur Mac ; sur Windows, `.docx` et `.odt` seulement, lus par `tools/contenu/documents.mjs`) |
| `apercus "<élément>"` | vignettes 800 px dans `.cache/contenu-apercus/`, pour que Claude regarde les photos |
| `image "<fichier>" <nom> [--remplacer] [--doublon]` | import (refusé si le fichier est identique à une image déjà publiée, sauf `--doublon`) : orientation EXIF appliquée, 2 400 px de large au plus, métadonnées retirées (GPS compris), JPEG qualité 82 ; PNG gardé en PNG, GIF copié tel quel ; HEIC converti par `sips` (macOS) |
| `retirer-image <nom>` | retire une image importée (fichier et registres) |
| `valider "<élément>" [--page cle]` | l'élément est publié : enregistre empreintes et textes ; la clé doit exister dans `app/data/pages.ts` |
| `renommer "<ancien>" "<nouveau>"` | suit un dossier renommé, sans toucher au site |
| `oublier "<élément>"` | retire de l'état un dossier supprimé, sans toucher au site |
| `initialiser ["<chemin>"]` | crée « Mon contenu » dans le dossier du site (ou relie le dossier donné, s'il est ailleurs) et le remplit (LISEZ-MOI, modèles, un dossier par page publiée) sans rien écraser |

## Publier

`npm run publier` (`deploy/publier.sh`), lancé par Claude après le « oui » de Léa. Pages seulement : ni le
service de rendez-vous ni nginx (pour eux : `deploy/deploy.sh`, chez le développeur).

**L'ordinateur de Léa est seul à publier les pages.** `deploy.sh` ne les envoie qu'à la toute première mise
en ligne : l'envoi remplace tout le site, et seul l'ordinateur de Léa a toujours ses dernières pages.

1. Tout est enregistré (la session de Claude fait le commit), puis `git pull --rebase` : le code du
   développeur, lu sur GitHub sans compte ; `npm ci` si les dépendances ont changé. Pas de connexion ou
   un conflit : rien ne part.
2. `npm run generate`, puis `tools/check-site.mjs` sur le site généré servi en local (`tools/servir.mjs`). Au moindre problème,
   rien ne part. Tant que des mentions entre crochets (`[à compléter]`, `[à venir]`) restent, la publication est bloquée.
3. Envoi : une archive `tar` par `ssh` (Windows n'a pas `rsync`), dépliée à côté du site puis mise en place
   par le `rsync` du VPS dans `/var/www/lea-nolent/` ; puis contrôle de l'accueil en ligne.
4. `git push` : ce que Léa vient de publier part sur GitHub (sauvegarde, et copie pour le développeur).
   Un échec ne retire pas le site, déjà en ligne : le script l'affiche (« Sauvegarde GitHub : NON FAITE »),
   Claude le dit à Léa, et la publication suivante rattrape.

## Installer chez Léa

Léa reçoit un zip, l'ouvre dans Claude et dit « Initialise le projet » : Claude fait tout (skill
`.claude/skills/initialiser-projet`). Compter 30 minutes en visio, dont 10 à 20 d'attente si macOS doit
installer git.

Mac ou PC Windows : mêmes scripts. Sur Mac, l'installation a été rejouée en entier avec le vrai jeton et
le vrai VPS (2026-12-18). **Sur Windows, elle n'a jamais tourné sur un vrai PC** : seules les parties
communes ont été essayées (clé, API Hostinger, envoi des pages, recette), plus l'archive Node pour
Windows. À la première installation sur PC, garder la main : Claude y transmet l'erreur exacte, on
corrige ici, il récupère la correction (`git pull --rebase`) et relance.

**Avant la visio** (développeur) :

1. Le VPS est préparé et le site mis en ligne une première fois (`docs/RENDEZ-VOUS.md`).
2. Tout est poussé sur GitHub, puis :
   ```bash
   npm run paquet -- https://www.domaine.fr [adresse-du-service-de-contact]
   ```
   Le paquet `paquet/site-lea-nolent.zip` est une copie du dépôt GitHub avec son historique, plus
   `deploy/.env.installation` (l'adresse du site). Aucun secret dedans.
3. Léa a son jeton d'API Hostinger sous la main (hPanel, profil, « API »), ou le crée pendant la visio.

**Pendant la visio** :

1. Léa installe l'application Claude (claude.ai/download) et s'y connecte ; Google Chrome si elle ne l'a pas.
   **Sur PC, elle installe aussi Git pour Windows** (https://git-scm.com/download/win, tous les choix
   par défaut) avant d'ouvrir Claude : il apporte `git` et le `bash` dont les scripts ont besoin.
2. Elle dézippe le paquet (sur PC : clic droit, « Extraire tout ») et range le dossier `site-lea-nolent`
   où elle veut, sauf dans un dossier synchronisé (iCloud Drive, OneDrive, Dropbox, Google Drive ; sur Mac,
   Bureau et Documents si iCloud les synchronise ; sur PC, Bureau et Documents quand OneDrive les a pris) :
   le script le détecte et le refuse. Le dossier personnel convient toujours (Mac : Finder, Aller > Départ ;
   PC : `C:\Utilisateurs\<son nom>`).
3. Dans Claude, onglet **Code**, elle choisit ce dossier et dit : « Initialise le projet ».
   Elle accepte les demandes d'autorisation, et colle son jeton Hostinger quand Claude le demande.
   Si macOS propose d'installer les « outils de développement en ligne de commande » : Installer,
   attendre la fin, puis le dire à Claude.
4. Claude lui montre une ligne `ssh-ed25519 …` à vous envoyer. Vous autorisez son ordinateur à écrire dans le dépôt :
   ```bash
   echo 'ssh-ed25519 AAAA… site-lea-nolent@…' > /tmp/lea.pub
   gh repo deploy-key add /tmp/lea.pub --repo caracole-ai/lea-nolent-site --allow-write --title "Ordinateur de Léa"
   ```
   Elle dit à Claude que c'est fait : l'installation se termine, puis Claude crée avec elle son dossier
   de contenu : « Mon contenu », dans le dossier du site (choix du 2026-12-18 : un seul dossier à connaître).
   Git l'ignore, ses originaux ne partent donc pas sur GitHub ; rien ne le sauvegarde non plus.
5. Elle **quitte complètement Claude** (Mac : Cmd+Q ; PC : clic droit sur l'icône Claude près de l'horloge,
   Quitter) et le rouvre sur le même dossier : c'est ce qui permet à
   Claude de trouver Node par la suite. Elle rouvrira toujours ce dossier.
6. **Essai** : elle modifie une phrase d'un `texte.txt`, dit « mets à jour le site », regarde l'aperçu,
   puis dit « mets en ligne ».

Ce que fait `deploy/installer.sh`, que Claude relance jusqu'à « Installation terminée » : refus d'un
dossier synchronisé (la synchronisation casserait `node_modules` et l'historique git) ;
outils git de macOS ; jeton attendu dans `~/.config/lea-nolent/hostinger.token`, où Claude l'écrit ; Node 22 dans
`~/.local/node` si besoin, sans mot de passe (sur PC, ajouté au `Path` de l'utilisateur Windows) ; `npm ci` ; une clé `~/.config/lea-nolent/cle`, ajoutée au
VPS par l'API Hostinger et utilisée aussi pour GitHub ; `deploy/.env.publication` ; contrôle des deux accès.
Rien n'est écrit dans `~/.ssh`. Plusieurs VPS sur le compte : `VPS_ID=<id>` devant `bash` (le script les liste).

| Sur l'ordinateur de Léa | Donne accès à |
|---|---|
| `~/.config/lea-nolent/hostinger.token` | tout son compte Hostinger (c'est le sien) ; ne sert qu'à l'installation |
| `~/.config/lea-nolent/cle` | le VPS en `root`, et l'écriture dans ce seul dépôt GitHub (clé de déploiement) |

Ordinateur perdu ou changé : `gh repo deploy-key delete`, retirer la clé dans hPanel (VPS, « Clés SSH »), puis
refaire un paquet et l'installation sur le nouveau. Ses pages reviennent avec le dépôt (textes et photos publiés compris) ; ses originaux et ses brouillons de « Mon contenu », seulement si elle en a gardé une copie.

Les autorisations courantes de la session (outil de contenu, `git add`/`commit`/`pull`, `npm run dev`,
aperçus) sont accordées dans `.claude/settings.json`. `npm run publier` ne l'est pas : Claude demande
à Léa de confirmer, ce qui double son « oui ».

Le dépôt est public : tout ce que Léa publie (textes, photos, `contenu/etat.json`) y est lisible par tous,
au moment où c'est aussi sur le site.

## Côté développeur

- Dépôt : https://github.com/caracole-ai/lea-nolent-site (public). Avant de travailler : `git pull --rebase`,
  pour récupérer ce que Léa a publié. Votre code part par `git push` ; il est en ligne à la publication
  suivante de Léa (ou tout de suite si elle dit à Claude « publie le site »).
- Un changement de structure d'une fiche (nouveau bloc, nouveau champ de `Projet`) se reporte dans
  `.claude/skills/maj-contenu/reference/`, qui sert de catalogue à Claude.
- Ajouter une rubrique (par exemple « Prestations ») : `RUBRIQUES` dans `tools/contenu/config.mjs`,
  une fiche dans `reference/`, le tableau du `SKILL.md` et le `LISEZ-MOI.txt`.
