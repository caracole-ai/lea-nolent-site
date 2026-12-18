import { MAX_BOOKINGS_PER_IP_PER_DAY } from './config.ts'

/**
 * Les plafonds, en mémoire : un seul conteneur, une seule instance. Un
 * redémarrage les remet à zéro — accepté.
 *   • par courriel (en minuscules) : un rendez-vous À VENIR ; l'entrée tombe
 *     quand son heure est passée ;
 *   • par IP : `MAX_BOOKINGS_PER_IP_PER_DAY` sur 24 h glissantes.
 * L'horloge est injectée pour les tests.
 */
const DAY_MS = 24 * 60 * 60_000

export function createLimits(now: () => number = Date.now) {
  const byEmail = new Map<string, number>()
  const byIp = new Map<string, number[]>()

  function recentFor(ip: string): number[] {
    const since = now() - DAY_MS
    const recent = (byIp.get(ip) ?? []).filter((t) => t > since)
    if (recent.length) byIp.set(ip, recent)
    else byIp.delete(ip)
    return recent
  }

  /** `null` si la réservation peut passer, sinon le code de la limite atteinte. */
  function check(email: string, ip: string): 'limit_email' | 'rate' | null {
    const key = email.toLowerCase()
    const booked = byEmail.get(key)
    if (booked !== undefined) {
      if (booked > now()) return 'limit_email'
      byEmail.delete(key)
    }
    return recentFor(ip).length >= MAX_BOOKINGS_PER_IP_PER_DAY ? 'rate' : null
  }

  function record(email: string, ip: string, startIso: string): void {
    byEmail.set(email.toLowerCase(), Date.parse(startIso))
    byIp.set(ip, [...recentFor(ip), now()])
  }

  return { check, record }
}
