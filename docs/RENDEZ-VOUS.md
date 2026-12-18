# Prise de rendez-vous découverte

En bas de la page Contact (`#creneau`), le visiteur choisit un jour et une heure, vérifie ses informations, et réserve. Le rendez-vous arrive dans le **Google Agenda de Léa**, avec tout ce que le visiteur a écrit dans le formulaire « Écrivez-moi » : nom, adresse mail, téléphone, ville, type de projet, message, visio ou téléphone.

Même mécanique que Smart Tailor (en production depuis septembre 2026), avec Google à la place d'Outlook.

```
navigateur ──► site (nginx, même domaine) ──► service booking/ (Docker, 127.0.0.1:3400) ──► cal.com ──► Google Agenda de Léa
                /api/booking/slots | book | health                                         └─► e-mails de confirmation
```

- **cal.com** (offre gratuite) lit les disponibilités de Léa dans son Google Agenda, crée l'événement, ajoute le lien Google Meet en visio, et envoie la confirmation au visiteur, avec les liens pour déplacer ou annuler. Léa reçoit aussi un e-mail de cal.com.
- **Le service `booking/`** garde la clé cal.com secrète, filtre les abus et surveille que tout fonctionne. Node 24, aucune dépendance.
- **Le site reste statique.** Si le service tombe, la section affiche le téléphone et renvoie au formulaire.

| Fichier | Rôle |
|---|---|
| `shared/booking/rules.ts`, `validate.ts` | Valeurs et validation communes au navigateur et au service |
| `booking/cal.ts` | Client cal.com : créneaux, réservation, contrôle de santé |
| `booking/notes.ts` | Le texte que Léa reçoit avec le rendez-vous |
| `booking/app.ts`, `server.ts` | Les trois routes et le démarrage |
| `booking/monitor.ts` | La surveillance (healthchecks.io) |
| `booking/limits.ts` | Un rendez-vous à venir par adresse mail, 3 réservations par IP et par jour |
| `booking/scripts/probe.ts` | La sonde : vérifie la configuration sur le vrai compte |
| `app/components/pages/ContactCreneau.vue` | L'interface (3 étapes) : un calendrier par semaines, les heures du jour choisi (matin, après-midi), puis les informations et la confirmation |
| `app/composables/useContactDraft.ts` | Les champs partagés avec le formulaire de contact |
| `deploy/` | vhost nginx, en-têtes, script de mise en ligne |

## 1. Le compte cal.com (Léa, dans l'interface)

1. Créer un compte sur https://cal.com avec **lea.nolent@gmail.com**, nom de profil **« Léa Nolent »**, langue **Français**, fuseau **Europe/Paris**.
2. **Apps → Google Calendar** → connecter le compte Google de Léa. Dans **Settings → Calendars** : « Check for conflicts » coché sur son agenda principal, et **« Add events to »** = ce même agenda.
3. **Apps → Google Meet** → installer.
4. **Availability** → nouvelle disponibilité **« Rendez-vous découverte »** : jours et heures où Léa accepte des rendez-vous, fuseau Europe/Paris. **À décider par Léa.**
5. **Event types** → nouveau type :
   - titre **« Rendez-vous découverte »**, durée **à décider par Léa** (30 ou 45 min) ;
   - lieux : **Google Meet** et **« Attendee phone number »** (numéro du participant), rien d'autre (retirer Cal Video s'il est ajouté par défaut) ;
   - disponibilité : celle de l'étape 4 ;
   - Limits : préavis minimum (ex. 24 h), battement avant et après (ex. 15 min), horizon (ex. 30 jours glissants) : **à décider par Léa** ;
   - Advanced : **Requires confirmation** décoché, **email verification** décoché ;
   - Booking questions : garder `name`, `email`, `location` et **`notes`** (« Additional notes », facultatif) : c'est là qu'arrivent les informations du formulaire. Ne pas ajouter de question obligatoire, masquer `guests`.
   - Relever l'**ID numérique** du type d'événement, dans l'URL de son éditeur (`…/event-types/<ID>`).
6. **Settings → Developer → API keys** → nouvelle clé, **« Never expires »**.

## 2. La surveillance (healthchecks.io)

Compte gratuit sur https://healthchecks.io (adresse de Léa, ou celle de la personne qui maintient le site), check **`lea-nolent-rdv`**, **Period 15 min**, **Grace 30 min**, alertes par e-mail. Le check en place depuis le 2026-12-18 est réglé à 2 h et 2 h : une panne que le service voit lui-même alerte aussitôt (ping `/fail`), un conteneur ou un VPS tombé seulement au bout de 4 h sans ping. Copier l'**URL de ping** (`https://hc-ping.com/<uuid>`).

