#!/usr/bin/env bash
# Installe le site sur le Mac de Léa, pour qu'elle le mette à jour et le publie avec Claude.
# Lancé par Claude quand Léa dit « Initialise le projet » (skill initialiser-projet), dans le dossier
# du paquet qu'elle a dézippé (deploy/empaqueter.sh, docs/CONTENU.md « Installer chez Léa ») :
#
#   bash deploy/installer.sh
#
# Réglages : l'adresse du site, dans deploy/.env.installation (glissé dans le paquet), et le jeton d'API
# Hostinger, que Léa donne à Claude, dans ~/.config/lea-nolent/hostinger.token.
# Le script installe Node si besoin (dans le dossier de Léa, sans mot de passe) et les dépendances,
# crée la clé de publication, la fait accepter par le VPS grâce au jeton, écrit deploy/.env.publication,
# puis vérifie les deux accès : le VPS (envoi des pages) et GitHub (sauvegarde). Rien n'est écrit dans ~/.ssh.
# Il se relance sans risque, autant de fois qu'il faut, et dit à chaque fois ce qui reste à faire.
# Codes de sortie : 2 outils macOS à installer, 3 un accès manque, 4 dossier mal placé, 1 autre erreur.
# Plusieurs VPS sur le compte : VPS_ID=<id>.
set -euo pipefail
cd "$(dirname "$0")/.."

INSTALL_FILE=deploy/.env.installation
ENV_FILE=deploy/.env.publication
CONFIG_DIR="$HOME/.config/lea-nolent"
TOKEN_FILE="$CONFIG_DIR/hostinger.token"
CLE="$CONFIG_DIR/cle"
KNOWN_HOSTS="$CONFIG_DIR/known_hosts"
SSH_CMD="ssh -i $CLE -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=$KNOWN_HOSTS -o ConnectTimeout=15"
NODE_MAJEUR=22
NODE_DIR="$HOME/.local/node"
# API publique de Hostinger ; HOSTINGER_API_URL ne sert qu'aux essais du script.
API="${HOSTINGER_API_URL:-https://developers.hostinger.com}"

