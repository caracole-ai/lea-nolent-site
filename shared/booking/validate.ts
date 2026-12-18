import {
  CHANNELS, DISPLAY_TIME_ZONE, FIELD_MAX, PROJECT_TYPES,
  type Channel, type FieldError, type ProjectType,
} from './rules.ts'

/**
 * La validation d'une demande de rendez-vous — la MÊME dans le navigateur
 * (avant l'envoi) et dans le service (avant cal.com). Pure : ni réseau, ni horloge.
 * Syntaxe effaçable et imports en `.ts` : voir `rules.ts`.
 */

export interface BookingRequest {
  /** ISO UTC — l'un des `starts` rendus par `/slots`. */
  start: string
  name: string
  email: string
  /** Normalisé (`+33…`) : toujours demandé, comme dans le formulaire de contact. */
  phone: string
  channel: Channel
  city?: string
  project?: ProjectType
  message?: string
  timeZone: string
}

export type BookingFields = 'start' | 'name' | 'email' | 'phone' | 'channel' | 'city' | 'project' | 'message'

export type ValidationResult =
  | { ok: true, value: BookingRequest }
  | { ok: false, fields: Partial<Record<BookingFields, FieldError>> }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_SEPARATORS = /[\s.\-()]/g
const NATIONAL = /^0(\d{9})$/
const INTERNATIONAL = /^\+\d{8,15}$/
/** Le préfixe de la France : un numéro national à dix chiffres y est ramené. */
const FRANCE_PREFIX = '+33'

/** `06 12 34 56 78` → `+33612345678` ; `+44 20…` tel quel ; sinon `null`. */
export function normalizePhone(raw: string): string | null {
  const compact = raw.replace(PHONE_SEPARATORS, '')
  const national = NATIONAL.exec(compact)
  if (national) return FRANCE_PREFIX + national[1]
  return INTERNATIONAL.test(compact) ? compact : null
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Pas `Intl.supportedValuesOf('timeZone')` : il ne liste que les noms
 * canoniques, et un navigateur peut rendre un alias (`America/Montreal`).
 */
function isTimeZone(value: string): boolean {
  try {
    new Intl.DateTimeFormat('en', { timeZone: value })
    return true
  } catch {
    return false
  }
}

function isIsoInstant(value: string): boolean {
  return value !== '' && !Number.isNaN(Date.parse(value)) && /Z$/.test(value)
}

export function validateBooking(input: unknown): ValidationResult {
  const raw = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>
  const fields: Partial<Record<BookingFields, FieldError>> = {}

  /** Un champ texte borné par `FIELD_MAX`, requis ou non. */
  const field = (key: keyof typeof FIELD_MAX & BookingFields, required: boolean): string => {
    const value = text(raw[key])
    if (!value && required) fields[key] = 'required'
    else if (value.length > FIELD_MAX[key]) fields[key] = 'too_long'
    return value
  }

  const start = text(raw.start)
  if (!start) fields.start = 'required'
  else if (!isIsoInstant(start)) fields.start = 'invalid'

  const name = field('name', true)
  const email = field('email', true)
  if (!fields.email && !EMAIL.test(email)) fields.email = 'invalid'

  const rawPhone = field('phone', true)
  const phone = fields.phone ? null : normalizePhone(rawPhone)
  if (!fields.phone && !phone) fields.phone = 'invalid'

  const channel = text(raw.channel) as Channel
  if (!channel) fields.channel = 'required'
  else if (!CHANNELS.includes(channel)) fields.channel = 'invalid'

  const city = field('city', false)
  const message = field('message', false)
  const project = text(raw.project) as ProjectType
  if (project && !PROJECT_TYPES.includes(project)) fields.project = 'invalid'

  // Le fuseau ne sert qu'aux courriels de cal.com : un inconnu est remplacé, pas refusé.
  const rawZone = text(raw.timeZone)
  const timeZone = rawZone && isTimeZone(rawZone) ? rawZone : DISPLAY_TIME_ZONE

  if (Object.keys(fields).length || !phone) return { ok: false, fields }

  const value: BookingRequest = { start, name, email, phone, channel, timeZone }
  if (city) value.city = city
  if (project) value.project = project
  if (message) value.message = message
  return { ok: true, value }
}
