/**
 * Les réglages du service de rendez-vous — aucun secret (ceux-là sont dans
 * `booking/.env`, lus par `env.ts`). Les règles de créneaux (jours, heures,
 * durée, préavis, battements) vivent dans cal.com, pas ici : `scripts/probe.ts`
 * les relit. Aucun import : `nuxt.config.ts` lit `SERVICE_PORT` ici.
 */

/** Port : aussi dans `booking/compose.yaml` et `deploy/nginx.conf` — les changer ensemble. */
export const SERVICE_PORT = 3400

export const CAL_API = 'https://api.cal.com/v2'
/** Chaque route de cal.com a sa version d'API, en en-tête `cal-api-version` (versions de Smart Tailor, éprouvées). */
export const CAL_VERSIONS = { slots: '2024-09-04', bookings: '2026-02-25', eventTypes: '2024-06-14' } as const

/** ≥ la fenêtre de réservation réglée dans cal.com, qui filtre elle-même. */
export const SLOTS_LOOKAHEAD_DAYS = 28
export const SLOTS_CACHE_MS = 60_000
/** La durée du rendez-vous change rarement : relue dans cal.com toutes les dix minutes. */
export const DURATION_CACHE_MS = 10 * 60_000
export const CAL_TIMEOUT_MS = 8_000
export const MONITOR_INTERVAL_MS = 10 * 60_000
/** Échecs consécutifs avant l'alerte. */
export const MONITOR_FAIL_THRESHOLD = 2
export const MAX_BODY_BYTES = 8 * 1024
export const MAX_BOOKINGS_PER_IP_PER_DAY = 3

/**
 * La réponse de cal.com à une réservation sur un créneau déjà pris.
 * ⚠ À RELEVER avec la sonde (étape 6) : statut HTTP et message exact.
 * En attendant, 409 et un motif large — la relecture des créneaux sans cache
 * (`app.ts`) attrape déjà le cas courant avant cal.com.
 */
export const CAL_SLOT_TAKEN = { status: 409, pattern: /already|not available|no available|taken/i }

/**
 * La réponse de cal.com quand le domaine de l'adresse ne peut pas recevoir de
 * courrier (pas de MX), observée sur Smart Tailor le 2026-09-29 : `400`,
 * `email_domain_cannot_receive_mail`. Une erreur du visiteur, pas une panne :
 * elle revient au champ courriel et n'alerte pas.
 */
export const CAL_EMAIL_UNDELIVERABLE = { status: 400, pattern: /email_domain_cannot_receive_mail/ }
