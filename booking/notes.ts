import { CONTACT_LABELS } from '../shared/booking/rules.ts'
import type { BookingRequest } from '../shared/booking/validate.ts'

/**
 * Le texte que Léa reçoit avec le rendez-vous : tout ce que le visiteur a écrit
 * dans le formulaire. Il part dans la question « Additional notes » (`notes`)
 * du type d'événement cal.com, qui le recopie dans la description de
 * l'événement Google Agenda et dans le courriel de réservation de Léa.
 * Mêmes libellés que le formulaire (`CONTACT_LABELS`).
 */
const CHANNEL_LABELS = { visio: 'Visio (Google Meet)', phone: 'Téléphone : Léa appelle' } as const

export function bookingNotes(req: BookingRequest): string {
  const lines = [
    `Rendez-vous demandé depuis le site.`,
    `Mode : ${CHANNEL_LABELS[req.channel]}`,
    `${CONTACT_LABELS.phone} : ${req.phone}`,
  ]
  if (req.city) lines.push(`${CONTACT_LABELS.city} : ${req.city}`)
  if (req.project) lines.push(`${CONTACT_LABELS.project} : ${req.project}`)
  if (req.message) lines.push('', `${CONTACT_LABELS.message} :`, req.message)
  return lines.join('\n')
}
