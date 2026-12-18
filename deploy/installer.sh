#!/usr/bin/env bash
# Prépare le Mac de Léa pour publier son site. Une fois, lancé par Claude (docs/CONTENU.md, « Installer chez Léa ») :
#
#   bash deploy/installer.sh https://www.domaine.fr [adresse-du-service-de-contact]
#
# Avant : le jeton d'API Hostinger de Léa dans ~/.config/lea-nolent/hostinger.token.
# Le script installe Node si besoin (dans le dossier de Léa, sans mot de passe), les dépendances du site,
# crée une clé de publication et la fait accepter par le VPS grâce au jeton, puis écrit
# deploy/.env.publication. Rien n'est écrit dans ~/.ssh. On peut le relancer sans risque.
# Plusieurs VPS sur le compte : préciser lequel avec VPS_ID=<id>.
set -euo pipefail
cd "$(dirname "$0")/.."

SITE_URL="${1:?Adresse du site manquante (ex. https://www.domaine.fr)}"
CONTACT_ENDPOINT="${2:-}"
CONFIG_DIR="$HOME/.config/lea-nolent"
TOKEN_FILE="$CONFIG_DIR/hostinger.token"
CLE="$CONFIG_DIR/vps"
KNOWN_HOSTS="$CONFIG_DIR/known_hosts"
NODE_MAJEUR=22
NODE_DIR="$HOME/.local/node"
# API publique de Hostinger ; HOSTINGER_API_URL ne sert qu'aux essais du script.
API="${HOSTINGER_API_URL:-https://developers.hostinger.com}"
ENV_FILE=deploy/.env.publication

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# 1. Node
export PATH="$NODE_DIR/bin:$PATH"
node_ok() { command -v node >/dev/null && [[ "$(node -p 'process.versions.node.split(".")[0]')" -ge "$NODE_MAJEUR" ]]; }
if ! node_ok; then
  echo "Installation de Node $NODE_MAJEUR dans $NODE_DIR…"
  case "$(uname -m)" in
    arm64) ARCH=arm64 ;;
    x86_64) ARCH=x64 ;;
    *) echo "Processeur non reconnu : $(uname -m)" >&2; exit 1 ;;
  esac
  BASE="https://nodejs.org/dist/latest-v$NODE_MAJEUR.x"
  curl -fsSL "$BASE/SHASUMS256.txt" -o "$TMP/SHASUMS256.txt"
  ARCHIVE="$(grep -E " node-v[0-9.]+-darwin-$ARCH\.tar\.gz$" "$TMP/SHASUMS256.txt" | awk '{print $2}')"
  [[ -n "$ARCHIVE" ]] || { echo "Archive Node introuvable sur $BASE" >&2; exit 1; }
  curl -fsSL "$BASE/$ARCHIVE" -o "$TMP/$ARCHIVE"
  (cd "$TMP" && grep " $ARCHIVE\$" SHASUMS256.txt | shasum -a 256 -c - >/dev/null)
  rm -rf "$NODE_DIR"
  mkdir -p "$NODE_DIR"
  tar -xzf "$TMP/$ARCHIVE" -C "$NODE_DIR" --strip-components 1
  LIGNE="export PATH=\"$NODE_DIR/bin:\$PATH\""
  for RC in "$HOME/.zprofile" "$HOME/.zshrc"; do
    grep -qxF "$LIGNE" "$RC" 2>/dev/null || printf '\n# Node, pour le site de Léa Nolent (deploy/installer.sh)\n%s\n' "$LIGNE" >> "$RC"
  done
  node_ok || { echo "Node ne démarre pas après installation." >&2; exit 1; }
fi
echo "Node $(node -v)"

# 2. Dépendances du site, et un nom pour les enregistrements (ils restent sur ce Mac)
npm ci --no-audit --no-fund --loglevel=error
git config user.name >/dev/null || git config user.name "Léa Nolent"
git config user.email >/dev/null || git config user.email "lea@$(hostname -s).local"

