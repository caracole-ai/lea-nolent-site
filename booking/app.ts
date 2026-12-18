import type { IncomingMessage, ServerResponse } from 'node:http'
import { API_BASE, HONEYPOT_FIELD, type ErrorCode } from '../shared/booking/rules.ts'
import { validateBooking } from '../shared/booking/validate.ts'
import type { Cal } from './cal.ts'
import { DURATION_CACHE_MS, MAX_BODY_BYTES, SLOTS_CACHE_MS } from './config.ts'
import type { createLimits } from './limits.ts'
import type { Monitor } from './monitor.ts'
import { hasStart, toDays, type Days } from './slots.ts'

/**
 * Les trois routes du service. Séparé de `server.ts` (qui lit l'environnement
 * et écoute) pour être exercé avec un faux cal.com (`app.test.ts`).
 *
 * Toute réponse est du JSON en `no-store`, SANS en-tête CORS (même origine
 * seulement). Le journal tient en `{ t, route, status, code }` : JAMAIS un
 * champ du formulaire, ni IP — les mentions légales affirment que le site
 * n'en garde aucune copie.
 */
export interface AppDeps {
  cal: Pick<Cal, 'getUpcomingSlots' | 'getDuration' | 'createBooking'>
  monitor: Pick<Monitor, 'state' | 'reportBookingFailure'>
  limits: ReturnType<typeof createLimits>
  log?: (entry: Record<string, unknown>) => void
  now?: () => number
}

type HttpCode = ErrorCode | 'not_found' | 'unsupported' | 'too_large'

// Pas de propriétés de paramètre (`constructor(readonly …)`) : ce n'est pas de
// la syntaxe effaçable, et Node refuserait le fichier.
class HttpError extends Error {
  readonly status: number
  readonly code: HttpCode
  constructor(status: number, code: HttpCode) {
    super(code)
    this.status = status
    this.code = code
  }
}

