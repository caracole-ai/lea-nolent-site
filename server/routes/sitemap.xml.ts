// Sitemap : toutes les pages du registre app/data/pages.ts, avec leur date de mise à jour réelle.
import { PAGES } from '../../app/data/pages'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const urls = Object.values(PAGES).map((p) => {
    const priority = 'priority' in p ? `\n    <priority>${p.priority}</priority>` : ''
    return `  <url>\n    <loc>${siteUrl}${p.path}</loc>\n    <lastmod>${p.updated}</lastmod>${priority}\n  </url>`
  })
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
})
