import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FIELD_MAX } from './rules.ts'
import { normalizePhone, validateBooking } from './validate.ts'

const valid = {
  start: '2027-01-11T09:00:00.000Z',
  name: 'Camille Martin',
  email: 'camille@example.fr',
  phone: '06 12 34 56 78',
  channel: 'visio',
  timeZone: 'Europe/Paris',
}

test('une demande complète passe, champs rognés, téléphone normalisé', () => {
  const result = validateBooking({ ...valid, name: '  Camille Martin  ', city: ' Aix-en-Provence ', project: 'Visite avant achat', message: ' Un T3 à rénover ' })
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.equal(result.value.name, 'Camille Martin')
    assert.equal(result.value.phone, '+33612345678')
    assert.equal(result.value.city, 'Aix-en-Provence')
    assert.equal(result.value.project, 'Visite avant achat')
    assert.equal(result.value.message, 'Un T3 à rénover')
  }
})

test('champs requis : créneau, nom, courriel, téléphone, mode', () => {
  const result = validateBooking({})
  assert.equal(result.ok, false)
  if (!result.ok) {
    for (const key of ['start', 'name', 'email', 'phone', 'channel'] as const) {
      assert.equal(result.fields[key], 'required', key)
    }
    for (const key of ['city', 'project', 'message'] as const) {
      assert.equal(result.fields[key], undefined, key)
    }
  }
})

test('facultatifs absents : rien de vide ne part', () => {
  const result = validateBooking({ ...valid, city: '  ', message: '' })
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.equal('city' in result.value, false)
    assert.equal('message' in result.value, false)
    assert.equal('project' in result.value, false)
  }
})

test('longueurs', () => {
  const result = validateBooking({ ...valid, name: 'x'.repeat(FIELD_MAX.name + 1), city: 'v'.repeat(FIELD_MAX.city + 1), message: 'y'.repeat(FIELD_MAX.message + 1) })
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.fields.name, 'too_long')
    assert.equal(result.fields.city, 'too_long')
    assert.equal(result.fields.message, 'too_long')
  }
})

test('courriels', () => {
  for (const email of ['a@b.fr', 'prenom.nom+tag@sous.domaine.com']) {
    assert.equal(validateBooking({ ...valid, email }).ok, true, email)
  }
  for (const email of ['a@b', 'a b@c.fr', '@c.fr', 'a@.']) {
    const result = validateBooking({ ...valid, email })
    assert.equal(!result.ok && result.fields.email, 'invalid', email)
  }
})

test('téléphones', () => {
  assert.equal(normalizePhone('06 12 34 56 78'), '+33612345678')
  assert.equal(normalizePhone('06.12.34.56.78'), '+33612345678')
  assert.equal(normalizePhone('+44 20 7946 0958'), '+442079460958')
  assert.equal(normalizePhone('+33 (0)6'), null)
  assert.equal(normalizePhone('12345'), null)
  const wrong = validateBooking({ ...valid, phone: '12345' })
  assert.equal(!wrong.ok && wrong.fields.phone, 'invalid')
})

test('projet hors liste, mode inconnu, créneau non ISO', () => {
  const result = validateBooking({ ...valid, project: 'Piscine', channel: 'sur place', start: 'demain' })
  assert.equal(!result.ok && result.fields.project, 'invalid')
  assert.equal(!result.ok && result.fields.channel, 'invalid')
  assert.equal(!result.ok && result.fields.start, 'invalid')
})

test('fuseau inconnu : Paris ; alias gardé', () => {
  const result = validateBooking({ ...valid, timeZone: 'Mars/Olympus' })
  assert.equal(result.ok && result.value.timeZone, 'Europe/Paris')
  const kept = validateBooking({ ...valid, timeZone: 'America/Montreal' })
  assert.equal(kept.ok && kept.value.timeZone, 'America/Montreal')
})

test('les champs inconnus sont ignorés', () => {
  const result = validateBooking({ ...valid, admin: true })
  assert.equal(result.ok, true)
  if (result.ok) assert.equal('admin' in result.value, false)
})
