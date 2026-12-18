#!/usr/bin/env bash
# Fabrique le paquet à envoyer à Léa : un zip du site, prêt à être ouvert dans Claude.
# Sur la machine du développeur (docs/CONTENU.md, « Installer chez Léa ») :
#
#   npm run paquet -- https://www.domaine.fr [adresse-du-service-de-contact]
#
# Le paquet est une copie du dépôt GitHub (avec son historique, pour que Léa reçoive ensuite le code
# du développeur et sauvegarde ses pages), plus deploy/.env.installation : l'adresse du site.
# Aucun secret dedans : le jeton Hostinger, c'est Léa qui le donne à Claude pendant l'initialisation.
# Résultat : paquet/site-lea-nolent.zip (jamais versionné).
set -euo pipefail
cd "$(dirname "$0")/.."

SITE_URL="${1:?Adresse du site manquante (ex. https://www.domaine.fr)}"
CONTACT_ENDPOINT="${2:-}"
[[ "$SITE_URL" == https://* ]] || { echo "L'adresse du site doit commencer par https://" >&2; exit 1; }
NOM=site-lea-nolent
SORTIE="paquet/$NOM.zip"

# Le paquet part de GitHub, lu sans compte : c'est de là que l'ordinateur de Léa recevra la suite.
DEPOT="$(git remote get-url origin)"
case "$DEPOT" in git@github.com:*) DEPOT="https://github.com/${DEPOT#git@github.com:}" ;; esac
git fetch --quiet origin
BRANCHE="$(git rev-parse --abbrev-ref HEAD)"
if [[ -n "$(git status --porcelain)" || "$(git rev-parse HEAD)" != "$(git rev-parse "origin/$BRANCHE")" ]]; then
  echo "Cette copie a du travail qui n'est pas sur GitHub (git status, git push) : le paquet ne l'aurait pas." >&2
  exit 1
fi

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
git clone --quiet --branch "$BRANCHE" "$DEPOT" "$TMP/$NOM"

quote() { printf "'%s'" "${1//\'/\'\\\'\'}"; }
{
  echo "# Réglages de l'installation chez Léa, lus par deploy/installer.sh. Jamais versionné."
  echo "SITE_URL=$(quote "$SITE_URL")"
  [[ -z "$CONTACT_ENDPOINT" ]] || echo "CONTACT_ENDPOINT=$(quote "$CONTACT_ENDPOINT")"
} > "$TMP/$NOM/deploy/.env.installation"

# Réglages git de la copie, valables sur Mac comme sur Windows : fins de ligne gardées telles quelles
# (.gitattributes), et droit d'exécution non suivi (le zip ne le transporte pas jusqu'à Windows).
git -C "$TMP/$NOM" config core.autocrlf false
git -C "$TMP/$NOM" config core.filemode false

mkdir -p paquet
rm -f "$SORTIE"
# Zip écrit par Python : les noms accentués (contenu/) y sont marqués UTF-8, ce que l'Explorateur de
# Windows exige pour les relire ; `ditto` ne le fait pas.
python3 - "$TMP" "$NOM" "$SORTIE" <<'PY'
import os, sys, unicodedata, zipfile
base, nom, sortie = sys.argv[1:4]
with zipfile.ZipFile(sortie, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for dossier, sous, fichiers in os.walk(os.path.join(base, nom)):
        sous.sort()
        rel = unicodedata.normalize('NFC', os.path.relpath(dossier, base)).replace(os.sep, '/')
        z.writestr(rel + '/', '')  # les dossiers vides de .git comptent
        for f in sorted(fichiers):
            z.write(os.path.join(dossier, f), rel + '/' + unicodedata.normalize('NFC', f))
PY

echo "Paquet : $(pwd)/$SORTIE ($(du -h "$SORTIE" | cut -f1 | tr -d ' '))"
