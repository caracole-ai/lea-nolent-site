// robots.txt et llms.txt : les fichiers du handoff (dossier seo/ à la racine) sont la source.
// Le domaine provisoire « https://www.DOMAINE.fr » y est remplacé par l'adresse publique du site.
const PLACEHOLDER = 'https://www.DOMAINE.fr'

export async function seoFile(event: Parameters<typeof useRuntimeConfig>[0], name: 'robots.txt' | 'llms.txt') {
  const text = await useStorage('assets:seo').getItem<string>(name)
  if (!text) throw createError({ statusCode: 500, statusMessage: `seo/${name} introuvable` })
  const { siteUrl } = useRuntimeConfig(event).public
  return String(text)
    .split('\n')
    .filter(line => !line.includes('Remplacer') || !line.includes(PLACEHOLDER))
    .join('\n')
    .replaceAll(PLACEHOLDER, siteUrl)
}
