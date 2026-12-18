#!/usr/bin/env bash
# Garde-fou de deploy.sh, sur la machine du développeur. On exige :
#   - aucune modification non enregistrée (git status vide) ;
#   - si le dépôt a un serveur « origin » : être à jour avec lui.
# Les pages de Léa ne passent pas par là : elles partent de son ordinateur (deploy/publier.sh).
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
