import { DISPLAY_TIME_ZONE } from '../shared/booking/rules.ts'
import type { BookingRequest } from '../shared/booking/validate.ts'
import {
  CAL_API, CAL_EMAIL_UNDELIVERABLE, CAL_SLOT_TAKEN, CAL_TIMEOUT_MS, CAL_VERSIONS, SLOTS_LOOKAHEAD_DAYS,
} from './config.ts'
import { bookingNotes } from './notes.ts'

/**
 * Le client cal.com (API v2) — `fetch` natif, aucune dépendance. Repris du
 * service de Smart Tailor (en production depuis 2026-09), Google à la place
 * d'Outlook, Google Meet à la place de Jitsi.
 *
 * Formes lues dans la documentation cal.com le 2026-12-17, jamais observées sur
 * le compte de Léa : `GET /calendars/google/check`, le lieu
 * `{ type: 'integration', integration: 'google-meet' }`. La sonde
 * (`scripts/probe.ts`) les vérifie ; consigner ici ses réponses réelles, datées.
 */

export type SlotsData = Record<string, { start: string }[]>

export type BookingOutcome =
  | { kind: 'ok', start: string }
  | { kind: 'taken' }
  | { kind: 'email_undeliverable' }
  | { kind: 'rejected', status: number }
  | { kind: 'error' }

export type HealthReason = 'cal_key' | 'event_type' | 'google' | 'cal_unreachable' | 'no_slots'
export type Health = { ok: true } | { ok: false, reason: HealthReason }

export interface CalResponse {
  status: number
  body: unknown
}

const DAY_MS = 24 * 60 * 60_000
/** Les courriels de cal.com au visiteur : le site est en français. */
const LANGUAGE = 'fr'

