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

# Le paquet part de GitHub, lu sans compte : c'est de là que le Mac de Léa recevra la suite.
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

mkdir -p paquet
rm -f "$SORTIE"
ditto -c -k --keepParent "$TMP/$NOM" "$SORTIE"

echo "Paquet : $(pwd)/$SORTIE ($(du -h "$SORTIE" | cut -f1 | tr -d ' '))"