export function createApp({ cal, monitor, limits, log = () => {}, now = Date.now }: AppDeps) {
  let cache: { at: number, days: Days } | null = null
  let duration: { at: number, minutes: number } | null = null
  /** Le verrou : une promesse chaînée — deux visiteurs sur le même créneau, un seul gagne. */
  let queue: Promise<unknown> = Promise.resolve()

  function locked<T>(task: () => Promise<T>): Promise<T> {
    const run = queue.then(task, task)
    queue = run.catch(() => {})
    return run
  }

  async function freshDays(): Promise<Days> {
    const days = toDays(await cal.getUpcomingSlots(now()))
    cache = { at: now(), days }
    return days
  }

  async function cachedDays(): Promise<Days> {
    if (cache && now() - cache.at < SLOTS_CACHE_MS) return cache.days
    return freshDays()
  }

  /**
   * La durée du rendez-vous, affichée avec les créneaux. Si cal.com ne la rend
   * pas, la dernière valeur lue sert encore ; sans aucune, les créneaux partent
   * sans elle et la page ne l'affiche pas.
   */
  async function cachedMinutes(): Promise<number | undefined> {
    if (duration && now() - duration.at < DURATION_CACHE_MS) return duration.minutes
    try {
      duration = { at: now(), minutes: await cal.getDuration() }
    } catch { /* la valeur précédente, s'il y en a une */ }
    return duration?.minutes
  }

  function readBody(req: IncomingMessage): Promise<string> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = []
      let size = 0
      req.on('data', (chunk: Buffer) => {
        size += chunk.length
        if (size > MAX_BODY_BYTES) {
          reject(new HttpError(413, 'too_large'))
          req.destroy()
          return
        }
        chunks.push(chunk)
      })
      req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
      req.on('error', reject)
    })
  }

  function clientIp(req: IncomingMessage): string {
    const real = req.headers['x-real-ip']
    return (typeof real === 'string' && real) || req.socket.remoteAddress || 'unknown'
  }

  type Reply = { status: number, body: unknown, code?: string }

  // Rien n'est proposé ni réservé avant un premier contrôle réussi (`ok: null` au démarrage) :
  // le contrôle vérifie que le type d'événement est bien celui de Léa (cal.ts, `checkHealth`).
  async function slots(): Promise<Reply> {
    if (monitor.state.ok !== true) return { status: 503, body: { error: 'unavailable' }, code: 'unavailable' }
    try {
      const [days, minutes] = await Promise.all([cachedDays(), cachedMinutes()])
      return { status: 200, body: { ...days, minutes } }
    } catch {
      return { status: 503, body: { error: 'unavailable' }, code: 'cal_error' }
    }
  }

  function health(): Reply {
    const { ok, reason } = monitor.state
    if (ok === true) return { status: 200, body: { ok: true } }
    const why = ok === null ? 'starting' : reason
    return { status: 503, body: { ok: false, reason: why }, code: why }
  }

  async function book(req: IncomingMessage): Promise<Reply> {
    const type = req.headers['content-type'] ?? ''
    if (!type.split(';')[0]!.trim().toLowerCase().startsWith('application/json')) {
      throw new HttpError(415, 'unsupported')
    }
    const declared = Number(req.headers['content-length'])
    if (declared > MAX_BODY_BYTES) throw new HttpError(413, 'too_large')
    let input: unknown
    try { input = JSON.parse(await readBody(req)) } catch (error) {
      if (error instanceof HttpError) throw error
      return { status: 400, body: { error: 'invalid' }, code: 'invalid_json' }
    }

    const raw = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>
    const trap = raw[HONEYPOT_FIELD]
    if (typeof trap === 'string' && trap.trim()) {
      return { status: 201, body: { start: String(raw.start ?? ''), channel: String(raw.channel ?? ''), email: String(raw.email ?? '') }, code: 'honeypot' }
    }

    const result = validateBooking(input)
    if (!result.ok) return { status: 400, body: { error: 'invalid', fields: result.fields }, code: 'invalid' }
    const request = result.value

    if (monitor.state.ok !== true) return { status: 503, body: { error: 'unavailable' }, code: 'unavailable' }

    const ip = clientIp(req)
    const limit = limits.check(request.email, ip)
    if (limit) return { status: 429, body: { error: limit }, code: limit }

    return locked(async (): Promise<Reply> => {
      let days: Days
      try { days = await freshDays() } catch {
        return { status: 503, body: { error: 'unavailable' }, code: 'cal_error' }
      }
      if (!hasStart(days, request.start)) return { status: 409, body: { error: 'slot_taken' }, code: 'slot_taken' }

      const outcome = await cal.createBooking(request)
      if (outcome.kind === 'taken') return { status: 409, body: { error: 'slot_taken' }, code: 'slot_taken_cal' }
      if (outcome.kind === 'email_undeliverable') {
        return { status: 400, body: { error: 'invalid', fields: { email: 'undeliverable' } }, code: 'email_undeliverable' }
      }
      if (outcome.kind !== 'ok') {
        const code = outcome.kind === 'rejected' ? `booking_rejected_${outcome.status}` : 'booking_error'
        await monitor.reportBookingFailure(code)
        return { status: 502, body: { error: 'booking_failed' }, code }
      }

      limits.record(request.email, ip, outcome.start)
      cache = null
      const body: Record<string, string> = { start: outcome.start, channel: request.channel, email: request.email, phone: request.phone }
      return { status: 201, body, code: 'booked' }
    })
  }

  return async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
    // La base ne sert qu'à analyser un chemin relatif : aucune requête n'y part.
    const path = new URL(req.url ?? '/', 'http://localhost').pathname
    const route = `${req.method} ${path}`
    let reply: Reply
    try {
      if (req.method === 'GET' && path === `${API_BASE}/health`) reply = health()
      else if (req.method === 'GET' && path === `${API_BASE}/slots`) reply = await slots()
      else if (req.method === 'POST' && path === `${API_BASE}/book`) reply = await book(req)
      else throw new HttpError(404, 'not_found')
    } catch (error) {
      reply = error instanceof HttpError
        ? { status: error.status, body: { error: error.code }, code: error.code }
        : { status: 500, body: { error: 'booking_failed' }, code: 'internal' }
    }
    log({ t: new Date(now()).toISOString(), route, status: reply.status, code: reply.code })
    if (res.headersSent) return
    res.writeHead(reply.status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(reply.body))
  }
}
