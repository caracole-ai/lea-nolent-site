import { createServer } from 'node:http'
import { createApp } from './app.ts'
import { createCal } from './cal.ts'
import { SERVICE_PORT } from './config.ts'
import { assertEnv, assertEventTypeId } from './env.ts'
import { createLimits } from './limits.ts'
import { createMonitor } from './monitor.ts'

/**
 * Le service de rendez-vous : le point d'entrée du conteneur
 * (`lea-nolent-booking`) et de `npm run booking:dev`. Tout est lu AU
 * DÉMARRAGE ; une valeur manquante l'empêche de démarrer.
 */
const apiKey = assertEnv('CAL_API_KEY')
const pingUrl = assertEnv('HC_PING_URL')
const host = assertEnv('BOOKING_LISTEN_HOST')
const eventTypeId = assertEventTypeId()

/** Une ligne JSON par événement — jamais un champ du formulaire (voir `app.ts`). */
const log = (entry: Record<string, unknown>) => console.log(JSON.stringify(entry))

const cal = createCal({ apiKey, eventTypeId })
const monitor = createMonitor({ checkHealth: cal.checkHealth, pingUrl, log })
const handle = createApp({ cal, monitor, limits: createLimits(), log })

createServer((req, res) => void handle(req, res)).listen(SERVICE_PORT, host, () => {
  log({ t: new Date().toISOString(), route: 'start', code: `listening:${host}:${SERVICE_PORT}` })
  monitor.start()
})
