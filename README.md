# Léa Nolent Architecture — site

Site vitrine de Léa Nolent, architecte (auto-rénovation accompagnée, Aix-en-Provence · Marseille · Les Pennes-Mirabeau).
Nuxt 4 + Vue 3.5, généré en statique : chaque page est un fichier HTML complet, lisible sans JavaScript.

Source visuelle et textuelle : les maquettes Claude Design (canvas « Léa Nolent — Landing »), copiées dans `maquettes/`.
Référencement et données structurées : `HANDOFF-SEO.md`.

## Démarrer

Node 22 ou plus.

```bash
npm install
npm run dev                 # http://localhost:3000
```

## Générer le site

```bash
NUXT_PUBLIC_SITE_URL=https://www.domaine.fr npm run generate
```

Le résultat est dans `.output/public/`. Le site est hébergé sur un VPS Hostinger (nginx), avec le service de prise de rendez-vous à côté : `deploy/deploy.sh` fait tout (voir « Mettre en ligne »).
Sans `NUXT_PUBLIC_SITE_URL`, la génération s'arrête : l'adresse sert aux balises canoniques, à Open Graph, au JSON-LD, au sitemap et à `robots.txt`.

| Variable | Rôle |
|---|---|
| `NUXT_PUBLIC_SITE_URL` | Obligatoire en production. Adresse publique, sans `/` final. |
| `NUXT_PUBLIC_CONTACT_ENDPOINT` | Facultative. Adresse d'un service qui reçoit le formulaire de contact en POST (Formspree, Netlify Forms…). Vide : le formulaire ouvre la messagerie de l'internaute (`mailto:`) avec les champs déjà remplis. |

Le service de rendez-vous a ses propres variables (`CAL_API_KEY`, `CAL_EVENT_TYPE_ID`, `HC_PING_URL`), dans `booking/.env` (jamais versionné) : voir `booking/.env.example` et `docs/RENDEZ-VOUS.md`.

## Mettre en ligne

```bash
DEPLOY_HOST=root@<ip-du-vps> NUXT_PUBLIC_SITE_URL=https://www.domaine.fr deploy/deploy.sh
```

Le script refuse de partir si des modifications ne sont pas enregistrées, ou si la copie est en retard sur le serveur git (`deploy/git-a-jour.sh`). Il n'envoie les pages qu'à la première mise en ligne : ensuite, elles partent de l'ordinateur de Léa (`npm run publier`), qui récupère votre code sur GitHub à chaque publication et y envoie ses pages (`docs/CONTENU.md`). Avant de travailler, `git pull --rebase`.

Préparation du VPS (une fois), certificat et clés du service : `docs/RENDEZ-VOUS.md`. Le script génère le site, l'envoie, reconstruit le conteneur du service et installe le vhost nginx (`deploy/nginx.conf`, `deploy/headers.conf`), qui règle déjà les points ci-dessous.

### Hébergement : ce que règle le vhost

