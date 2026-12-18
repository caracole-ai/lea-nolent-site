---
name: initialiser-projet
description: Installe le site de Léa Nolent sur son ordinateur (Mac ou PC Windows), la première fois, à partir du paquet (zip) que son développeur lui a envoyé. À utiliser quand Léa dit « initialise le projet », « installe le site », « installe mon site », ou quand `deploy/.env.publication` n'existe pas et qu'elle veut mettre à jour ou publier son site.
---

# Initialiser le projet sur l'ordinateur de Léa

Léa, architecte, vient de dézipper le paquet de son site et d'ouvrir ce dossier dans Claude. Elle n'est
pas développeuse : son développeur l'accompagne en visio, mais c'est toi qui fais tout. Vouvoie-la, sans
jargon (ni « script », ni « clé SSH », ni « dépôt ») : dis « j'installe ce qu'il faut », « votre
développeur », « la sauvegarde ». Une phrase à la fois, et dis-lui toujours ce qu'elle doit faire, elle.

## Sur un PC Windows, d'abord

Le site a besoin de « Git pour Windows », qui apporte `git` et `bash`. Vérifie : `bash --version` et
`git --version`. Si l'un des deux manque (ou si tu n'as que PowerShell pour lancer des commandes) :
demande à Léa de l'installer depuis https://git-scm.com/download/win, en gardant tous les choix proposés
(« Next » à chaque écran), puis de quitter complètement Claude, de le rouvrir sur ce dossier et de
redire « Initialise le projet ». Arrête-toi là.

Lance toujours les commandes de ce skill avec l'outil Bash, pas avec PowerShell.

## La commande

Tout passe par une commande, qui se relance sans risque et dit ce qui reste à faire :

```bash
bash deploy/installer.sh
```

Relance-la après chaque étape ci-dessous, jusqu'à « Installation terminée ». Elle peut prendre
quelques minutes la première fois (téléchargements). N'essaie pas de faire ses étapes à sa place,
et ne modifie pas `deploy/`.

## Ce qu'elle peut répondre

| Elle affiche | Ce que tu fais |
|---|---|
| « Ce dossier est synchronisé » | Explique à Léa que le dossier du site ne peut pas rester dans un dossier synchronisé avec iCloud, OneDrive, Dropbox ou Google Drive (sur Windows, le Bureau et Documents sont souvent dans OneDrive) : elle le déplace ailleurs, par exemple dans son dossier personnel (Mac : Finder, menu **Aller > Départ** ; Windows : `C:\Utilisateurs\<son nom>`) ; puis elle rouvre Claude, onglet Code, sur le dossier déplacé, et redit « Initialise le projet ». Arrête-toi là. |
| « outils de développement en ligne de commande » (Mac) | Une fenêtre de macOS s'est ouverte : Léa clique **Installer**, accepte, et attend la fin (10 à 20 minutes). Elle te dit quand c'est fini ; tu relances. |
| « Jeton Hostinger manquant » | Normal la première fois. Demande à Léa son « jeton d'API Hostinger » : elle le colle dans la conversation. Si elle ne l'a pas encore, elle le crée dans son espace Hostinger (hpanel.hostinger.com : son profil, en haut à droite, puis « API »), son développeur peut la guider. Écris-le dans le fichier indiqué (`printf '%s\n' '<jeton>' > <fichier>`, puis `chmod 600`), relance. Ne le répète pas dans tes réponses. |
| « Adresse du site manquante » | Le paquet est incomplet : c'est pour son développeur. Donne-lui le message exact à lui transmettre. |
| « Plusieurs VPS » ou « Aucun VPS » | Pour son développeur : transmets-lui la liste affichée. S'il répond par un numéro : `VPS_ID=<numéro> bash deploy/installer.sh`. |
| « Sauvegarde GitHub : cet ordinateur n'est pas encore autorisé » suivi d'une ligne `ssh-ed25519 …` | Normal la première fois. Montre cette ligne à Léa dans un bloc de code, seule, et demande-lui de la copier et de l'envoyer à son développeur. Quand elle dit qu'il a répondu que c'est fait, relance. |
| « Serveur du site : accès refusé » | Relance une fois après une minute. Si ça persiste : pour son développeur, avec le message exact. |
| « À installer : Google Chrome » | Dis-lui de l'installer depuis google.com/chrome quand elle veut : tu t'en sers pour regarder les pages. Ça ne bloque pas la suite. |
| Autre erreur | Ne bricole pas. Donne à Léa un court message pour son développeur, avec l'erreur exacte et le système (`uname -s`). Sur Windows, l'installation n'a pas encore été rodée sur un vrai PC : le développeur corrige de son côté, puis tu récupères sa correction (`git pull --rebase`) et tu relances. |

## Après « Installation terminée »

1. **Son dossier de contenu** : suis [../maj-contenu/reference/installation.md](../maj-contenu/reference/installation.md).
   Dans cette première session, `npm` n'est pas encore connu de Claude : écris les commandes ainsi,
   `PATH="$HOME/.local/node/bin:$PATH" npm run contenu -- …` sur Mac,
   `PATH="$HOME/.local/node:$PATH" npm run contenu -- …` sur Windows (inutile dès la prochaine ouverture).
2. **Dernière chose** : demande-lui de quitter complètement Claude puis de le rouvrir, onglet Code, sur ce
   même dossier. Sur Mac : menu Claude > Quitter, ou Cmd+Q. Sur Windows : fermer la fenêtre ne suffit pas,
   clic droit sur l'icône Claude près de l'horloge, puis Quitter. C'est ce dossier qu'elle rouvrira à chaque fois.
3. Dis-lui comment ça marche ensuite, en trois phrases : elle range ses textes et ses photos dans son
   dossier de contenu (un dossier par page) ; elle ouvre Claude et dit « mets à jour le site » ; rien
   n'est mis en ligne tant qu'elle n'a pas dit oui.

Propose-lui un essai tout de suite après la réouverture : changer une phrase dans un `texte.txt`,
puis « mets à jour le site ».
