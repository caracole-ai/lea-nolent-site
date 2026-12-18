<script setup lang="ts">
// Page locale « Architecte aux Pennes-Mirabeau » (maquette Page-SEO-Architecte-PennesMirabeau).
// JSON-LD : FAQPage généré depuis la FAQ visible (app/data/faq.ts) ; l'entreprise est dans le graphe commun (app.vue).
import { faqPageJsonLd } from '~/data/faq'
import { path } from '~/data/pages'
import type { SeoStep } from '~/components/seo/SeoLocal.vue'

const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Architecte aux Pennes-Mirabeau', page: 'seoPennes' }] as const
usePageSeo('seoPennes', {
  breadcrumb: [...crumb],
  image: 'le-garbin-calas-scenario-b-3d',
  jsonld: [faqPageJsonLd('seoPennes', useSiteUrl())],
})

const steps: SeoStep[] = [
  { titre: 'Réorganiser', em: 'l’existant', texte: 'Ouvrir la cuisine, créer une suite parentale, gagner des rangements\u00A0: plusieurs scénarios en 3D avant de toucher un mur.' },
  { titre: 'Transformer', em: 'le garage', texte: 'Au-delà de 5\u00A0m², il faut une déclaration préalable. Je vérifie aussi les places de stationnement exigées par le plan local d’urbanisme.' },
  { titre: 'Agrandir', em: 'la maison', texte: 'En zone urbaine, une déclaration préalable suffit en général jusqu’à 40\u00A0m². Au-delà, il faut un permis de construire. Je vérifie votre zone et je prépare le dossier.' },
]
</script>

<template>
  <main id="contenu" class="seo">
    <SeoHero :crumb="[...crumb]" eyebrow="Rénovation et extension de maison" image="le-garbin-calas-scenario-b-3d" alt="Vue 3D du dressing Le Garbin, à Calas&nbsp;: dressing éclairé, miroir et étagères" fig-page="garbin">
      <template #title>Architecte <span class="u">aux Pennes-Mirabeau</span></template>
      <template #lead>Entre Aix et Marseille, je vous aide à agrandir, réorganiser ou rénover votre maison, du premier croquis au dossier en mairie.</template>
      <template #caption>Le Garbin, à Calas&nbsp;: un placard devient dressing</template>
    </SeoHero>
    <SeoLocal eyebrow="Rénover aux Pennes-Mirabeau" image="loft-milan-verriere" alt="Plan de travail et maquette d’étude sous verrière" :steps="steps">
      <template #title>Agrandir <br><span class="u">ou réorganiser&nbsp;?</span></template>
      <template #intro>Avant de construire, on regarde ce que la maison peut déjà offrir.</template>
    </SeoLocal>
    <SectionFormules :to="path('prestations')" />
    <SeoProjets>
      <template #title>Des projets <span class="u">dans les environs</span></template>
      <SeoProjet projet="garbin" />
      <SeoProjet projet="houseVt" rev />
    </SeoProjets>
    <SeoTarifs />
    <SeoQuestions page="seoPennes" :guides="['guidePrix', 'guideAuto']" />
    <PreFooter />
  </main>
</template>
