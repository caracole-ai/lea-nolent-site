<script setup lang="ts">
// Page « Architecte rénovation » (maquette Page-SEO-Architecte-Renovation).
// JSON-LD : FAQPage généré depuis la FAQ visible (app/data/faq.ts) ; l'entreprise est dans le graphe commun (app.vue).
import { faqPageJsonLd } from '~/data/faq'
import { path } from '~/data/pages'
import type { SeoIdea } from '~/components/seo/SeoIdeas.vue'

const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Architecte rénovation', page: 'seoRenovation' }] as const
usePageSeo('seoRenovation', {
  breadcrumb: [...crumb],
  image: 'studio-33-cuisine-tomettes',
  jsonld: [faqPageJsonLd('seoRenovation', useSiteUrl())],
})

const ideas: SeoIdea[] = [
  { image: 'lea-nolent-rendez-vous-client', alt: 'Léa Nolent en rendez-vous avec un client', titre: 'Un regard global', texte: 'Ce qu’on garde, ce qu’on change, dans quel ordre et pour quel budget\u00A0: on décide avant de dépenser.' },
  { image: 'le-garbin-scenario-a-dessus', alt: 'Maquette 3D d’un dressing vue de dessus, projet Le Garbin', titre: 'Des plans clairs', texte: 'Plans, vues 3D, matériaux\u00A0: un dossier que vous comprenez et que les artisans peuvent chiffrer.' },
  { image: 'croquis-coupe-alcove', alt: 'Croquis en coupe d’une alcôve', titre: 'Les démarches', texte: 'Déclaration préalable ou permis de construire\u00A0: je prépare le dossier et je suis l’instruction jusqu’à la réponse.' },
  { image: 'studio-33-table-basse-bois-recupere', alt: 'Table basse et banc fabriqués avec le bois récupéré d’une mezzanine', titre: 'Le chantier', texte: 'Des visites à l’unité ou au forfait, pour contrôler les entreprises ou vous montrer comment faire.' },
]
</script>

<template>
  <main id="contenu" class="seo">
    <SeoHero :crumb="[...crumb]" eyebrow="Auto-rénovation accompagnée ou clé en main" image="studio-33-cuisine-tomettes" alt="Cuisine rénovée sur tomettes, Studio 33 à Marseille" fig-page="studio33">
      <template #title>Architecte <span class="u">rénovation</span></template>
      <template #lead>Conseil, plans, démarches, chantier&nbsp;: j’interviens aux étapes où vous en avez besoin. Vous faites une partie des travaux vous-même, ou vous confiez tout à des entreprises.</template>
      <template #caption>La cuisine du Studio 33, à Marseille</template>
    </SeoHero>
    <SeoIdeas eyebrow="Pourquoi un architecte" :ideas="ideas">
      <template #title>Ce que j’apporte <br><span class="u">à votre rénovation</span></template>
    </SeoIdeas>
    <SectionFormules :to="path('prestations')" />
    <SeoProjets variant="carte">
      <template #title>Quatre rénovations, <span class="u">quatre missions</span></template>
      <SeoProjet projet="studio33" variant="carte" />
      <SeoProjet projet="nuitPrat" variant="carte" />
      <SeoProjet projet="houseVt" variant="carte" />
      <SeoProjet projet="garbin" variant="carte" />
    </SeoProjets>
    <SeoTarifs />
    <SeoQuestions page="seoRenovation" :guides="['guidePrix', 'guideAuto', 'guideAix']" />
    <PreFooter />
  </main>
</template>
