#!/usr/bin/env bash
# Met le site de Léa Nolent en ligne sur son VPS Hostinger : pages (première mise en ligne seulement),
# service de rendez-vous (Docker), puis vhost et en-têtes nginx. nginx n'est rechargé qu'après un
# `nginx -t` réussi. Préparation du VPS (une fois) et certificat : docs/RENDEZ-VOUS.md, « Le VPS ».
#
#   DEPLOY_HOST=root@<ip-du-vps> NUXT_PUBLIC_SITE_URL=https://www.domaine.fr deploy/deploy.sh
#
# Aucune valeur par défaut : une variable manquante arrête le script.
set -euo pipefail
: "${DEPLOY_HOST:?DEPLOY_HOST manquant (ex. root@<ip-du-vps>)}"
: "${NUXT_PUBLIC_SITE_URL:?NUXT_PUBLIC_SITE_URL manquant (ex. https://www.domaine.fr)}"
cd "$(dirname "$0")/.."

# Domaine canonique et autre variante (avec ou sans www), redirigée vers lui.
HOST="${NUXT_PUBLIC_SITE_URL#https://}"
HOST="${HOST%%/*}"
if [[ "$HOST" == www.* ]]; then ALT_HOST="${HOST#www.}"; else ALT_HOST="www.$HOST"; fi
# Où le formulaire de contact a le droit d'envoyer (CSP form-action) : mailto:, et le service
# d'envoi s'il est configuré.
FORM_ACTION="'self' mailto:"
if [[ -n "${NUXT_PUBLIC_CONTACT_ENDPOINT:-}" ]]; then
  ENDPOINT_ORIGIN="$(node -e 'console.log(new URL(process.argv[1]).origin)' "$NUXT_PUBLIC_CONTACT_ENDPOINT")"
  FORM_ACTION="$FORM_ACTION $ENDPOINT_ORIGIN"
fi

# Copie à jour et tout enregistré (deploy/git-a-jour.sh).
bash deploy/git-a-jour.sh

npm run booking:test

# Les pages : envoyées d'ici à la première mise en ligne seulement. Ensuite, elles partent de l'ordinateur de Léa
# (npm run publier), seul à avoir ses mises à jour : les renvoyer d'ici les effacerait en ligne.
if ssh "$DEPLOY_HOST" 'test -f /var/www/lea-nolent/index.html'; then
  echo "Pages déjà en ligne : non renvoyées (elles sont publiées depuis l'ordinateur de Léa)."
else
  npm run generate
  rsync -a --delete .output/public/ "$DEPLOY_HOST:/var/www/lea-nolent/"
fi

# Le service de rendez-vous : sources seulement ; le .env vit sur le VPS, déposé une fois à la main
# (docs/RENDEZ-VOUS.md) — sans lui, le déploiement s'arrête ici.
ssh "$DEPLOY_HOST" 'mkdir -p /opt/lea-nolent-booking/shared && test -f /opt/lea-nolent-booking/booking/.env'
rsync -a --delete --exclude .env --exclude '*.test.ts' booking/ "$DEPLOY_HOST:/opt/lea-nolent-booking/booking/"
rsync -a --delete --exclude '*.test.ts' shared/booking/ "$DEPLOY_HOST:/opt/lea-nolent-booking/shared/booking/"
scp -q package.json .dockerignore "$DEPLOY_HOST:/opt/lea-nolent-booking/"
ssh "$DEPLOY_HOST" 'cd /opt/lea-nolent-booking/booking && docker compose up -d --build'

# vhost et en-têtes, modèles remplis ici
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
sed -e "s/__HOST__/$HOST/g" -e "s/__ALT_HOST__/$ALT_HOST/g" deploy/nginx.conf > "$TMP/nginx.conf"
sed -e "s#__FORM_ACTION__#$FORM_ACTION#" deploy/headers.conf > "$TMP/headers.conf"
scp -q "$TMP/nginx.conf" "$DEPLOY_HOST:/etc/nginx/sites-available/lea-nolent"
scp -q "$TMP/headers.conf" "$DEPLOY_HOST:/etc/nginx/snippets/lea-nolent-headers.conf"
ssh "$DEPLOY_HOST" 'ln -sfn /etc/nginx/sites-available/lea-nolent /etc/nginx/sites-enabled/lea-nolent && nginx -t && systemctl reload nginx'

# Le service répond, en local sur le VPS puis de l'extérieur ; le site aussi.
ssh "$DEPLOY_HOST" 'for i in $(seq 1 15); do curl -fsS http://127.0.0.1:3400/api/booking/health && exit 0; sleep 2; done; exit 1'
curl -fsS "https://$HOST/api/booking/health"
curl -fsS -o /dev/null -w "accueil : %{http_code}\n" "https://$HOST/"
