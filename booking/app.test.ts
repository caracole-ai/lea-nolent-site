import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { API_BASE } from '../shared/booking/rules.ts'
import { createApp } from './app.ts'
import type { BookingOutcome, SlotsData } from './cal.ts'
import { createLimits } from './limits.ts'
import type { MonitorState } from './monitor.ts'

const SLOT = '2026-10-05T08:30:00.000Z'
const SLOTS: SlotsData = { '2026-10-05': [{ start: '2026-10-05T10:30:00.000+02:00' }, { start: '2026-10-05T11:00:00.000+02:00' }] }
const REQUEST = { start: SLOT, name: 'Jeanne', email: 'jeanne@example.fr', phone: '06 12 34 56 78', channel: 'visio', city: 'Aix-en-Provence', message: 'Un T3 à rénover' }

async function harness(opts: { outcome?: BookingOutcome, state?: MonitorState, slots?: () => SlotsData, duration?: () => number } = {}) {
  const logs: Record<string, unknown>[] = []
  const failures: string[] = []
  let slotCalls = 0
  let durationCalls = 0
  let bookings = 0
  const state: MonitorState = opts.state ?? { ok: true, failures: 0 }
  const handle = createApp({
    cal: {
      getUpcomingSlots: async () => { slotCalls++; return (opts.slots ?? (() => SLOTS))() },
      getDuration: async () => { durationCalls++; return (opts.duration ?? (() => 30))() },
      createBooking: async (req) => { bookings++; return opts.outcome ?? { kind: 'ok', start: req.start } },
    },
    monitor: { state, reportBookingFailure: async (code) => { failures.push(code) } },
    limits: createLimits(() => Date.parse('2026-10-01T08:00:00Z')),
    log: (entry) => logs.push(entry),
  })
  const server: Server = createServer((req, res) => void handle(req, res))
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}${API_BASE}`
  const post = (body: unknown, headers: Record<string, string> = { 'Content-Type': 'application/json' }) =>
    fetch(`${base}/book`, { method: 'POST', headers, body: typeof body === 'string' ? body : JSON.stringify(body) })
  return {
    base, post, logs, failures, state,
    counts: () => ({ slotCalls, durationCalls, bookings }),
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  }
}

test('health : starting, ok, puis la raison', async () => {
  const h = await harness({ state: { ok: null, failures: 0 } })
  let res = await fetch(`${h.base}/health`)
  assert.equal(res.status, 503)
  assert.deepEqual(await res.json(), { ok: false, reason: 'starting' })
  h.state.ok = true
  res = await fetch(`${h.base}/health`)
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), 'no-store')
  assert.equal(res.headers.get('access-control-allow-origin'), null)
  await h.close()
})

test('slots : jours convertis, en cache ; 503 quand la surveillance est en panne', async () => {
  const h = await harness()
  const res = await fetch(`${h.base}/slots`)
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { days: [{ date: '2026-10-05', starts: [SLOT, '2026-10-05T09:00:00.000Z'] }], minutes: 30 })
  await fetch(`${h.base}/slots`)
  assert.equal(h.counts().slotCalls, 1)
  assert.equal(h.counts().durationCalls, 1)
  h.state.ok = false
  const down = await fetch(`${h.base}/slots`)
  assert.equal(down.status, 503)
  assert.deepEqual(await down.json(), { error: 'unavailable' })
  await h.close()
})

test('rien n’est proposé ni réservé avant un premier contrôle réussi', async () => {
  const h = await harness({ state: { ok: null, failures: 1 } })
  assert.equal((await fetch(`${h.base}/slots`)).status, 503)
  assert.equal((await h.post(REQUEST)).status, 503)
  assert.equal(h.counts().slotCalls, 0)
  assert.equal(h.counts().bookings, 0)
  await h.close()
})

test('slots : sans la durée, les créneaux partent quand même', async () => {
  const h = await harness({ duration: () => { throw new Error('x') } })
  const res = await fetch(`${h.base}/slots`)
  assert.equal(res.status, 200)
  assert.deepEqual(Object.keys(await res.json()), ['days'])
  await h.close()
})

test('slots : erreur cal.com → 503', async () => {
  const h = await harness({ slots: () => { throw new Error('x') } })
  assert.equal((await fetch(`${h.base}/slots`)).status, 503)
  await h.close()
})

test('book : réservation, puis courriel déjà engagé', async () => {
  const h = await harness()
  const res = await h.post(REQUEST)
  assert.equal(res.status, 201)
  assert.deepEqual(await res.json(), { start: SLOT, channel: 'visio', email: 'jeanne@example.fr', phone: '+33612345678' })
  const again = await h.post({ ...REQUEST, start: '2026-10-05T09:00:00.000Z' })
  assert.equal(again.status, 429)
  assert.deepEqual(await again.json(), { error: 'limit_email' })
  await h.close()
})

test('book : 415, 413, JSON invalide, champs', async () => {
  const h = await harness()
  assert.equal((await h.post(REQUEST, { 'Content-Type': 'text/plain' })).status, 415)
  assert.equal((await h.post({ ...REQUEST, message: 'x'.repeat(9000) })).status, 413)
  const broken = await h.post('{')
  assert.equal(broken.status, 400)
  assert.deepEqual(await broken.json(), { error: 'invalid' })
  const fields = await h.post({ ...REQUEST, email: 'nope' })
  assert.equal(fields.status, 400)
  assert.deepEqual(await fields.json(), { error: 'invalid', fields: { email: 'invalid' } })
  await h.close()
})

test('book : le pot de miel répond 201 sans rien réserver', async () => {
  const h = await harness()
  const res = await h.post({ ...REQUEST, website: 'http://spam' })
  assert.equal(res.status, 201)
  assert.equal(h.counts().bookings, 0)
  assert.equal(h.logs.at(-1)?.code, 'honeypot')
  await h.close()
})

test('book : créneau absent de la relecture → 409 sans appeler cal.com', async () => {
  const h = await harness()
  const res = await h.post({ ...REQUEST, start: '2026-10-05T12:00:00.000Z' })
  assert.equal(res.status, 409)
  assert.deepEqual(await res.json(), { error: 'slot_taken' })
  assert.equal(h.counts().bookings, 0)
  await h.close()
})

test('book : deux visiteurs sur le même créneau, un seul gagne', async () => {
  // cal.com retire le créneau dès qu'il est réservé.
  let booked = () => 0
  const h = await harness({
    slots: () => (booked() ? { '2026-10-05': [{ start: '2026-10-05T11:00:00.000+02:00' }] } : SLOTS),
  })
  booked = () => h.counts().bookings
  const [a, b] = await Promise.all([
    h.post(REQUEST),
    h.post({ ...REQUEST, email: 'autre@example.fr' }),
  ])
  assert.deepEqual([a.status, b.status].sort(), [201, 409])
  assert.equal(h.counts().bookings, 1)
  await h.close()
})

test('book : cal.com refuse → 502 et alerte immédiate', async () => {
  const h = await harness({ outcome: { kind: 'rejected', status: 400 } })
  const res = await h.post(REQUEST)
  assert.equal(res.status, 502)
  assert.deepEqual(await res.json(), { error: 'booking_failed' })
  assert.deepEqual(h.failures, ['booking_rejected_400'])
  await h.close()
})

test('book : adresse sans MX refusée par cal.com → erreur de champ, sans alerte', async () => {
  const h = await harness({ outcome: { kind: 'email_undeliverable' } })
  const res = await h.post(REQUEST)
  assert.equal(res.status, 400)
  assert.deepEqual(await res.json(), { error: 'invalid', fields: { email: 'undeliverable' } })
  assert.deepEqual(h.failures, [])
  await h.close()
})

test('book : 503 quand la surveillance est en panne', async () => {
  const h = await harness({ state: { ok: false, reason: 'google', failures: 2 } })
  assert.equal((await h.post(REQUEST)).status, 503)
  await h.close()
})

test('le journal ne porte aucun champ du formulaire', async () => {
  const h = await harness()
  await h.post({ ...REQUEST, channel: 'phone', phone: '0612345678', name: 'Jeanne Martin' })
  const text = JSON.stringify(h.logs)
  for (const secret of ['Jeanne', 'Martin', 'jeanne@example.fr', '612345678', 'Aix', 'T3', '127.0.0.1']) {
    assert.equal(text.includes(secret), false, secret)
  }
  await h.close()
})

test('route inconnue → 404', async () => {
  const h = await harness()
  const res = await fetch(`${h.base}/nope`)
  assert.equal(res.status, 404)
  assert.deepEqual(await res.json(), { error: 'not_found' })
  await h.close()
})
