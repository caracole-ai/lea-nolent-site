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

`npm run publier` (`deploy/publier.sh`) : contenu seulement. Il ne touche ni au service de rendez-vous ni
à nginx (pour eux : `deploy/deploy.sh`).

1. `deploy/git-a-jour.sh` : tout est enregistré, et la copie est à jour avec `origin` s'il existe.
   `deploy.sh` fait le même contrôle : le site part de deux machines, et l'envoi (`rsync --delete`)
   remplace tout le site. Publier une copie en retard effacerait en ligne le travail de l'autre.
2. `npm run generate`, puis `tools/check-site.mjs` sur le site généré servi en local. Au moindre problème,
   rien ne part. Tant que les mentions entre crochets (`[à compléter]`) restent, la publication est bloquée.
3. `rsync` vers `/var/www/lea-nolent/`, contrôle de l'accueil en ligne, `git push` si `origin` existe.

## Installer chez Léa

Une fois, par le développeur, sur la machine de Léa (macOS : `sips` et `textutil` sont fournis par le système).
Léa n'a ni compte GitHub ni accès à l'hébergement : sa machine reçoit deux clés SSH, chacune limitée
à une seule chose.

| Clé | Donne accès à | Ne permet pas |
|---|---|---|
| `~/.ssh/lea-nolent-github` | écrire dans le dépôt `caracole-ai/lea-nolent-site` (clé de déploiement) | aucun autre dépôt, ni le compte, ni ses réglages |
| `~/.ssh/lea-nolent-vps` | remplacer les pages du site, sous l'utilisateur `publication` du VPS | nginx, le service de rendez-vous, le système, le compte Hostinger |

Le jeton d'API Hostinger reste chez le développeur : il sert à préparer le VPS, le domaine et le certificat
(`docs/RENDEZ-VOUS.md` §3), jamais à publier.

1. **Outils** : Node 22 ou plus, git, Google Chrome (facultatif : captures et contrôles de Claude),
   Claude Code (application Claude, onglet Code, ou CLI) connecté au compte de Léa.
2. **Les clés**, sur la machine de Léa :
   ```bash
   ssh-keygen -t ed25519 -N "" -C "machine-de-lea github" -f ~/.ssh/lea-nolent-github
   ssh-keygen -t ed25519 -N "" -C "machine-de-lea vps" -f ~/.ssh/lea-nolent-vps
   cat >> ~/.ssh/config <<'EOF'

   Host github-lea-nolent
     HostName github.com
     User git
     IdentityFile ~/.ssh/lea-nolent-github
     IdentitiesOnly yes

   Host lea-nolent-vps
     HostName <ip-du-vps>
     User publication
     IdentityFile ~/.ssh/lea-nolent-vps
     IdentitiesOnly yes
   EOF
   ```
3. **Autoriser les clés**, depuis la machine du développeur :
   - GitHub : `gh repo deploy-key add lea-nolent-github.pub --repo caracole-ai/lea-nolent-site --allow-write --title "Machine de Léa"` ;
   - VPS : `lea-nolent-vps.pub` dans `/home/publication/.ssh/authorized_keys` (`docs/RENDEZ-VOUS.md` §3, étape 5).
   Pour retirer l'accès d'une machine perdue ou changée : `gh repo deploy-key delete`, et la ligne de
   `authorized_keys`.
4. **Le dépôt** :
   ```bash
   git clone git@github-lea-nolent:caracole-ai/lea-nolent-site.git ~/Sites/lea-nolent-site
   cd ~/Sites/lea-nolent-site && npm install
   git config user.name "Léa Nolent" && git config user.email "<son adresse>"
   ```
5. **La publication** : `deploy/.env.publication` (jamais versionné) :
   ```
   DEPLOY_HOST=lea-nolent-vps
   NUXT_PUBLIC_SITE_URL=https://www.domaine.fr
   NUXT_PUBLIC_CONTACT_ENDPOINT=…   (si configuré, même valeur que pour deploy.sh)
   ```
   Contrôle : `ssh lea-nolent-vps true` ne doit rien afficher, et `git push --dry-run` doit passer.
6. **Le dossier** : ouvrir Claude Code dans le dépôt et dire « installe mon dossier de contenu ».
   Le skill lance `initialiser` (conseiller un dossier synchronisé : iCloud Drive ou Google Drive).
7. **Essai** : modifier une phrase d'un `texte.txt`, demander à Claude de mettre à jour le site, vérifier
   l'aperçu, puis annuler la modification dans le dossier.

Les autorisations courantes de la session (outil de contenu, `git add`/`commit`, `npm run dev`, aperçus)
sont accordées dans `.claude/settings.json`. `npm run publier` et `git push` ne le sont pas :
Claude Code demande à Léa de confirmer, ce qui double son « oui ».

Le dépôt est public : tout ce qui y entre (textes, photos, `contenu/etat.json`) est lisible par tous.
Les photos de Léa n'y entrent qu'après sa validation, puisqu'elles sont publiées sur le site au même moment.

## Côté développeur

- Dépôt : https://github.com/caracole-ai/lea-nolent-site (public). Avant de travailler : `git pull --rebase`,
  pour récupérer ce que Léa a publié.
- Un changement de structure d'une fiche (nouveau bloc, nouveau champ de `Projet`) se reporte dans
  `.claude/skills/maj-contenu/reference/`, qui sert de catalogue à Claude.
- Ajouter une rubrique (par exemple « Prestations ») : `RUBRIQUES` dans `tools/contenu/config.mjs`,
  une fiche dans `reference/`, le tableau du `SKILL.md` et le `LISEZ-MOI.txt`.
