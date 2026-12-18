# Mises à jour de contenu par Léa

Léa met à jour son site seule, avec Claude (Claude Code, sur son abonnement), sur sa propre machine.
Elle range son contenu dans un dossier ; Claude constate ce qui a changé, construit les pages,
les lui montre, puis les publie avec son accord.

## Le principe

```
Site Léa Nolent/                 ← le dossier de Léa, sur sa machine (hors dépôt)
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
| `lire "<fichier>"` | texte d'un Word, RTF, ODT (`textutil`, macOS), txt ou md |
| `apercus "<élément>"` | vignettes 800 px dans `.cache/contenu-apercus/`, pour que Claude regarde les photos |
| `image "<fichier>" <nom> [--remplacer] [--doublon]` | import (refusé si le fichier est identique à une image déjà publiée, sauf `--doublon`) : orientation EXIF appliquée, 2 400 px de large au plus, métadonnées retirées (GPS compris), JPEG qualité 82 ; PNG gardé en PNG, GIF copié tel quel ; HEIC converti par `sips` (macOS) |
| `retirer-image <nom>` | retire une image importée (fichier et registres) |
| `valider "<élément>" [--page cle]` | l'élément est publié : enregistre empreintes et textes ; la clé doit exister dans `app/data/pages.ts` |
| `renommer "<ancien>" "<nouveau>"` | suit un dossier renommé, sans toucher au site |
| `oublier "<élément>"` | retire de l'état un dossier supprimé, sans toucher au site |
| `initialiser "<chemin>"` | relie le dossier à la machine et le remplit (LISEZ-MOI, modèles, un dossier par page publiée) sans rien écraser |

## Publier

`npm run publier` (`deploy/publier.sh`), lancé par Claude après le « oui » de Léa. Pages seulement : ni le
service de rendez-vous ni nginx (pour eux : `deploy/deploy.sh`, chez le développeur).

**Le Mac de Léa est seul à publier les pages.** Ses enregistrements (commits) restent chez elle ; le
développeur pousse son code sur GitHub, et chaque publication le récupère. Personne d'autre n'envoie les
pages, donc l'envoi (`rsync --delete`) ne peut pas effacer le travail de Léa : `deploy.sh` ne les envoie
qu'à la toute première mise en ligne.

1. Tout est enregistré (la session de Claude fait le commit), puis `git pull --rebase` sur GitHub (dépôt
   public, lu sans compte) ; `npm ci` si les dépendances ont changé. Pas de connexion ou un conflit : rien ne part.
2. `npm run generate`, puis `tools/check-site.mjs` sur le site généré servi en local. Au moindre problème,
   rien ne part. Tant que les mentions entre crochets (`[à compléter]`) restent, la publication est bloquée.
3. `rsync` vers `/var/www/lea-nolent/`, puis contrôle de l'accueil en ligne.

## Installer chez Léa

Léa n'installe rien elle-même : Claude le fait sur son Mac, en une séance d'environ 20 minutes, avec le
développeur à côté. Rien n'est demandé à GitHub (le dépôt est public, lu sans compte) et rien n'est écrit
dans `~/.ssh`.

**Avant** : le VPS est préparé et le site déjà mis en ligne une fois (`docs/RENDEZ-VOUS.md`), et le
développeur a le jeton d'API Hostinger de Léa (hPanel, profil, « API »).

1. Installer l'application Claude (claude.ai/download) et s'y connecter avec le compte de Léa.
2. Dans Claude, onglet **Code**, choisir le dossier **Documents**, puis coller :
   > Clone https://github.com/caracole-ai/lea-nolent-site.git ici, puis suis la partie « Installer chez Léa »
   > de docs/CONTENU.md, à partir de l'étape 3.

   Si macOS propose d'installer les « outils de développement en ligne de commande » (pour git) :
   cliquer Installer, attendre, puis redemander à Claude de continuer.
3. *(Claude)* Demander le jeton Hostinger, l'écrire dans `~/.config/lea-nolent/hostinger.token`
   (`chmod 600`), puis lancer, dans le dépôt cloné :
   ```bash
   bash deploy/installer.sh https://www.domaine.fr [adresse-du-service-de-contact]
   ```
   Le script installe Node 22 dans `~/.local/node` si besoin (sans mot de passe), lance `npm ci`, crée la
   clé de publication `~/.config/lea-nolent/vps`, la fait ajouter au VPS par l'API Hostinger, écrit
   `deploy/.env.publication` et vérifie la connexion. Il peut être relancé sans risque. Plusieurs VPS sur
   le compte : `VPS_ID=<id>` (le script les liste).
4. *(Claude)* Dire à Léa de rouvrir Claude, onglet Code, sur le dossier **Documents/lea-nolent-site** :
   c'est là que le skill `maj-contenu` existe. Désormais elle ouvre toujours ce dossier.
5. *(Léa, dans cette nouvelle session)* « Installe mon dossier de contenu ». Le skill lance `initialiser`
   (conseiller un dossier iCloud Drive, qui en garde une copie).
6. **Essai** : Léa modifie une phrase d'un `texte.txt`, dit « mets à jour le site », regarde l'aperçu, puis
   publie ou annule.

Le jeton Hostinger reste sur le Mac de Léa (c'est son compte) ; il ne sert qu'à faire accepter la clé
par le VPS. Mac perdu ou changé : refaire l'installation sur le nouveau, puis retirer l'ancienne clé dans
hPanel (VPS, « Clés SSH »). Sur le nouveau Mac, les pages que Léa avait ajoutées n'existent pas encore
(elles n'étaient que sur l'ancien) : `npm run contenu -- etat` les montre comme nouvelles, et Claude les refait
à partir de son dossier avant la première publication.

Les autorisations courantes de la session (outil de contenu, `git add`/`commit`/`pull`, `npm run dev`,
aperçus) sont accordées dans `.claude/settings.json`. `npm run publier` ne l'est pas : Claude Code demande
à Léa de confirmer, ce qui double son « oui ».

Le dépôt GitHub est public, mais le travail de Léa n'y va pas : il reste sur son Mac et sur le site en ligne.
Sa sauvegarde, c'est son dossier de contenu (iCloud Drive) et Time Machine.

## Côté développeur

- Dépôt : https://github.com/caracole-ai/lea-nolent-site (public). Votre code y part par `git push` ; Léa le
  récupère à sa publication suivante. Pour le mettre en ligne tout de suite, demander à Léa de dire à
  Claude « publie le site ».
- Ne pas modifier sur GitHub les fichiers que Léa fait évoluer (`app/pages/`, `app/data/`, `seo/llms.txt`,
  `contenu/`) sans prévenir : sa copie en a sa propre version, et un conflit bloque sa publication.
- Un changement de structure d'une fiche (nouveau bloc, nouveau champ de `Projet`) se reporte dans
  `.claude/skills/maj-contenu/reference/`, qui sert de catalogue à Claude.
- Ajouter une rubrique (par exemple « Prestations ») : `RUBRIQUES` dans `tools/contenu/config.mjs`,
  une fiche dans `reference/`, le tableau du `SKILL.md` et le `LISEZ-MOI.txt`.
