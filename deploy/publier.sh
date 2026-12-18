#!/usr/bin/env bash
# Publie les pages du site depuis l'ordinateur de Léa (Mac ou PC Windows, mêmes commandes) : récupération du code du développeur, génération statique,
# recette, envoi sur le VPS. Ne touche ni au service de rendez-vous ni à nginx : pour eux, deploy/deploy.sh.
# Lancé par Claude (skill maj-contenu), après le « oui » de Léa :   npm run publier
#
# L'ordinateur de Léa est seul à publier les pages. Avant l'envoi, ce script récupère sur GitHub le code du
# développeur ; après, il y envoie ce que Léa vient de publier (sauvegarde, et copie pour le développeur).
# Réglages écrits par deploy/installer.sh dans deploy/.env.publication (jamais versionné) :
#   DEPLOY_HOST=root@<ip-du-vps>
#   NUXT_PUBLIC_SITE_URL=https://www.domaine.fr
#   NUXT_PUBLIC_CONTACT_ENDPOINT=…   (facultatif ; même valeur que pour deploy.sh, elle est inscrite dans les pages)
# La clé et les options ssh : deploy/acces.sh.
set -euo pipefail
cd "$(dirname "$0")/.."

ENV_FILE=deploy/.env.publication
if [[ ! -f "$ENV_FILE" ]]; then
  echo "$ENV_FILE manquant : la publication n'est pas configurée sur cet ordinateur (docs/CONTENU.md, « Installer chez Léa »)." >&2
  exit 1
fi
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a
# shellcheck source=deploy/acces.sh
source deploy/acces.sh
: "${DEPLOY_HOST:?DEPLOY_HOST manquant dans $ENV_FILE}"
: "${NUXT_PUBLIC_SITE_URL:?NUXT_PUBLIC_SITE_URL manquant dans $ENV_FILE}"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Des modifications ne sont pas enregistrées (git status) : les enregistrer (commit) avant de publier." >&2
  git status --short >&2
  exit 1
fi

# Le code du développeur (dépôt public, lu sans compte). Un conflit : on n'envoie rien.
if git remote get-url origin >/dev/null 2>&1; then
  AVANT="$(git rev-parse HEAD)"
  if ! git pull --rebase --quiet; then
    git rebase --abort 2>/dev/null || true
    echo "Code du développeur non récupéré (pas de connexion, ou conflit avec les dernières modifications) : rien n'est publié." >&2
    exit 1
  fi
  if ! git diff --quiet "$AVANT" HEAD -- package-lock.json; then
    npm ci --no-audit --no-fund --loglevel=error
  fi
fi

npm run generate

# Recette sur le site généré, servi en local : rien ne part si une page pose problème.
PORT=4510
node tools/servir.mjs .output/public "$PORT" >/dev/null 2>&1 &
SERVEUR=$!
trap 'kill "$SERVEUR" 2>/dev/null || true' EXIT
for _ in $(seq 1 20); do curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
node tools/check-site.mjs "http://127.0.0.1:$PORT"

# Envoi : une archive par ssh (Windows n'a pas rsync), dépliée à côté du site, puis mise en place par le
# rsync du VPS. Les pages en ligne ne changent qu'une fois l'archive arrivée entière.
COPYFILE_DISABLE=1 tar --no-xattrs -czf - -C .output/public . | ssh "${SSH_OPTS[@]}" "$DEPLOY_HOST" '
  set -e
  ENVOI=/var/www/lea-nolent.envoi
  rm -rf "$ENVOI" && mkdir -p "$ENVOI"
  tar -xzf - -C "$ENVOI" --no-same-owner
  chmod -R u=rwX,go=rX "$ENVOI"
  test -f "$ENVOI/index.html"
  rsync -a --delete "$ENVOI/" /var/www/lea-nolent/
  rm -rf "$ENVOI"
'
curl -fsS -o /dev/null -w "En ligne : %{http_code} sur $NUXT_PUBLIC_SITE_URL/\n" "$NUXT_PUBLIC_SITE_URL/"

# Sauvegarde sur GitHub. Le site est déjà en ligne : un échec ici ne l'annule pas, il se rattrape
# à la publication suivante, mais il faut le signaler au développeur.
if git remote get-url origin >/dev/null 2>&1; then
  if git push --quiet origin HEAD; then
    echo "Sauvegarde GitHub : faite."
  else
    echo "Sauvegarde GitHub : NON FAITE (le site, lui, est bien en ligne). À signaler au développeur." >&2
  fi
fi
