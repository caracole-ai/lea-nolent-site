<script setup lang="ts">
// Page locale « Architecte à Aix-en-Provence » (maquette Page-SEO-Architecte-Aix).
// JSON-LD : FAQPage généré depuis la FAQ visible (app/data/faq.ts) ; l'entreprise est dans le graphe commun (app.vue).
import { faqPageJsonLd } from '~/data/faq'
import { path } from '~/data/pages'
import type { SeoStep } from '~/components/seo/SeoLocal.vue'

const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Architecte à Aix-en-Provence', page: 'seoAix' }] as const
usePageSeo('seoAix', {
  breadcrumb: [...crumb],
  image: 'visite-avant-achat-salon-cheminee',
  jsonld: [faqPageJsonLd('seoAix', useSiteUrl())],
})

const steps: SeoStep[] = [
  { titre: 'Le centre', em: 'ancien', texte: 'C’est un site patrimonial remarquable\u00A0: fenêtres, volets, façade et toiture demandent l’accord de l’Architecte des Bâtiments de France. Les fenêtres en PVC y sont proscrites. Je prépare et dépose le dossier.', lien: { label: 'Voir les démarches', page: 'guideAix' } },
  { titre: 'Les appartements', em: 'anciens', texte: 'Poutres, tomettes, pièces en enfilade\u00A0: on garde le caractère, on gagne de la lumière et des rangements.' },
  { titre: 'Les maisons et', em: 'bastides', texte: 'De Puyricard aux Milles, je compare plusieurs scénarios en 3D avant de parler d’extension\u00A0: réorganiser coûte souvent moins cher qu’agrandir.' },
]
</script>

<template>
  <main id="contenu" class="seo">
    <SeoHero :crumb="[...crumb]" eyebrow="Rénovation de maison et d’appartement" image="visite-avant-achat-salon-cheminee" alt="Salon d’une maison d’Aix-en-Provence, vue 3D&nbsp;: cheminée mise en valeur, poutres apparentes et tomettes" fig-page="houseVt">
      <template #title>Architecte <span class="u">à Aix-en-Provence</span></template>
      <template #lead>J’accompagne la rénovation de votre appartement ou de votre maison, à Aix et autour. Vous faites ce qui est à votre portée et ne payez que l’aide dont vous avez besoin.</template>
      <template #caption>Vue 3D, maison à Aix-en-Provence&nbsp;: la cheminée mise en valeur</template>
    </SeoHero>
    <SeoLocal eyebrow="Rénover à Aix" image="house-vt-aix-sejour-cheminee" alt="Séjour d’une maison d’Aix-en-Provence avant travaux, poutres apparentes et cheminée" :steps="steps">
      <template #title>Ce qui compte <br><span class="u">pour un projet aixois</span></template>
      <template #intro>Chaque bâti a ses contraintes. Mieux vaut les connaître avant d’acheter ou de commander.</template>
    </SeoLocal>
    <SectionFormules :to="path('prestations')" />
    <SeoProjets>
      <template #title>Des projets <span class="u">à Aix et autour</span></template>
      <SeoProjet projet="houseVt" />
      <SeoProjet projet="garbin" rev />
    </SeoProjets>
    <SeoTarifs />
    <SeoQuestions page="seoAix" :guides="['guideAix', 'guidePrix']" />
    <PreFooter />
  </main>
</template>