- **URL avec `/` final** : chaque page est générée en `chemin/index.html` ; la variante sans `/` est redirigée en 301 vers celle avec (`rewrite ^([^.]*[^/])$ $1/ permanent;`). Le domaine sans ou avec `www` est redirigé vers celui de `NUXT_PUBLIC_SITE_URL`.
- **404** : `404.html` (généré) pour les adresses inconnues.
- **En-têtes** (`deploy/headers.conf`) : HTTPS forcé (HSTS), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictive, et une `Content-Security-Policy` adaptée (le site n'appelle aucun domaine tiers : polices et images sont hébergées sur le site).
- **Cache** : `/_nuxt/` un an (noms versionnés), `/_ipx/`, `/fonts/` et `/images/` 30 jours (fichiers stables), le HTML revalidé à chaque visite.

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run generate` | Site statique dans `.output/public/` |
| `npm run typecheck` | Vérification des types (vue-tsc) |
| `npm run booking:dev` | Service de rendez-vous en local (lit `booking/.env`) ; `npm run dev` lui relaie `/api/booking` |
| `npm run booking:test` | Tests du service et de la validation commune |
| `npm run booking:check` | Types du service (le typecheck du site ne couvre pas `booking/`) |
| `npm run booking:probe -- <adresse>` | Sonde sur le vrai compte cal.com : réserve puis annule deux rendez-vous |
| `npm run contenu -- <commande>` | Outil de contenu : compare le dossier de Léa à ce qui est publié, lit ses textes, importe ses photos (`docs/CONTENU.md`) |
| `npm run publier` | Publie les pages depuis l'ordinateur de Léa (récupération du code, génération, recette, envoi, sauvegarde sur GitHub) ; réglages écrits par `deploy/installer.sh` dans `deploy/.env.publication` |
| `npm run paquet -- <url du site>` | Fabrique le zip à envoyer à Léa pour installer le site sur son ordinateur (Mac ou PC) (`deploy/empaqueter.sh`, `docs/CONTENU.md`) |
| `npm run images` | Recopie et renomme les images de la maquette dans `public/images/`, génère `app/data/images.json` (dimensions, photos du dossier de Léa comprises) et les fonds WebP |
| `npm run maquettes` | Affiche les maquettes comme sur le canvas : http://127.0.0.1:4401/C-Pervenche.dc.html |

Outils de comparaison (`tools/`, Google Chrome requis) :

- `node tools/shoot.mjs <url> <png> --selector=<css> --width=1440 --hide=header` : capture d'une section, sur la maquette ou sur le site ;
- `node tools/measure.mjs <url> <largeur> "<expression JS>"` : mesure dans la page ;
- `node tools/check-site.mjs <url> [--browser]` : recette de toutes les pages (statut, titre, description, h1, canonique, Open Graph, JSON-LD, liens « # », mentions entre crochets ; avec `--browser`, débordement à 390 px et erreurs console). À lancer sur le site généré, servi par exemple avec `cd .output/public && python3 -m http.server 4500` ;
- `python3 tools/build-css.py` : régénère la CSS des maquettes (`app/assets/css/maquette/`) ;
- `node tools/css-dead.mjs http://127.0.0.1:4401` : repère les règles CSS des maquettes qui ne servent plus.

## Organisation

```
app/
  pages/                 une page par URL (voir app/data/pages.ts)
  components/            sections et composants ; le nom du fichier est le nom du composant
    site/                header, footer, pré-footer, barre d'action mobile
  data/                  sources uniques : pages (chemins, titres, descriptions, dates), coordonnées,
                         menus, prestations et prix, images…
  composables/           usePageSeo : <head>, canonique, Open Graph, fil d'Ariane, JSON-LD
  assets/css/
    maquette/            CSS des maquettes desktop, générée (ne pas éditer)
    responsive/          adaptations mobile (≤ 760 px), tablette (≤ 1100 px), grand écran (≥ 1680 px)
    layout.css, utilities.css
server/routes/           sitemap.xml, robots.txt, llms.txt (depuis seo/, domaine remplacé)
shared/booking/          règles et validation de la prise de rendez-vous, communes au site et au service
booking/                 service de rendez-vous (Node 24, Docker) : cal.com, Google Agenda, surveillance
deploy/                  vhost nginx, en-têtes, script de mise en ligne sur le VPS
public/                  polices, images, icônes
maquettes/               maquettes Claude Design et leurs images (source de vérité)
tools/                   scripts de préparation et de comparaison
tools/contenu/           outil de contenu : dossier de Léa → site (npm run contenu)
contenu/                 état publié du dossier de Léa : empreintes, copie des textes, photos importées, modèle du dossier
.claude/skills/maj-contenu/  skill de Claude pour les mises à jour de Léa
.claude/skills/initialiser-projet/  skill de Claude pour l'installation sur l'ordinateur de Léa
docs/PORTAGE.md          règles pour porter une maquette en page
CLAUDE.md                règles permanentes de toute page créée ou modifiée : gabarits, aucune valeur en dur, SEO, GEO
docs/CONTENU.md          mises à jour de contenu par Léa : principe, commandes, publication, installation chez elle
docs/RENDEZ-VOUS.md      prise de rendez-vous : cal.com, surveillance, VPS, sonde, pièges
```

## Mettre à jour depuis les maquettes

1. Récupérer les fichiers `project/*.dc.html` du canvas dans `maquettes/`, et les nouvelles images dans `maquettes/assets/<id>.<ext>`.
2. Nommer chaque nouvelle image dans `tools/image-names.json`, puis `npm run images`.
3. Si la CSS des maquettes a changé : `npm run maquettes`, `python3 tools/build-css.py --rules`, `node tools/css-dead.mjs http://127.0.0.1:4401`, `python3 tools/build-css.py`.
4. Reporter les changements de balisage et de texte dans les pages, en suivant `docs/PORTAGE.md`.
5. Quand un texte change, mettre à jour la date `updated` de la page dans `app/data/pages.ts` (sitemap, date des guides).

## Avant la mise en ligne

Points bloquants, détaillés dans `HANDOFF-SEO.md` §1 :

- **Témoignages fictifs** (accueil et page Témoignages) : à remplacer par de vrais témoignages, avec accord écrit, ou à masquer.
- **Mentions légales** : les mentions entre crochets sont à remplir par Léa (forme juridique, SIRET, assurance, hébergeur…).
- **Numéro d'inscription à l'Ordre** : à ajouter (mentions légales et « Qui suis-je »).
- **Contact** : la prise de rendez-vous est prête, il manque le compte cal.com de Léa, la surveillance et le VPS (`docs/RENDEZ-VOUS.md`), ainsi que ses choix : durée et horaires du rendez-vous découverte, modes proposés (visio, téléphone). Les mentions légales signalent le passage par cal.com : la mention sur les transferts hors UE est à valider. Le service d'envoi du formulaire de message (`NUXT_PUBLIC_CONTACT_ENDPOINT`) reste à choisir.
- **Fiche Google Business** : à créer, puis renseigner `googleBusinessUrl` dans `app/data/site.ts` (le footer affiche « [à venir] » d'ici là).
- **Domaine** : à fixer (`NUXT_PUBLIC_SITE_URL`).