Sans `HC_PING_URL` (laissée vide dans le `.env`), le service démarre quand même : les contrôles ci-dessous tournent et la page se replie seule sur le téléphone et le formulaire, mais **personne n'est alerté**. Le journal du conteneur le dit au démarrage (`monitor_no_ping`). Le VPS a tourné ainsi quelques heures le 2026-12-18 ; l'adresse de ping y est depuis le soir même.

Toutes les 10 minutes, le service vérifie, dans l'ordre :

| Code d'alerte | Ce qui ne va pas | Que faire |
|---|---|---|
| `cal_key` | Clé d'API refusée (révoquée, expirée) | Nouvelle clé (étape 1.6), dans le `.env` du VPS, puis `docker compose up -d` |
| `event_type` | Le type d'événement n'existe pas ou n'appartient pas au compte de la clé | Vérifier `CAL_EVENT_TYPE_ID` |
| `google` | cal.com ne lit plus le Google Agenda (mot de passe changé, accès révoqué) | Reconnecter Google Calendar dans cal.com (étape 1.2) |
| `no_slots` | Aucun créneau sur 28 jours (agenda plein, disponibilité supprimée) | Vérifier les disponibilités dans cal.com |
| `cal_unreachable` | cal.com injoignable | Attendre, puis vérifier https://status.cal.com |
| `booking_rejected_<statut>`, `booking_error` | Une réservation a été refusée (alerte immédiate) | Relancer la sonde (§ 4) pour lire la réponse de cal.com |
| (plus de ping) | Le conteneur ou le VPS est tombé | `docker ps` sur le VPS |

Au 2ᵉ échec d'affilée, le service cesse de proposer des créneaux : la page affiche le téléphone et le formulaire, et healthchecks.io envoie un e-mail. Un autre e-mail part au retour à la normale. healthchecks.io ne reçoit que ces codes, jamais une donnée personnelle.

Le contrôle `event_type` existe parce que `/slots` et `/bookings` de cal.com sont publics : un ID mal recopié afficherait l'agenda d'un inconnu (constaté le 2026-12-17). Pour la même raison, rien n'est proposé avant le premier contrôle réussi, quelques secondes après le démarrage.

## 3. Le VPS (une fois)

VPS Hostinger de Léa (KVM 1, Ubuntu 26.04), préparé le 2026-12-18 pour `www.leanolentarchi.fr`. Les commandes sont à lancer en `root` sur le VPS.

L'accès `root` passe par une clé SSH, ajoutée avec le jeton d'API de Léa (`POST /api/vps/v1/virtual-machines/<id>/ssh-keys`, comme `deploy/installer.sh`). La connexion par mot de passe est fermée (`/etc/ssh/sshd_config.d/00-lea-nolent.conf`, `PasswordAuthentication no`) ; la console du panneau Hostinger reste un accès de secours.

1. **DNS** : chez le registrar, enregistrements `A` (et `AAAA`) du domaine et de `www` vers l'IP du VPS. Un domaine `.fr` tout juste réservé met quelques minutes à exister sur internet : le certificat attend ce moment.
2. **Logiciels** :
   ```bash
   apt update && apt install -y nginx certbot rsync docker.io docker-compose-v2
   ```
3. **Certificat** (une fois ; certbot le renouvelle ensuite tout seul). Remplacer `www.domaine.fr` et `domaine.fr` :
   ```bash
   mkdir -p /var/www/lea-nolent-acme /var/www/lea-nolent
   cat > /etc/nginx/sites-enabled/lea-nolent <<'EOF'
   server { listen 80; server_name www.domaine.fr domaine.fr;
            location /.well-known/acme-challenge/ { root /var/www/lea-nolent-acme; } }
   EOF
   nginx -t && systemctl reload nginx
   certbot certonly --webroot -w /var/www/lea-nolent-acme -d www.domaine.fr -d domaine.fr \
     --deploy-hook "systemctl reload nginx"
   ```
   Sans question posée ni adresse de contact : ajouter `--non-interactive --agree-tos --register-unsafely-without-email`.
   Le nom du dossier du certificat (`/etc/letsencrypt/live/www.domaine.fr/`) doit être le domaine de `NUXT_PUBLIC_SITE_URL` : `deploy/nginx.conf` le cherche là.
