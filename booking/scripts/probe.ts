import { DISPLAY_TIME_ZONE } from '../../shared/booking/rules.ts'
import type { BookingRequest } from '../../shared/booking/validate.ts'
import { createCal } from '../cal.ts'
import { CAL_VERSIONS } from '../config.ts'
import { assertEnv, assertEventTypeId } from '../env.ts'
import { bookingNotes } from '../notes.ts'
import { toDays } from '../slots.ts'

/**
 * La sonde de mise en place (docs/RENDEZ-VOUS.md, étape « Vérifier ») :
 *   npm run booking:probe -- <adresse-de-test>
 *
 * Elle affiche chaque statut et chaque corps, dans l'ordre, et s'arrête au
 * premier échec. Elle RÉSERVE deux rendez-vous réels avec l'adresse de test
 * (pas celle de Léa), puis les annule. Elle reste dans le dépôt : elle
 * resservira si cal.com change d'API. Consigner ses réponses en tête de `cal.ts`.
 */
const testEmail = process.argv[2]
if (!testEmail) throw new Error('Usage : npm run booking:probe -- <adresse-de-test>')
const eventTypeId = assertEventTypeId()
const cal = createCal({ apiKey: assertEnv('CAL_API_KEY'), eventTypeId })

const HOUR_MS = 60 * 60_000
const TEST_PHONE = '+33600000000'

function show(step: string, value: unknown): void {
  console.log(`\n── ${step}`)
  console.log(typeof value === 'string' ? value : JSON.stringify(value, null, 2))
}

function stop(step: string, why: string): never {
  console.error(`\n✗ ${step} : ${why}\n  → corriger dans cal.com (docs/RENDEZ-VOUS.md) avant d’aller plus loin.`)
  process.exit(1)
}

const parisTime = new Intl.DateTimeFormat('fr-FR', { timeZone: DISPLAY_TIME_ZONE, weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

function request(start: string, channel: 'visio' | 'phone'): BookingRequest {
  return {
    start, channel, name: 'Sonde du site', email: testEmail!, phone: TEST_PHONE,
    city: 'Aix-en-Provence', project: 'Je ne sais pas encore',
    message: 'Réservation de la sonde : annulée aussitôt.', timeZone: DISPLAY_TIME_ZONE,
  }
}

// 1. La clé.
const me = await cal.getMe()
show('1. GET /me', me)
if (me.status !== 200) stop('1', `statut ${me.status}`)

// 2. Le type d'événement : à comparer aux réglages de docs/RENDEZ-VOUS.md.
const eventType = await cal.getEventType()
const data = (eventType.body as { data?: Record<string, unknown> })?.data ?? {}
show(`2. GET /event-types/${eventTypeId} (${CAL_VERSIONS.eventTypes})`, {
  status: eventType.status,
  ...Object.fromEntries(['title', 'lengthInMinutes', 'beforeEventBuffer', 'afterEventBuffer', 'minimumBookingNotice',
    'slotInterval', 'bookingWindow', 'locations', 'bookingFields', 'scheduleId'].map((k) => [k, data[k]])),
})
console.log('  attendu : lieux Google Meet + téléphone du participant, question `notes` présente et facultative, aucune autre question obligatoire.')
if (eventType.status !== 200) stop('2', `statut ${eventType.status}`)

// 3. La connexion Google Agenda.
const google = await cal.checkGoogle()
show('3. GET /calendars/google/check', google)
if (google.status !== 200) stop('3', `statut ${google.status}`)

// 4. Les créneaux, à relire contre les disponibilités de Léa.
const before = toDays(await cal.getUpcomingSlots())
const starts = before.days.flatMap((day) => day.starts)
show('4. GET /slots', { jours: before.days.length, creneaux: starts.length, premiers: starts.slice(0, 8).map((s) => parisTime.format(new Date(s))) })
if (!starts.length) stop('4', 'aucun créneau')
const notice = Number(data.minimumBookingNotice ?? 0) * 60_000
const early = starts.find((s) => Date.parse(s) < Date.now() + notice)
if (early) stop('4', `créneau avant le préavis : ${early}`)

// 5. Réserver le premier créneau en visio : le lien Google Meet et les notes.
const first = starts[0]!
const visio = await cal.postBooking(request(first, 'visio'))
show('5. POST /bookings (visio)', visio)
const visioData = (visio.body as { data?: { uid?: string, location?: string, meetingUrl?: string, bookingFieldsResponses?: { notes?: string } } })?.data
if (visio.status !== 201 || !visioData?.uid) stop('5', `statut ${visio.status}`)
const meet = String(visioData.meetingUrl ?? visioData.location ?? '')
if (!meet.includes('meet.google.com')) console.warn(`  ⚠ lien de visio inattendu : « ${meet} » — le lien Meet peut n’apparaître qu’à la création de l’événement Google : vérifier dans l’agenda.`)
if (visioData.bookingFieldsResponses?.notes !== bookingNotes(request(first, 'visio'))) stop('5', 'les notes ne sont pas revenues telles quelles')

// 6. Le même créneau une seconde fois : ce que `CAL_SLOT_TAKEN` doit reconnaître.
const twice = await cal.postBooking(request(first, 'visio'))
show('6. POST /bookings (même créneau) → à reporter dans CAL_SLOT_TAKEN (booking/config.ts)', twice)
const twiceUid = (twice.body as { data?: { uid?: string } })?.data?.uid

// 7. Le créneau a disparu ; un autre, au téléphone.
const after = toDays(await cal.getUpcomingSlots()).days.flatMap((day) => day.starts)
if (after.includes(first)) stop('7', 'le créneau réservé est encore proposé')
const other = after.find((s) => Date.parse(s) > Date.parse(first) + 2 * HOUR_MS) ?? after[0]!
const phone = await cal.postBooking(request(other, 'phone'))
show('7. POST /bookings (téléphone)', phone)
const phoneUid = (phone.body as { data?: { uid?: string } })?.data?.uid

// 8. Tout annuler.
for (const uid of [visioData.uid, phoneUid, twiceUid].filter((u): u is string => Boolean(u))) {
  show(`8. POST /bookings/${uid}/cancel`, await cal.cancelBooking(uid, 'sonde'))
}
if (phone.status !== 201) stop('7', `statut ${phone.status}`)

console.log('\n✓ Sondes 1 à 8 passées. Reste à vérifier à la main : les deux événements apparus puis retirés dans le Google Agenda de Léa, avec les notes dans leur description, et les courriels reçus par l’adresse de test.')
