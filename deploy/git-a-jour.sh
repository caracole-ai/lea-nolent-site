#!/usr/bin/env bash
# Garde-fou commun à deploy.sh et publier.sh : le site part de deux machines (Léa met à jour le contenu,
# le développeur le code). Publier une copie en retard effacerait en ligne le travail de l'autre,
# puisque l'envoi remplace tout le site (rsync --delete). On exige donc :
#   - aucune modification non enregistrée (git status vide) ;
#   - si le dépôt a un serveur « origin » : être à jour avec lui.
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Des modifications ne sont pas enregistrées (git status) : les enregistrer (commit) avant de publier." >&2
  git status --short >&2
  exit 1
fi

if git remote get-url origin >/dev/null 2>&1; then
  BRANCHE="$(git rev-parse --abbrev-ref HEAD)"
  git fetch --quiet origin "$BRANCHE"
  if ! git merge-base --is-ancestor "origin/$BRANCHE" HEAD; then
    echo "Le serveur git (origin/$BRANCHE) a des modifications que cette copie n'a pas : lancer « git pull --rebase » d'abord." >&2
    exit 1
  fi
else
  echo "Attention : pas de serveur git (origin). Cette machine est seule à garder l'historique du site." >&2
fi
