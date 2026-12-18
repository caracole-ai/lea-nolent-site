import type { SlotsData } from './cal.ts'

/**
 * Ce que le service rend du `data` de cal.com : des dates et des heures de
 * début, RIEN d'autre — ni titre, ni lieu, ni participant.
 */
export interface Days {
  days: { date: string, starts: string[] }[]
}

export function toDays(data: SlotsData): Days {
  const days = Object.keys(data)
    .sort()
    .map((date) => ({
      date,
      starts: (data[date] ?? []).map((slot) => new Date(slot.start).toISOString()).sort(),
    }))
    .filter((day) => day.starts.length)
  return { days }
}

export function hasStart({ days }: Days, iso: string): boolean {
  const wanted = new Date(iso).toISOString()
  return days.some((day) => day.starts.includes(wanted))
}
