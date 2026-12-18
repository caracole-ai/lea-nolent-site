/**
 * La prise de rendez-vous — ce que partagent la page Contact (`ContactForm.vue`,
 * `ContactCreneau.vue`) et le service `booking/`. SOURCE UNIQUE de ces valeurs.
 *
 * ⚠ Lu tel quel par Node dans le conteneur du service : aucun alias (`~`,
 * `#shared`), aucun import autre qu'un `./*.ts`, syntaxe effaçable seulement
 * (ni `enum` ni `namespace`). L'app, elle, l'importe par `#shared/booking/rules`.
 *
 * Les règles de créneaux (jours, heures, durée, préavis, battements) ne sont PAS
 * ici : elles vivent dans cal.com (docs/RENDEZ-VOUS.md), et `booking/scripts/probe.ts`
 * les relit.
 */

/** Le fuseau d'affichage des créneaux — celui des disponibilités réglées dans cal.com. */
export const DISPLAY_TIME_ZONE = 'Europe/Paris'

/** Le préfixe des routes du service, servi sur la même origine que le site (deploy/nginx.conf). */
export const API_BASE = '/api/booking'

/** Comment se tient le rendez-vous découverte : visio Google Meet ou appel de Léa. */
export const CHANNELS = ['visio', 'phone'] as const
export type Channel = (typeof CHANNELS)[number]

/** Les puces « Votre projet concerne » du formulaire de contact, reprises par la réservation. */
export const PROJECT_TYPES = [
  'Visite avant achat',
  'Workshop rénovation',
  'Dossier de conception',
  'Accompagnement chantier',
  'Dépôts administratifs',
  'Je ne sais pas encore',
] as const
export type ProjectType = (typeof PROJECT_TYPES)[number]

/**
 * Les libellés des champs : ceux du formulaire de contact (maquette Page-Contact),
 * réutilisés par la réservation et par les notes que Léa reçoit avec le rendez-vous.
 */
export const CONTACT_LABELS = {
  name: 'Nom et prénom',
  city: 'Ville du logement',
  email: 'Adresse mail',
  phone: 'Numéro de téléphone',
  project: 'Votre projet concerne',
  message: 'Message',
} as const

/** Longueurs maximales, en caractères, après `trim()`. */
export const FIELD_MAX = { name: 100, email: 254, phone: 20, city: 100, message: 2000 } as const

/**
 * Le délai du navigateur sur chaque appel au service. Au-dessus du
 * `proxy_read_timeout` de nginx (20 s, `deploy/nginx.conf`) : nginx répond
 * toujours le premier, et une réservation n'est jamais abandonnée côté
 * visiteur alors qu'elle aboutit côté cal.com.
 */
export const CLIENT_TIMEOUT_MS = 25_000

/** Le pot de miel : un champ hors écran qu'un humain ne remplit pas. */
export const HONEYPOT_FIELD = 'website'

/** Les codes d'erreur que rend le service. Chacun a sa phrase dans `ContactCreneau.vue`. */
export const ERROR_CODES = [
  'invalid', 'slot_taken', 'limit_email', 'rate', 'unavailable', 'booking_failed',
] as const
export type ErrorCode = (typeof ERROR_CODES)[number]

/**
 * Les erreurs de champ. `undeliverable` : seul cal.com le sait (le domaine de
 * l'adresse ne reçoit pas de courrier), jamais la validation.
 */
export const FIELD_ERRORS = ['required', 'too_long', 'invalid', 'undeliverable'] as const
export type FieldError = (typeof FIELD_ERRORS)[number]
