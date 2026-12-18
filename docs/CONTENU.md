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

**Le Mac de Léa est seul à publier les pages.** `deploy.sh` ne les envoie qu'à la toute première mise en
ligne : l'envoi (`rsync --delete`) remplace tout le site, et seul le Mac de Léa a toujours ses dernières pages.

1. Tout est enregistré (la session de Claude fait le commit), puis `git pull --rebase` : le code du
   développeur, lu sur GitHub sans compte ; `npm ci` si les dépendances ont changé. Pas de connexion ou
   un conflit : rien ne part.
2. `npm run generate`, puis `tools/check-site.mjs` sur le site généré servi en local. Au moindre problème,
   rien ne part. Tant que des mentions entre crochets (`[à compléter]`, `[à venir]`) restent, la publication est bloquée.
3. `rsync` vers `/var/www/lea-nolent/`, puis contrôle de l'accueil en ligne.
4. `git push` : ce que Léa vient de publier part sur GitHub (sauvegarde, et copie pour le développeur).
   Un échec ne retire pas le site, déjà en ligne : le script l'affiche (« Sauvegarde GitHub : NON FAITE »),
   Claude le dit à Léa, et la publication suivante rattrape.

## Installer chez Léa

Léa n'installe rien elle-même : elle colle un message dans Claude, qui fait tout. Compter 30 minutes
en visio, dont 10 à 20 d'attente si macOS doit installer git. Une seule commande, `deploy/installer.sh`,
qui se relance sans risque autant de fois qu'il faut et dit à chaque fois ce qui reste à faire.

**Avant la visio** (développeur) : le VPS est préparé et le site mis en ligne une première fois
(`docs/RENDEZ-VOUS.md`) ; le jeton d'API Hostinger de Léa est créé (hPanel, profil, « API »).

**Pendant la visio** :

1. Léa installe l'application Claude (claude.ai/download), s'y connecte, et installe Google Chrome
   si elle ne l'a pas (Claude s'en sert pour regarder les pages).
2. Dans Claude, onglet **Code**, elle choisit n'importe quel dossier (par exemple Téléchargements) et
   colle le message que vous lui envoyez, complété :
   > Installe mon site. D'abord, écris ce jeton dans le fichier ~/.config/lea-nolent/hostinger.token : `<jeton Hostinger>`
   > Ensuite lance cette commande, et dis-moi simplement ce que je dois faire :
   > `curl -fsSL https://raw.githubusercontent.com/caracole-ai/lea-nolent-site/main/deploy/installer.sh | bash -s -- https://www.domaine.fr`

   (Ajouter l'adresse du service de contact après celle du site si `NUXT_PUBLIC_CONTACT_ENDPOINT` est utilisé.)
   Elle accepte les demandes d'autorisation de Claude. Si macOS propose d'installer les « outils de
   développement en ligne de commande » : Installer, attendre la fin, puis dire à Claude de relancer.
3. Le script se termine en affichant une ligne `ssh-ed25519 …` : Léa vous l'envoie. Vous autorisez son Mac
   à écrire dans le dépôt, depuis votre machine :
   ```bash
   echo 'ssh-ed25519 AAAA… site-lea-nolent@…' > /tmp/lea.pub
   gh repo deploy-key add /tmp/lea.pub --repo caracole-ai/lea-nolent-site --allow-write --title "Mac de Léa"
   ```
   Léa dit à Claude de relancer la commande : elle doit finir par « Installation terminée ».
4. Léa **quitte complètement Claude (Cmd+Q)**, le rouvre, onglet Code, et choisit le dossier
   **Sites/lea-nolent-site** de son dossier personnel. Elle rouvrira toujours celui-là : c'est là que
   Claude connaît son site (le quitter-rouvrir sert aussi à ce que Claude trouve Node).
5. Elle dit : « Installe mon dossier de contenu ». Conseiller un dossier iCloud Drive, qui en garde une copie.
6. **Essai** : elle modifie une phrase d'un `texte.txt`, dit « mets à jour le site », regarde l'aperçu,
   puis dit « mets en ligne ».

Ce que fait le script : site récupéré dans `~/Sites/lea-nolent-site` (hors de Documents, souvent synchronisé
par iCloud, ce qui casserait `node_modules`) ; Node 22 dans `~/.local/node` si besoin, sans mot de passe ;
`npm ci` ; une clé `~/.config/lea-nolent/cle`, ajoutée au VPS par l'API Hostinger et utilisée aussi pour
GitHub ; `deploy/.env.publication` ; contrôle des deux accès. Rien n'est écrit dans `~/.ssh`.
Plusieurs VPS sur le compte : `VPS_ID=<id>` devant `bash` (le script les liste).

| Sur le Mac de Léa | Donne accès à |
|---|---|
| `~/.config/lea-nolent/hostinger.token` | tout son compte Hostinger (c'est le sien) ; ne sert qu'à l'installation |
| `~/.config/lea-nolent/cle` | le VPS en `root`, et l'écriture dans ce seul dépôt GitHub (clé de déploiement) |

Mac perdu ou changé : `gh repo deploy-key delete`, retirer la clé dans hPanel (VPS, « Clés SSH »), puis
refaire l'installation sur le nouveau. Ses pages reviennent avec le dépôt, son contenu avec iCloud.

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