# 3. Le VPS, trouvé avec le jeton
[[ -s "$TOKEN_FILE" ]] || { echo "Jeton Hostinger manquant : $TOKEN_FILE" >&2; exit 1; }
chmod 700 "$CONFIG_DIR"
chmod 600 "$TOKEN_FILE"
# le jeton passe par un fichier d'en-tête, pas par la ligne de commande (visible des autres processus)
printf 'Authorization: Bearer %s\n' "$(tr -d '[:space:]' < "$TOKEN_FILE")" > "$TMP/auth"
chmod 600 "$TMP/auth"
api() { curl -fsS -H @"$TMP/auth" -H 'Accept: application/json' -H 'Content-Type: application/json' "$@"; }

VM="$(api "$API/api/vps/v1/virtual-machines" | VPS_ID="${VPS_ID:-}" node -e '
  const j = JSON.parse(require("fs").readFileSync(0, "utf8"))
  let vms = Array.isArray(j) ? j : (j.data ?? [])
  if (process.env.VPS_ID) vms = vms.filter(v => String(v.id) === process.env.VPS_ID)
  const ip = v => (v.ipv4 ?? [])[0]?.address ?? "?"
  if (vms.length !== 1) {
    console.error(vms.length ? "Plusieurs VPS : relancer avec VPS_ID=<id>." : "Aucun VPS trouvé sur ce compte.")
    for (const v of vms) console.error(`  ${v.id}  ${v.hostname ?? ""}  ${ip(v)}`)
    process.exit(1)
  }
  console.log(vms[0].id, ip(vms[0]))
')"
read -r VM_ID VM_IP <<< "$VM"
[[ "$VM_IP" != "?" ]] || { echo "Le VPS $VM_ID n'a pas d'adresse IPv4." >&2; exit 1; }
echo "VPS $VM_ID ($VM_IP)"

# 4. La clé de publication, ajoutée au VPS si elle n'y est pas déjà
if [[ ! -f "$CLE" ]]; then
  ssh-keygen -q -t ed25519 -N "" -C "publication-site-lea-nolent@$(hostname -s)" -f "$CLE"
fi
CLES_URL="$API/api/vps/v1/virtual-machines/$VM_ID/ssh-keys"
if api "$CLES_URL" | CLE_PUB="$(cat "$CLE.pub")" node -e '
  const j = JSON.parse(require("fs").readFileSync(0, "utf8"))
  const cles = Array.isArray(j) ? j : (j.data ?? [])
  const coeur = k => String(k).trim().split(/\s+/).slice(0, 2).join(" ")
  process.exit(cles.some(c => coeur(c.key) === coeur(process.env.CLE_PUB)) ? 0 : 1)
'; then
  echo "Clé déjà acceptée par le VPS."
else
  CLE_PUB="$(cat "$CLE.pub")" node -e 'console.log(JSON.stringify({ keys: [process.env.CLE_PUB.trim()] }))' > "$TMP/cle.json"
  api -X POST --data @"$TMP/cle.json" "$CLES_URL" >/dev/null
  echo "Clé ajoutée au VPS."
fi

# 5. Réglages de publication
{
  echo "DEPLOY_HOST=root@$VM_IP"
  echo "DEPLOY_SSH=\"ssh -i $CLE -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=$KNOWN_HOSTS -o ConnectTimeout=15\""
  echo "NUXT_PUBLIC_SITE_URL=$SITE_URL"
  [[ -z "$CONTACT_ENDPOINT" ]] || echo "NUXT_PUBLIC_CONTACT_ENDPOINT=$CONTACT_ENDPOINT"
} > "$ENV_FILE"
chmod 600 "$ENV_FILE"

# 6. Essai de connexion (la clé peut mettre quelques secondes à arriver sur le VPS)
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a
for i in $(seq 1 12); do
  if $DEPLOY_SSH "$DEPLOY_HOST" 'test -d /var/www/lea-nolent' 2>/dev/null; then
    echo "Connexion au VPS : OK. Le Mac de Léa peut publier (npm run publier)."
    exit 0
  fi
  sleep 5
done
echo "Le VPS refuse la connexion, ou /var/www/lea-nolent n'existe pas (VPS pas encore préparé : docs/RENDEZ-VOUS.md §3)." >&2
exit 1
