import { CAL_TIMEOUT_MS, MONITOR_FAIL_THRESHOLD, MONITOR_INTERVAL_MS } from './config.ts'
import type { Health } from './cal.ts'

/**
 * La surveillance : savoir quand la réservation tombe.
 *
 * Toutes les `MONITOR_INTERVAL_MS`, `checkHealth()`. Un succès pingue
 * healthchecks.io (qui alerte par courriel s'il ne reçoit plus rien) ; à
 * `MONITOR_FAIL_THRESHOLD` échecs consécutifs, l'état passe à `ok: false` —
 * le service cesse alors de proposer des créneaux — et un `/fail` part avec le
 * CODE de la raison. Jamais une donnée personnelle vers healthchecks.io.
 */
export interface MonitorState {
  /** `null` tant que le premier contrôle n'a pas fini. */
  ok: boolean | null
  reason?: string
  failures: number
}

export interface MonitorOptions {
  checkHealth: () => Promise<Health>
  /** `null` : pas de check healthchecks.io ; les contrôles tournent, personne n'est alerté (`server.ts`). */
  pingUrl: string | null
  fetchImpl?: typeof fetch
  log?: (entry: Record<string, unknown>) => void
}

export function createMonitor({ checkHealth, pingUrl, fetchImpl = fetch, log = () => {} }: MonitorOptions) {
  const state: MonitorState = { ok: null, failures: 0 }
  let timer: ReturnType<typeof setInterval> | undefined

  /** Un ping raté ne lève rien : il est journalisé, en code. */
  async function ping(suffix: '' | '/fail', code?: string): Promise<void> {
    if (!pingUrl) return
    try {
      await fetchImpl(pingUrl + suffix, {
        method: suffix ? 'POST' : 'GET',
        body: code,
        signal: AbortSignal.timeout(CAL_TIMEOUT_MS),
      })
    } catch {
      log({ t: new Date().toISOString(), route: 'monitor', code: 'ping_failed' })
    }
  }

  async function runCheck(): Promise<void> {
    const health = await checkHealth()
    if (health.ok) {
      state.ok = true
      state.failures = 0
      delete state.reason
      await ping('')
      return
    }
    state.failures++
    state.reason = health.reason
    log({ t: new Date().toISOString(), route: 'monitor', code: health.reason, failures: state.failures })
    if (state.failures >= MONITOR_FAIL_THRESHOLD) {
      state.ok = false
      await ping('/fail', health.reason)
    }
  }

  /** Une réservation qui aurait dû passer : un prospect perdu n'attend pas deux contrôles. */
  function reportBookingFailure(code: string): Promise<void> {
    return ping('/fail', code)
  }

  function start(): void {
    void runCheck()
    timer = setInterval(() => void runCheck(), MONITOR_INTERVAL_MS)
  }

  function stop(): void {
    if (timer) clearInterval(timer)
  }

  return { state, runCheck, reportBookingFailure, start, stop }
}

export type Monitor = ReturnType<typeof createMonitor>
