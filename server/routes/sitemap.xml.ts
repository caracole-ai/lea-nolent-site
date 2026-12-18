// Sitemap : les pages publiées du registre app/data/pages.ts, avec leur date de mise à jour réelle.
import { enLigne, PAGES, type PageKey } from '../../app/data/pages'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const pages = (Object.keys(PAGES) as PageKey[]).filter(enLigne).map(key => PAGES[key])
  const urls = pages.map((p) => {
    const priority = 'priority' in p ? `\n    <priority>${p.priority}</priority>` : ''
    return `  <url>\n    <loc>${siteUrl}${p.path}</loc>\n    <lastmod>${p.updated}</lastmod>${priority}\n  </url>`
  })
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
})
