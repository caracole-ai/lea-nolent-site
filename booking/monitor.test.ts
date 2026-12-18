import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Health } from './cal.ts'
import { MONITOR_FAIL_THRESHOLD } from './config.ts'
import { createMonitor } from './monitor.ts'

const PING = 'https://hc-ping.com/test'

function harness(results: Health[]) {
  const calls: { url: string, method: string, body: unknown }[] = []
  const fetchImpl = (async (url: string, init: RequestInit) => {
    calls.push({ url, method: init.method ?? 'GET', body: init.body })
    return new Response('OK')
  }) as unknown as typeof fetch
  let i = 0
  const monitor = createMonitor({ checkHealth: async () => results[i++]!, pingUrl: PING, fetchImpl })
  return { monitor, calls }
}

test('succès : ok, remise à zéro, ping simple', async () => {
  const { monitor, calls } = harness([{ ok: true }])
  assert.equal(monitor.state.ok, null)
  await monitor.runCheck()
  assert.equal(monitor.state.ok, true)
  assert.equal(monitor.state.failures, 0)
  assert.deepEqual(calls, [{ url: PING, method: 'GET', body: undefined }])
})

test('l’alerte attend le seuil d’échecs consécutifs', async () => {
  const failures: Health[] = Array.from({ length: MONITOR_FAIL_THRESHOLD }, () => ({ ok: false, reason: 'google' }))
  const { monitor, calls } = harness([{ ok: true }, ...failures])
  await monitor.runCheck()
  for (let n = 1; n < MONITOR_FAIL_THRESHOLD; n++) {
    await monitor.runCheck()
    assert.equal(monitor.state.ok, true, 'encore ok sous le seuil')
  }
  await monitor.runCheck()
  assert.equal(monitor.state.ok, false)
  assert.equal(monitor.state.reason, 'google')
  assert.deepEqual(calls.at(-1), { url: `${PING}/fail`, method: 'POST', body: 'google' })
})

test('un succès remet le compteur à zéro', async () => {
  const { monitor } = harness([{ ok: false, reason: 'cal_key' }, { ok: true }, { ok: false, reason: 'cal_key' }])
  await monitor.runCheck()
  await monitor.runCheck()
  await monitor.runCheck()
  assert.equal(monitor.state.failures, 1)
  assert.equal(monitor.state.ok, MONITOR_FAIL_THRESHOLD > 1 ? true : false)
})

test('échec de réservation : /fail immédiat', async () => {
  const { monitor, calls } = harness([])
  await monitor.reportBookingFailure('booking_rejected_400')
  assert.deepEqual(calls, [{ url: `${PING}/fail`, method: 'POST', body: 'booking_rejected_400' }])
})

test('un ping raté ne lève rien', async () => {
  const logs: unknown[] = []
  const monitor = createMonitor({
    checkHealth: async () => ({ ok: true }),
    pingUrl: PING,
    fetchImpl: (async () => { throw new Error('réseau') }) as unknown as typeof fetch,
    log: (entry) => logs.push(entry),
  })
  await monitor.runCheck()
  assert.equal(monitor.state.ok, true)
  assert.equal(logs.length, 1)
})

test('sans URL de ping : les contrôles tournent, rien ne part', async () => {
  const calls: unknown[] = []
  const monitor = createMonitor({
    checkHealth: async () => ({ ok: false, reason: 'google' }),
    pingUrl: null,
    fetchImpl: (async (url: string) => { calls.push(url); return new Response('OK') }) as unknown as typeof fetch,
  })
  for (let n = 0; n < MONITOR_FAIL_THRESHOLD; n++) await monitor.runCheck()
  await monitor.reportBookingFailure('booking_error')
  assert.equal(monitor.state.ok, false)
  assert.deepEqual(calls, [])
})
