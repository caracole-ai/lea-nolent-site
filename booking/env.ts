/**
 * Les variables d'environnement du service, lues AU DÉMARRAGE. Aucune valeur
 * par défaut : un conteneur mal configuré refuse de démarrer plutôt que de
 * tourner sur une valeur de repli. Les clés sont listées dans `.env.example`.
 */
export function assertEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Variable d’environnement manquante : ${name} (voir booking/.env.example).`)
  return value
}

/** L'ID numérique du type d'événement cal.com (« Rendez-vous découverte »). */
export function assertEventTypeId(): number {
  const raw = assertEnv('CAL_EVENT_TYPE_ID')
  const id = Number(raw)
  if (!Number.isInteger(id) || id <= 0) throw new Error(`CAL_EVENT_TYPE_ID invalide : « ${raw} » (un entier, relevé dans l’URL de l’éditeur cal.com).`)
  return id
}
