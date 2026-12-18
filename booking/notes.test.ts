import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createCal } from './cal.ts'
import { bookingNotes } from './notes.ts'
import type { BookingRequest } from '../shared/booking/validate.ts'

const FULL: BookingRequest = {
  start: '2027-01-11T09:00:00.000Z',
  name: 'Camille Martin',
  email: 'camille@example.fr',
  phone: '+33612345678',
  channel: 'phone',
  city: 'Aix-en-Provence',
  project: 'Visite avant achat',
  message: 'Un T3 à rénover,\nbudget serré.',
  timeZone: 'Europe/Paris',
}

test('les notes reprennent tout le formulaire, avec ses libellés', () => {
  assert.equal(bookingNotes(FULL), [
    'Rendez-vous demandé depuis le site.',
    'Mode : Téléphone : Léa appelle',
    'Numéro de téléphone : +33612345678',
    'Ville du logement : Aix-en-Provence',
    'Votre projet concerne : Visite avant achat',
    '',
    'Message :',
    'Un T3 à rénover,\nbudget serré.',
  ].join('\n'))
})

test('les champs facultatifs vides n’apparaissent pas', () => {
  const { city, project, message, ...minimal } = FULL
  const notes = bookingNotes({ ...minimal, channel: 'visio' })
  assert.match(notes, /Visio \(Google Meet\)/)
  for (const absent of ['Ville', 'projet', 'Message']) assert.equal(notes.includes(absent), false, absent)
})

test('la réservation envoyée à cal.com : type, participant, lieu, notes', async () => {
  let sent: { url: string, headers: Record<string, string>, body: Record<string, unknown> } | undefined
  const fetchImpl = (async (url: string, init: RequestInit) => {
    sent = { url, headers: init.headers as Record<string, string>, body: JSON.parse(String(init.body)) }
    return new Response(JSON.stringify({ status: 'success', data: { start: '2027-01-11T09:00:00.000Z' } }), { status: 201 })
  }) as unknown as typeof fetch
  const cal = createCal({ apiKey: 'cal_test', eventTypeId: 42, fetchImpl })

  assert.deepEqual(await cal.createBooking(FULL), { kind: 'ok', start: '2027-01-11T09:00:00.000Z' })
  assert.equal(sent?.url, 'https://api.cal.com/v2/bookings')
  assert.equal(sent?.headers.Authorization, 'Bearer cal_test')
  assert.equal(sent?.body.eventTypeId, 42)
  assert.deepEqual(sent?.body.attendee, { name: 'Camille Martin', email: 'camille@example.fr', timeZone: 'Europe/Paris', language: 'fr' })
  assert.deepEqual(sent?.body.location, { type: 'attendeePhone', phone: '+33612345678' })
  assert.deepEqual(sent?.body.bookingFieldsResponses, { notes: bookingNotes(FULL) })

  await cal.createBooking({ ...FULL, channel: 'visio' })
  assert.deepEqual(sent?.body.location, { type: 'integration', integration: 'google-meet' })
})

test('santé : clé refusée, type d’événement d’un autre compte, Google déconnecté, aucun créneau, réseau', async () => {
  const health = async (routes: Record<string, number | Error>, slots: unknown = { '2027-01-11': [{ start: 'x' }] }, owner = 7) => {
    const fetchImpl = (async (url: string) => {
      const path = new URL(url).pathname.replace('/v2', '')
      const status = routes[path] ?? 200
      if (status instanceof Error) throw status
      const data = path === '/slots' ? slots : path === '/me' ? { id: 7 } : path.startsWith('/event-types/') ? { ownerId: owner } : {}
      return new Response(JSON.stringify({ data }), { status })
    }) as unknown as typeof fetch
    return createCal({ apiKey: 'k', eventTypeId: 1, fetchImpl }).checkHealth()
  }
  assert.deepEqual(await health({}), { ok: true })
  assert.deepEqual(await health({ '/me': 401 }), { ok: false, reason: 'cal_key' })
  // le type d'événement d'un autre compte : jamais servi
  assert.deepEqual(await health({}, undefined, 99), { ok: false, reason: 'event_type' })
  assert.deepEqual(await health({ '/event-types/1': 404 }), { ok: false, reason: 'event_type' })
  assert.deepEqual(await health({ '/calendars/google/check': 400 }), { ok: false, reason: 'google' })
  assert.deepEqual(await health({}, {}), { ok: false, reason: 'no_slots' })
  assert.deepEqual(await health({ '/me': new Error('réseau') }), { ok: false, reason: 'cal_unreachable' })
})