export function createCal({ apiKey, eventTypeId, fetchImpl = fetch }: { apiKey: string, eventTypeId: number, fetchImpl?: typeof fetch }) {
  async function call(path: string, version: string | null, init: RequestInit = {}): Promise<CalResponse> {
    const headers: Record<string, string> = { Authorization: `Bearer ${apiKey}` }
    if (version) headers['cal-api-version'] = version
    if (init.body) headers['Content-Type'] = 'application/json'
    const response = await fetchImpl(`${CAL_API}${path}`, {
      ...init,
      headers,
      signal: AbortSignal.timeout(CAL_TIMEOUT_MS),
    })
    const raw = await response.text()
    let body: unknown = raw
    try { body = JSON.parse(raw) } catch { /* corps non JSON : gardé tel quel */ }
    return { status: response.status, body }
  }

  /** Le `data` brut de `/slots` : `{ 'YYYY-MM-DD': [{ start }] }`, dates dans `DISPLAY_TIME_ZONE`. */
  async function getSlots(fromIso: string, toIso: string): Promise<SlotsData> {
    const query = new URLSearchParams({
      eventTypeId: String(eventTypeId), start: fromIso, end: toIso, timeZone: DISPLAY_TIME_ZONE,
    })
    const { status, body } = await call(`/slots?${query}`, CAL_VERSIONS.slots)
    const data = (body as { data?: unknown })?.data
    if (status !== 200 || typeof data !== 'object' || data === null) {
      throw new Error(`cal.com /slots : ${status}`)
    }
    return data as SlotsData
  }

  /** Les créneaux de maintenant à `SLOTS_LOOKAHEAD_DAYS` jours. */
  function getUpcomingSlots(now = Date.now()): Promise<SlotsData> {
    return getSlots(new Date(now).toISOString(), new Date(now + SLOTS_LOOKAHEAD_DAYS * DAY_MS).toISOString())
  }

  function bookingBody(req: BookingRequest) {
    return {
      start: req.start,
      eventTypeId,
      attendee: { name: req.name, email: req.email, timeZone: req.timeZone, language: LANGUAGE },
      location: req.channel === 'visio'
        ? { type: 'integration', integration: 'google-meet' }
        : { type: 'attendeePhone', phone: req.phone },
      // tout le formulaire, pour que Léa sache de quoi on va parler
      bookingFieldsResponses: { notes: bookingNotes(req) },
    }
  }

  /** La réponse brute — pour la sonde, qui affiche tout. */
  function postBooking(req: BookingRequest): Promise<CalResponse> {
    return call('/bookings', CAL_VERSIONS.bookings, { method: 'POST', body: JSON.stringify(bookingBody(req)) })
  }

  async function createBooking(req: BookingRequest): Promise<BookingOutcome> {
    let response: CalResponse
    try { response = await postBooking(req) } catch { return { kind: 'error' } }
    const { status, body } = response
    if (status === 201 || status === 200) {
      const start = (body as { data?: { start?: unknown } })?.data?.start
      return { kind: 'ok', start: typeof start === 'string' ? new Date(start).toISOString() : req.start }
    }
    const text = JSON.stringify(body)
    if (status === CAL_SLOT_TAKEN.status && CAL_SLOT_TAKEN.pattern.test(text)) return { kind: 'taken' }
    if (status === CAL_EMAIL_UNDELIVERABLE.status && CAL_EMAIL_UNDELIVERABLE.pattern.test(text)) return { kind: 'email_undeliverable' }
    return { kind: 'rejected', status }
  }

  function cancelBooking(uid: string, reason: string): Promise<CalResponse> {
    return call(`/bookings/${encodeURIComponent(uid)}/cancel`, CAL_VERSIONS.bookings, {
      method: 'POST', body: JSON.stringify({ cancellationReason: reason }),
    })
  }

  const getMe = () => call('/me', null)
  const getEventType = () => call(`/event-types/${eventTypeId}`, CAL_VERSIONS.eventTypes)
  const checkGoogle = () => call('/calendars/google/check', null)

  /** La durée du rendez-vous, en minutes : réglée dans cal.com (`lengthInMinutes`), jamais recopiée dans le code. */
  async function getDuration(): Promise<number> {
    const { status, body } = await getEventType()
    const minutes = (body as { data?: { lengthInMinutes?: unknown } })?.data?.lengthInMinutes
    if (status !== 200 || typeof minutes !== 'number' || !(minutes > 0)) throw new Error(`cal.com /event-types : ${status}`)
    return minutes
  }

  /**
   * Dans l'ordre : la clé, le type d'événement, la connexion Google Agenda, la
   * présence de créneaux. Une erreur réseau ou un délai dépassé à n'importe
   * quelle étape → `cal_unreachable`.
   *
   * Le type d'événement doit appartenir au titulaire de la clé : `/slots` et
   * `/bookings` de cal.com sont publics, un `CAL_EVENT_TYPE_ID` mal recopié
   * afficherait (et réserverait) l'agenda d'un inconnu — constaté le 2026-12-17
   * avec une clé factice et l'ID 1.
   */
  async function checkHealth(): Promise<Health> {
    try {
      const me = await getMe()
      if (me.status === 401 || me.status === 403) return { ok: false, reason: 'cal_key' }
      if (me.status !== 200) return { ok: false, reason: 'cal_unreachable' }
      const userId = (me.body as { data?: { id?: unknown } })?.data?.id
      const eventType = await getEventType()
      const ownerId = (eventType.body as { data?: { ownerId?: unknown } })?.data?.ownerId
      if (eventType.status !== 200 || typeof userId !== 'number' || ownerId !== userId) return { ok: false, reason: 'event_type' }
      const google = await checkGoogle()
      if (google.status !== 200) return { ok: false, reason: 'google' }
      const slots = await getUpcomingSlots()
      if (!Object.values(slots).some((day) => day.length)) return { ok: false, reason: 'no_slots' }
      return { ok: true }
    } catch {
      return { ok: false, reason: 'cal_unreachable' }
    }
  }

  return { getSlots, getUpcomingSlots, postBooking, createBooking, cancelBooking, getMe, getEventType, getDuration, checkGoogle, checkHealth }
}

export type Cal = ReturnType<typeof createCal>
