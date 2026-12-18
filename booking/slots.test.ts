import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hasStart, toDays } from './slots.ts'

test('dates et heures dans l’ordre, jours vides retirés', () => {
  const result = toDays({
    '2026-10-06': [{ start: '2026-10-06T11:00:00.000+02:00' }, { start: '2026-10-06T10:30:00.000+02:00' }],
    '2026-10-05': [{ start: '2026-10-05T10:30:00.000+02:00' }],
    '2026-10-07': [],
  })
  assert.deepEqual(result, {
    days: [
      { date: '2026-10-05', starts: ['2026-10-05T08:30:00.000Z'] },
      { date: '2026-10-06', starts: ['2026-10-06T08:30:00.000Z', '2026-10-06T09:00:00.000Z'] },
    ],
  })
})

test('passage à l’heure d’hiver (25 octobre 2026)', () => {
  const result = toDays({
    '2026-10-23': [{ start: '2026-10-23T10:30:00.000+02:00' }],
    '2026-10-26': [{ start: '2026-10-26T10:30:00.000+01:00' }],
  })
  assert.deepEqual(result.days.map((day) => day.starts[0]), ['2026-10-23T08:30:00.000Z', '2026-10-26T09:30:00.000Z'])
})

test('aucun créneau', () => {
  assert.deepEqual(toDays({}), { days: [] })
})

test('rien d’autre que la date et l’heure ne sort', () => {
  const result = toDays({ '2026-10-05': [{ start: '2026-10-05T10:30:00.000+02:00', attendees: ['x'] } as never] })
  assert.deepEqual(Object.keys(result.days[0]!), ['date', 'starts'])
})

test('hasStart compare des instants, pas des chaînes', () => {
  const days = toDays({ '2026-10-05': [{ start: '2026-10-05T10:30:00.000+02:00' }] })
  assert.equal(hasStart(days, '2026-10-05T08:30:00.000Z'), true)
  assert.equal(hasStart(days, '2026-10-05T08:30:00Z'), true)
  assert.equal(hasStart(days, '2026-10-05T09:00:00.000Z'), false)
})
