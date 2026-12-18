# Accès de publication de l'ordinateur de Léa, communs à deploy/installer.sh et deploy/publier.sh.
# À sourcer (`source deploy/acces.sh`), jamais lancé seul. Rien n'est écrit dans ~/.ssh.
CONFIG_DIR="$HOME/.config/lea-nolent"
CLE="$CONFIG_DIR/cle"
KNOWN_HOSTS="$CONFIG_DIR/known_hosts"
# En tableau, et le fichier des hôtes entre guillemets pour ssh : le dossier personnel peut contenir
# un espace (courant sur Windows). Usage : ssh "${SSH_OPTS[@]}" hôte commande
SSH_OPTS=(-i "$CLE" -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o "UserKnownHostsFile=\"$KNOWN_HOSTS\"" -o ConnectTimeout=15)