# 0a. L'emplacement : n'importe où sur le Mac, sauf un dossier synchronisé (iCloud, Dropbox, Google Drive,
#     OneDrive). La synchronisation abîmerait le site : des dizaines de milliers de petits fichiers, et un
#     historique git. Bureau et Documents ne sont refusés que si iCloud les synchronise.
ICI="$(pwd -P)"
synchronise() {
  case "$ICI/" in
    "$HOME/Library/Mobile Documents/"* | "$HOME/Library/CloudStorage/"* | */Dropbox/* | */"Google Drive"/* | */OneDrive*/*) return 0 ;;
    "$HOME/Desktop/"*) if [[ "$(defaults read com.apple.finder FXICloudDriveDesktop 2>/dev/null)" == 1 ]]; then return 0; fi ;;
    "$HOME/Documents/"*) if [[ "$(defaults read com.apple.finder FXICloudDriveDocuments 2>/dev/null)" == 1 ]]; then return 0; fi ;;
  esac
  # la réponse de macOS lui-même : ce dossier est-il stocké dans iCloud ?
  [[ "$(osascript -l JavaScript -e 'function run(a){ObjC.import("Foundation");var u=$.NSURL.fileURLWithPath(a[0]);var v=Ref();u.getResourceValueForKeyError(v,$.NSURLIsUbiquitousItemKey,null);return v[0].boolValue?"oui":"non"}' "$ICI" 2>/dev/null)" == oui ]]
}
if synchronise; then
  echo "Ce dossier est synchronisé (iCloud, ou un autre service) : le site ne peut pas y fonctionner." >&2
  echo "Le glisser dans un dossier qui ne l'est pas, par exemple le dossier personnel (Finder, menu Aller > Départ), rouvrir Claude sur le dossier déplacé, puis redemander l'initialisation." >&2
  exit 4
fi

# 0b. git (outils de développement de macOS)
if ! xcode-select -p >/dev/null 2>&1; then
  xcode-select --install >/dev/null 2>&1 || true
  echo "macOS propose d'installer les « outils de développement en ligne de commande » (pour git) :" >&2
  echo "cliquer Installer, attendre la fin (10 à 20 minutes), puis relancer." >&2
  exit 2
fi

# 0c. L'adresse du site (réglages du paquet) et le jeton Hostinger, que Léa donne à Claude
mkdir -p "$CONFIG_DIR"
chmod 700 "$CONFIG_DIR"
SITE_URL=""
CONTACT_ENDPOINT=""
if [[ -f "$INSTALL_FILE" ]]; then
  # shellcheck disable=SC1090
  source "$INSTALL_FILE"
fi
[[ -n "$SITE_URL" ]] || { echo "Adresse du site manquante : SITE_URL dans $INSTALL_FILE (paquet incomplet, à refaire par le développeur)." >&2; exit 1; }
[[ -s "$TOKEN_FILE" ]] || { echo "Jeton Hostinger manquant : le demander à Léa et l'écrire dans $TOKEN_FILE, puis relancer." >&2; exit 1; }

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# 1. Node
export PATH="$NODE_DIR/bin:$PATH"
node_ok() { command -v node >/dev/null && [[ "$(node -p 'process.versions.node.split(".")[0]')" -ge "$NODE_MAJEUR" ]]; }
if ! node_ok; then
  # Accolades : le bash de macOS (3.2) colle un caractère accentué au nom de la variable qui le précède.
  echo "Installation de Node $NODE_MAJEUR dans ${NODE_DIR}…"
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

# 2. Dépendances du site (refaites seulement si elles ont changé), et un nom pour les enregistrements
MARQUE=node_modules/.installe
if [[ "$(shasum package-lock.json)" != "$(cat "$MARQUE" 2>/dev/null)" ]]; then
  npm ci --no-audit --no-fund --loglevel=error
  shasum package-lock.json > "$MARQUE"
fi
git config user.name >/dev/null || git config user.name "Léa Nolent"
git config user.email >/dev/null || git config user.email "lea@$(hostname -s).local"

# 3. La clé de publication : une seule, pour le VPS (envoi des pages) et pour GitHub (sauvegarde).
#    Le site se lit sur GitHub sans compte (https) ; seul l'envoi passe par la clé.
if [[ ! -f "$CLE" ]]; then
  ssh-keygen -q -t ed25519 -N "" -C "site-lea-nolent@$(hostname -s)" -f "$CLE"
fi
LECTURE="$(git remote get-url origin)"
if [[ "$LECTURE" == https://github.com/* ]]; then
  git remote set-url --push origin "git@github.com:${LECTURE#https://github.com/}"
fi
git config core.sshCommand "$SSH_CMD"

# 4. Le VPS, trouvé avec le jeton ; la clé y est ajoutée si elle n'y est pas déjà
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
  echo "DEPLOY_SSH=\"$SSH_CMD\""
  echo "NUXT_PUBLIC_SITE_URL=$SITE_URL"
  [[ -z "$CONTACT_ENDPOINT" ]] || echo "NUXT_PUBLIC_CONTACT_ENDPOINT=$CONTACT_ENDPOINT"
} > "$ENV_FILE"
chmod 600 "$ENV_FILE"

# 6. Les deux accès (la clé peut mettre quelques secondes à arriver sur le VPS)
VPS_OK=non
for _ in $(seq 1 12); do
  if $SSH_CMD "root@$VM_IP" 'test -d /var/www/lea-nolent' 2>/dev/null; then VPS_OK=oui; break; fi
  sleep 5
done
GITHUB_OK=non
# vers une branche qui n'existe pas, et sans rien envoyer : seul le droit d'écrire est vérifié
if git push --dry-run --quiet origin HEAD:refs/heads/essai-acces 2>/dev/null; then GITHUB_OK=oui; fi

echo
if [[ ! -d "/Applications/Google Chrome.app" && ! -d "$HOME/Applications/Google Chrome.app" ]]; then
  echo "À installer : Google Chrome (https://www.google.com/chrome/). Claude s'en sert pour regarder les pages avant de les montrer."
fi
if [[ "$VPS_OK" == oui ]]; then
  echo "Serveur du site : accès OK."
else
  echo "Serveur du site : accès refusé, ou /var/www/lea-nolent n'existe pas (VPS pas encore préparé : docs/RENDEZ-VOUS.md §3)."
fi
if [[ "$GITHUB_OK" == oui ]]; then
  echo "Sauvegarde GitHub : accès OK."
else
  echo "Sauvegarde GitHub : ce Mac n'est pas encore autorisé. Envoyer cette ligne au développeur :"
  echo
  cat "$CLE.pub"
  echo
  echo "Quand il a répondu que c'est fait, relancer."
fi
[[ "$VPS_OK" == oui && "$GITHUB_OK" == oui ]] || exit 3
echo "Installation terminée : ce Mac peut publier le site."
