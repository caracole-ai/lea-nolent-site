#!/usr/bin/env bash
# Publie les pages du site depuis le Mac de Léa : récupération du code du développeur, génération statique,
# recette, envoi sur le VPS. Ne touche ni au service de rendez-vous ni à nginx : pour eux, deploy/deploy.sh.
# Lancé par Claude (skill maj-contenu), après le « oui » de Léa :   npm run publier
#
# Le Mac de Léa est seul à publier les pages. Avant l'envoi, ce script récupère sur GitHub le code du
# développeur ; après, il y envoie ce que Léa vient de publier (sauvegarde, et copie pour le développeur).
# Réglages écrits par deploy/installer.sh dans deploy/.env.publication (jamais versionné) :
#   DEPLOY_HOST=root@<ip-du-vps>
#   DEPLOY_SSH="ssh -i <clé> …"
#   NUXT_PUBLIC_SITE_URL=https://www.domaine.fr
#   NUXT_PUBLIC_CONTACT_ENDPOINT=…   (facultatif ; même valeur que pour deploy.sh, elle est inscrite dans les pages)
set -euo pipefail
cd "$(dirname "$0")/.."

ENV_FILE=deploy/.env.publication
if [[ ! -f "$ENV_FILE" ]]; then
  echo "$ENV_FILE manquant : la publication n'est pas configurée sur ce Mac (docs/CONTENU.md, « Installer chez Léa »)." >&2
  exit 1
fi
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a
: "${DEPLOY_HOST:?DEPLOY_HOST manquant dans $ENV_FILE}"
: "${DEPLOY_SSH:?DEPLOY_SSH manquant dans $ENV_FILE}"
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
python3 -m http.server "$PORT" --bind 127.0.0.1 -d .output/public >/dev/null 2>&1 &
SERVEUR=$!
trap 'kill "$SERVEUR" 2>/dev/null || true' EXIT
for _ in $(seq 1 20); do curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
node tools/check-site.mjs "http://127.0.0.1:$PORT"

rsync -a --delete -e "$DEPLOY_SSH" .output/public/ "$DEPLOY_HOST:/var/www/lea-nolent/"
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
