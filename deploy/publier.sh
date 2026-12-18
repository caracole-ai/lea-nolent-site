#!/usr/bin/env bash
# Publie les pages du site (contenu seulement) : génération statique, recette, envoi sur le VPS.
# Ne touche ni au service de rendez-vous ni à nginx : pour eux, deploy/deploy.sh.
# Lancé par Léa via Claude (skill maj-contenu), ou à la main :   npm run publier
#
# Réglages de la machine dans deploy/.env.publication (jamais versionné) :
#   DEPLOY_HOST=publication@<ip-du-vps>   (utilisateur sans droits d'administration, docs/RENDEZ-VOUS.md §3)
#   NUXT_PUBLIC_SITE_URL=https://www.domaine.fr
#   NUXT_PUBLIC_CONTACT_ENDPOINT=…   (facultatif ; même valeur que pour deploy.sh, elle est inscrite dans les pages)
set -euo pipefail
cd "$(dirname "$0")/.."

ENV_FILE=deploy/.env.publication
if [[ ! -f "$ENV_FILE" ]]; then
  echo "$ENV_FILE manquant : la publication n'est pas configurée sur cette machine (docs/CONTENU.md, « Installer chez Léa »)." >&2
  exit 1
fi
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a
: "${DEPLOY_HOST:?DEPLOY_HOST manquant dans $ENV_FILE}"
: "${NUXT_PUBLIC_SITE_URL:?NUXT_PUBLIC_SITE_URL manquant dans $ENV_FILE}"

bash deploy/git-a-jour.sh

npm run generate

# Recette sur le site généré, servi en local : rien ne part si une page pose problème.
PORT=4510
python3 -m http.server "$PORT" --bind 127.0.0.1 -d .output/public >/dev/null 2>&1 &
SERVEUR=$!
trap 'kill "$SERVEUR" 2>/dev/null || true' EXIT
for _ in $(seq 1 20); do curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
node tools/check-site.mjs "http://127.0.0.1:$PORT"

rsync -a --delete .output/public/ "$DEPLOY_HOST:/var/www/lea-nolent/"
curl -fsS -o /dev/null -w "En ligne : %{http_code} sur $NUXT_PUBLIC_SITE_URL/\n" "$NUXT_PUBLIC_SITE_URL/"

if git remote get-url origin >/dev/null 2>&1; then
  git push --quiet origin HEAD
  echo "Historique envoyé sur le serveur git."
fi
