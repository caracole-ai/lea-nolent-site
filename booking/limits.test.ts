import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MAX_BOOKINGS_PER_IP_PER_DAY } from './config.ts'
import { createLimits } from './limits.ts'

const HOUR = 60 * 60_000

test('un rendez-vous à venir par courriel, casse ignorée, tombé une fois passé', () => {
  let clock = Date.parse('2026-10-01T08:00:00Z')
  const limits = createLimits(() => clock)
  limits.record('Jeanne@Example.fr', '1.1.1.1', '2026-10-05T08:30:00.000Z')
  assert.equal(limits.check('jeanne@example.fr', '2.2.2.2'), 'limit_email')
  clock = Date.parse('2026-10-05T09:00:00Z')
  assert.equal(limits.check('jeanne@example.fr', '2.2.2.2'), null)
})

test('plafond par IP sur 24 h glissantes', () => {
  let clock = Date.parse('2026-10-01T08:00:00Z')
  const limits = createLimits(() => clock)
  for (let i = 0; i < MAX_BOOKINGS_PER_IP_PER_DAY; i++) {
    assert.equal(limits.check(`p${i}@example.fr`, '1.1.1.1'), null)
    limits.record(`p${i}@example.fr`, '1.1.1.1', '2026-10-05T08:30:00.000Z')
    clock += HOUR
  }
  assert.equal(limits.check('autre@example.fr', '1.1.1.1'), 'rate')
  assert.equal(limits.check('autre@example.fr', '2.2.2.2'), null)
  // Le premier enregistrement sort de la fenêtre.
  clock = Date.parse('2026-10-02T08:00:01Z')
  assert.equal(limits.check('autre@example.fr', '1.1.1.1'), null)
})
