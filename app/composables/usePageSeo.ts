// <head> d'une page : titre, description, canonique, Open Graph et JSON-LD (HANDOFF-SEO.md §2 et §3).
// Le JSON-LD commun (entreprise, personne, site) est posé une fois pour toutes dans app.vue.
import { PAGES, type PageKey } from '~/data/pages'
import images from '~/data/images.json'
import type { ImageName } from '~/components/SiteImg.vue'

export interface Crumb {
  label: string
  page: PageKey
}

export interface PageSeoOptions {
  /** fil d'Ariane visible de la page, accueil compris (BreadcrumbList) */
  breadcrumb?: Crumb[]
  /** image de partage (Open Graph) ; par défaut le portrait de Léa */
  image?: ImageName
  /** 'article' pour les guides */
  type?: 'website' | 'article'
  /** blocs JSON-LD propres à la page (Article, FAQPage, Service…) */
  jsonld?: Record<string, unknown>[]
}

export function useSiteUrl() {
  const { siteUrl } = useRuntimeConfig().public
  return (path: string) => `${siteUrl}${path}`
}

/** JSON sûr dans une balise <script> : aucun « </script> » possible */
export function jsonLdScript(data: Record<string, unknown>) {
  return {
    type: 'application/ld+json' as const,
    innerHTML: JSON.stringify(data).replace(/</g, '\\u003c'),
  }
}

export function usePageSeo(key: PageKey, options: PageSeoOptions = {}) {
  const page = PAGES[key]
  const abs = useSiteUrl()
  const url = abs(page.path)
  const image = abs(images[options.image ?? 'lea-nolent-portrait'].src)

  useSeoMeta({
    title: page.title,
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogUrl: url,
    ogType: options.type ?? 'website',
    ogImage: image,
    ogLocale: 'fr_FR',
    ogSiteName: 'Léa Nolent Architecture',
    twitterCard: 'summary_large_image',
  })

  const scripts = [...(options.jsonld ?? [])]
  if (options.breadcrumb?.length) {
    scripts.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': options.breadcrumb.map((c, i) => ({
        '@type': 'ListItem',
        'position': i + 1,
        'name': c.label,
        'item': abs(PAGES[c.page].path),
      })),
    })
  }

  useHead({
    link: [{ rel: 'canonical', href: url }],
    script: scripts.map(jsonLdScript),
  })

  return { url, abs }
}
