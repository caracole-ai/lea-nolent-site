#!/usr/bin/env bash
# Installe le site sur l'ordinateur de Léa, pour qu'elle le mette à jour et le publie avec Claude.
# Mac, ou PC Windows avec Git pour Windows (https://git-scm.com/download/win), qui apporte git et bash.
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
# La partie Windows n'a jamais tourné sur un vrai PC (docs/CONTENU.md, « Installer chez Léa »).
# Plusieurs VPS sur le compte : VPS_ID=<id>.
set -euo pipefail
cd "$(dirname "$0")/.."

INSTALL_FILE=deploy/.env.installation
ENV_FILE=deploy/.env.publication
# shellcheck source=deploy/acces.sh
source deploy/acces.sh
TOKEN_FILE="$CONFIG_DIR/hostinger.token"
NODE_MAJEUR=22
NODE_DIR="$HOME/.local/node"
case "$(uname -s)" in
  Darwin) OS=mac ;;
  MINGW* | MSYS*) OS=windows ;;
  *) echo "Système non prévu : $(uname -s). Il faut un Mac, ou un PC Windows avec Git pour Windows." >&2; exit 1 ;;
esac
# API publique de Hostinger ; HOSTINGER_API_URL ne sert qu'aux essais du script.
API="${HOSTINGER_API_URL:-https://developers.hostinger.com}"

