<script setup lang="ts">
// JSON-LD commun à toutes les pages : l'entreprise, la personne, le site (HANDOFF-SEO.md §3.1).
import { SITE } from '~/data/site'
import { PAGES } from '~/data/pages'
import images from '~/data/images.json'

const abs = useSiteUrl()
const home = abs('/')

useHead({
  script: [jsonLdScript({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${home}#entreprise`,
        'name': SITE.name,
        'url': home,
        'telephone': SITE.phone.e164,
        'email': SITE.email.address,
        'image': abs(images['lea-nolent-portrait'].src),
        'priceRange': SITE.priceRange,
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': SITE.address.locality,
          'postalCode': SITE.address.postalCode,
          'addressRegion': SITE.address.region,
          'addressCountry': SITE.address.country,
        },
        'areaServed': SITE.zones.map(name => ({ '@type': 'City', name })),
        'founder': { '@id': `${home}#lea` },
        'sameAs': [SITE.instagram.url],
      },
      {
        '@type': 'Person',
        '@id': `${home}#lea`,
        'name': SITE.person,
        'jobTitle': SITE.jobTitle,
        'memberOf': { '@type': 'Organization', 'name': 'Ordre des architectes' },
        'worksFor': { '@id': `${home}#entreprise` },
        'url': abs(PAGES.quiSuisJe.path),
        'sameAs': [SITE.instagram.url],
      },
      {
        '@type': 'WebSite',
        '@id': `${home}#site`,
        'url': home,
        'name': SITE.name,
        'inLanguage': 'fr-FR',
        'publisher': { '@id': `${home}#entreprise` },
      },
    ],
  })],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