4. **Les clés du service** :
   ```bash
   mkdir -p /opt/lea-nolent-booking/booking
   nano /opt/lea-nolent-booking/booking/.env    # contenu : booking/.env.example, rempli
   chmod 600 /opt/lea-nolent-booking/booking/.env
   ```

## 4. Vérifier le compte (la sonde)

En local, avec les vraies clés dans `booking/.env` (copie de `booking/.env.example`, jamais versionnée) :

```bash
npm run booking:probe -- <adresse-de-test>
```

L'adresse de test est une autre adresse que celle de Léa. La sonde vérifie la clé, le type d'événement, la connexion Google et les créneaux. Elle **réserve deux vrais rendez-vous**, un en visio et un au téléphone, vérifie que les notes reviennent telles quelles, puis les annule. Elle s'arrête au premier écart.

Ensuite, à la main : les deux événements sont apparus puis ont disparu dans le Google Agenda de Léa, avec les informations dans leur description, et l'adresse de test a reçu les e-mails de cal.com.

Consigner les réponses réelles (statut d'un créneau déjà pris, forme du lien Meet), datées, en tête de `booking/cal.ts`, et ajuster `CAL_SLOT_TAKEN` (`booking/config.ts`).

## 5. Mettre en ligne

```bash
DEPLOY_HOST=root@<ip-du-vps> NUXT_PUBLIC_SITE_URL=https://www.domaine.fr deploy/deploy.sh
```

Le script lance les tests du service, génère le site et l'envoie (à la première mise en ligne seulement : ensuite les pages partent du Mac de Léa, `docs/CONTENU.md`), reconstruit le conteneur `lea-nolent-booking`, installe le vhost et les en-têtes (`nginx -t` avant tout rechargement), puis vérifie que `/api/booking/health` répond, sur le VPS puis de l'extérieur. Si `NUXT_PUBLIC_CONTACT_ENDPOINT` est défini, son origine est ajoutée à la CSP (`form-action`).

**Après la première mise en ligne**, faire un vrai rendez-vous de bout en bout depuis le site avec l'adresse de test : événement dans l'agenda, notes, e-mails, lien Meet. L'annuler ensuite par le lien de la confirmation. Puis forcer une alerte : mettre une clé fausse dans le `.env` du VPS, `docker compose up -d`, attendre l'e-mail de healthchecks.io, remettre la bonne clé.

## Développer

```bash
npm run booking:dev     # le service, sur 127.0.0.1:3400 (lit booking/.env)
npm run dev             # le site ; /api/booking est relayé vers le service (devProxy, nuxt.config.ts)
npm run booking:test    # tests du service et de la validation commune
npm run booking:check   # types du service (le typecheck du site ne couvre pas booking/)
```

Sans `booking/.env`, le service refuse de démarrer, et la section affiche « momentanément indisponible ».

## Pièges

- **`booking/` et `shared/booking/` sont lus tels quels par Node** dans le conteneur : imports `./fichier.ts` seulement, aucun alias (`~`, `#shared`), syntaxe effaçable (ni `enum` ni `namespace`). L'app les importe par `#shared/booking/…`.
- **Port 3400** écrit à trois endroits : `booking/config.ts` (`SERVICE_PORT`), `booking/compose.yaml`, `deploy/nginx.conf`. Les changer ensemble.
- **Le service ne journalise jamais un champ du formulaire ni une IP** (`app.test.ts` le vérifie) : les mentions légales affirment que le site n'en garde aucune copie.
- **Les limites vivent en mémoire** : un redémarrage les remet à zéro. Un visiteur qui annule puis veut réserver à nouveau est bloqué jusqu'à l'heure de son premier rendez-vous ou jusqu'au redémarrage suivant. Le message le renvoie au lien de sa confirmation.
- **La durée affichée** (« 30 minutes ») n'est écrite nulle part dans le code : `/api/booking/slots` la rend avec les créneaux (`minutes`, lu dans le type d'événement de cal.com, `getDuration`). Si cal.com ne la rend pas, la page ne l'affiche pas.
- **Le calendrier** montre des semaines entières, du premier au dernier jour libre : du lundi au vendredi, et le samedi ou le dimanche seulement si Léa y ouvre un créneau dans cal.com. Un jour sans créneau est en pointillé.
- **Les libellés et les types de projet** viennent de `shared/booking/rules.ts` (`CONTACT_LABELS`, `PROJECT_TYPES`) : le formulaire de contact, la réservation et les notes de Léa les partagent.
- **La page publique cal.com** (`cal.com/<utilisateur>/…`) existe aussi. Elle n'est liée nulle part, mais elle fonctionne.