# 0a. L'emplacement : n'importe où sur l'ordinateur, sauf un dossier synchronisé (iCloud, Dropbox, Google
#     Drive, OneDrive). La synchronisation abîmerait le site : des dizaines de milliers de petits fichiers,
#     et un historique git. Sur Mac, Bureau et Documents ne sont refusés que si iCloud les synchronise ;
#     sur Windows, ils le sont quand OneDrive les a pris (leur chemin passe alors par « OneDrive »).
ICI="$(pwd -P)"
synchronise() {
  case "$ICI/" in
    "$HOME/Library/Mobile Documents/"* | "$HOME/Library/CloudStorage/"* | */Dropbox/* | */"Google Drive"/* | */"Mon Drive"/* | */"My Drive"/* | */OneDrive*/* | */iCloudDrive/*) return 0 ;;
    "$HOME/Desktop/"*) if [[ "$(defaults read com.apple.finder FXICloudDriveDesktop 2>/dev/null)" == 1 ]]; then return 0; fi ;;
    "$HOME/Documents/"*) if [[ "$(defaults read com.apple.finder FXICloudDriveDocuments 2>/dev/null)" == 1 ]]; then return 0; fi ;;
  esac
  [[ "$OS" == mac ]] || return 1
  # la réponse de macOS lui-même : ce dossier est-il stocké dans iCloud ?
  [[ "$(osascript -l JavaScript -e 'function run(a){ObjC.import("Foundation");var u=$.NSURL.fileURLWithPath(a[0]);var v=Ref();u.getResourceValueForKeyError(v,$.NSURLIsUbiquitousItemKey,null);return v[0].boolValue?"oui":"non"}' "$ICI" 2>/dev/null)" == oui ]]
}
if synchronise; then
  echo "Ce dossier est synchronisé (iCloud, OneDrive ou un autre service) : le site ne peut pas y fonctionner." >&2
  echo "Le déplacer dans un dossier qui ne l'est pas, par exemple le dossier personnel (Mac : Finder, menu Aller > Départ ; Windows : C:\\Utilisateurs\\<son nom>), rouvrir Claude sur le dossier déplacé, puis redemander l'initialisation." >&2
  exit 4
fi

# 0b. git : outils de développement de macOS ; sur Windows, Git pour Windows est déjà là (ce script tourne dans son bash)
if [[ "$OS" == mac ]] && ! xcode-select -p >/dev/null 2>&1; then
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

# 1. Node : l'archive officielle, dépliée dans le dossier de Léa (aucun mot de passe demandé)
if [[ "$OS" == windows ]]; then NODE_BIN="$NODE_DIR"; else NODE_BIN="$NODE_DIR/bin"; fi
export PATH="$NODE_BIN:$PATH"
node_ok() { command -v node >/dev/null && [[ "$(node -p 'process.versions.node.split(".")[0]')" -ge "$NODE_MAJEUR" ]]; }
if ! node_ok; then
  # Accolades : le bash de macOS (3.2) colle un caractère accentué au nom de la variable qui le précède.
  echo "Installation de Node $NODE_MAJEUR dans ${NODE_DIR}…"
  case "$(uname -m)" in
    arm64 | aarch64) ARCH=arm64 ;;
    x86_64) ARCH=x64 ;;
    *) echo "Processeur non reconnu : $(uname -m)" >&2; exit 1 ;;
  esac
  if [[ "$OS" == windows ]]; then SUFFIXE="win-$ARCH\.zip"; else SUFFIXE="darwin-$ARCH\.tar\.gz"; fi
  BASE="https://nodejs.org/dist/latest-v$NODE_MAJEUR.x"
  curl -fsSL "$BASE/SHASUMS256.txt" -o "$TMP/SHASUMS256.txt"
  ARCHIVE="$(grep -E " node-v[0-9.]+-$SUFFIXE$" "$TMP/SHASUMS256.txt" | awk '{print $2}')"
  [[ -n "$ARCHIVE" ]] || { echo "Archive Node introuvable sur $BASE" >&2; exit 1; }
  curl -fsSL "$BASE/$ARCHIVE" -o "$TMP/$ARCHIVE"
  # empreinte : sha256sum (Git pour Windows), sinon shasum (macOS)
  if command -v sha256sum >/dev/null; then SOMME=(sha256sum); else SOMME=(shasum -a 256); fi
  (cd "$TMP" && grep " $ARCHIVE\$" SHASUMS256.txt | "${SOMME[@]}" -c - >/dev/null)
  rm -rf "$NODE_DIR"
  mkdir -p "$NODE_DIR"
  if [[ "$OS" == windows ]]; then
    # un zip, avec un dossier en tête ; node.exe et npm sont à sa racine (pas de bin/)
    # Git pour Windows n'a pas `unzip`, et son `tar` ne lit pas les zips : celui de Windows (bsdtar) les
    # lit, PowerShell aussi (plus lent).
    mkdir -p "$TMP/node"
    TAR_WINDOWS="$(cygpath -u "${SYSTEMROOT:-C:\\Windows}")/System32/tar.exe"
    if command -v unzip >/dev/null; then
      unzip -q "$TMP/$ARCHIVE" -d "$TMP/node"
    elif [[ -x "$TAR_WINDOWS" ]]; then
      "$TAR_WINDOWS" -xf "$(cygpath -w "$TMP/$ARCHIVE")" -C "$(cygpath -w "$TMP/node")"
    else
      ZIP_WIN="$(cygpath -w "$TMP/$ARCHIVE")" DEST_WIN="$(cygpath -w "$TMP/node")" powershell.exe -NoProfile -NonInteractive -Command \
        'Expand-Archive -LiteralPath $env:ZIP_WIN -DestinationPath $env:DEST_WIN -Force'
    fi
    [[ -f "$TMP/node/${ARCHIVE%.zip}/node.exe" ]] || { echo "Archive Node non dépliée ($ARCHIVE)." >&2; exit 1; }
    rmdir "$NODE_DIR"
    mv "$TMP/node/${ARCHIVE%.zip}" "$NODE_DIR"
    # Claude lit le PATH de l'utilisateur Windows à son ouverture, pas les profils du shell
    NODE_WIN="$(cygpath -w "$NODE_DIR")" powershell.exe -NoProfile -NonInteractive -Command '
      $d = $env:NODE_WIN
      $p = [Environment]::GetEnvironmentVariable("Path", "User")
      if (-not $p) { $p = "" }
      if (($p -split ";") -notcontains $d) { [Environment]::SetEnvironmentVariable("Path", ($d + ";" + $p).TrimEnd(";"), "User") }
    '
  else
    tar -xzf "$TMP/$ARCHIVE" -C "$NODE_DIR" --strip-components 1
    LIGNE="export PATH=\"$NODE_BIN:\$PATH\""
    for RC in "$HOME/.zprofile" "$HOME/.zshrc"; do
      grep -qxF "$LIGNE" "$RC" 2>/dev/null || printf '\n# Node, pour le site de Léa Nolent (deploy/installer.sh)\n%s\n' "$LIGNE" >> "$RC"
    done
  fi
  node_ok || { echo "Node ne démarre pas après installation." >&2; exit 1; }
fi
echo "Node $(node -v)"

# 2. Dépendances du site (refaites seulement si elles ont changé), et un nom pour les enregistrements
# Les fichiers gardent leurs fins de ligne (LF, .gitattributes) : un script en CRLF ne se lance plus.
# Sur Windows, git ne suit pas le droit d'exécution, que le zip ne transporte pas.
git config core.autocrlf false
[[ "$OS" != windows ]] || git config core.filemode false
MARQUE=node_modules/.installe
if [[ "$(git hash-object package-lock.json)" != "$(cat "$MARQUE" 2>/dev/null)" ]]; then
  npm ci --no-audit --no-fund --loglevel=error
  git hash-object package-lock.json > "$MARQUE"
fi
MACHINE="$(hostname 2>/dev/null | cut -d. -f1 | tr -cd 'A-Za-z0-9-')"
MACHINE="${MACHINE:-ordinateur}"
git config user.name >/dev/null || git config user.name "Léa Nolent"
git config user.email >/dev/null || git config user.email "lea@$MACHINE.local"

# 3. La clé de publication : une seule, pour le VPS (envoi des pages) et pour GitHub (sauvegarde).
#    Le site se lit sur GitHub sans compte (https) ; seul l'envoi passe par la clé.
if [[ ! -f "$CLE" ]]; then
  ssh-keygen -q -t ed25519 -N "" -C "site-lea-nolent@$MACHINE" -f "$CLE"
fi
LECTURE="$(git remote get-url origin)"
if [[ "$LECTURE" == https://github.com/* ]]; then
  git remote set-url --push origin "git@github.com:${LECTURE#https://github.com/}"
fi
# la même commande ssh que SSH_OPTS, pour git : chaque morceau entre apostrophes (espaces du dossier personnel)
apostrophes() { printf "'%s'" "${1//\'/\'\\\'\'}"; }
GIT_SSH="ssh"
for MORCEAU in "${SSH_OPTS[@]}"; do GIT_SSH="$GIT_SSH $(apostrophes "$MORCEAU")"; done
git config core.sshCommand "$GIT_SSH"

# 4. Le VPS, trouvé avec le jeton ; la clé y est ajoutée si elle n'y est pas déjà
chmod 600 "$TOKEN_FILE"
# le jeton passe par un fichier d'en-tête, pas par la ligne de commande (visible des autres processus)
printf 'Authorization: Bearer %s\n' "$(tr -d '[:space:]' < "$TOKEN_FILE")" > "$TMP/auth"
chmod 600 "$TMP/auth"
# lancé depuis $TMP, fichiers nommés sans chemin : le curl de Windows ne lit pas un chemin « @/tmp/… »
api() { (cd "$TMP" && curl -fsS -H @auth -H 'Accept: application/json' -H 'Content-Type: application/json' "$@"); }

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
  api -X POST --data @cle.json "$CLES_URL" >/dev/null
  echo "Clé ajoutée au VPS."
fi

# 5. Réglages de publication
{
  echo "DEPLOY_HOST=root@$VM_IP"
  echo "NUXT_PUBLIC_SITE_URL=$SITE_URL"
  [[ -z "$CONTACT_ENDPOINT" ]] || echo "NUXT_PUBLIC_CONTACT_ENDPOINT=$CONTACT_ENDPOINT"
} > "$ENV_FILE"
chmod 600 "$ENV_FILE"

# 6. Les deux accès (la clé peut mettre quelques secondes à arriver sur le VPS)
VPS_OK=non
for _ in $(seq 1 12); do
  if ssh "${SSH_OPTS[@]}" "root@$VM_IP" 'test -d /var/www/lea-nolent' 2>/dev/null; then VPS_OK=oui; break; fi
  sleep 5
done
GITHUB_OK=non
# vers une branche qui n'existe pas, et sans rien envoyer : seul le droit d'écrire est vérifié
if git push --dry-run --quiet origin HEAD:refs/heads/essai-acces 2>/dev/null; then GITHUB_OK=oui; fi

echo
CHROME=non
for C in "/Applications/Google Chrome.app" "$HOME/Applications/Google Chrome.app" \
  "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" \
  "$HOME/AppData/Local/Google/Chrome/Application/chrome.exe"; do
  [[ ! -e "$C" ]] || CHROME=oui
done
if [[ "$CHROME" == non ]]; then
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
  echo "Sauvegarde GitHub : cet ordinateur n'est pas encore autorisé. Envoyer cette ligne au développeur :"
  echo
  cat "$CLE.pub"
  echo
  echo "Quand il a répondu que c'est fait, relancer."
fi
[[ "$VPS_OK" == oui && "$GITHUB_OK" == oui ]] || exit 3
echo "Installation terminée : cet ordinateur peut publier le site."
