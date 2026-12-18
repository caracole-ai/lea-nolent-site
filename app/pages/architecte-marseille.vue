<script setup lang="ts">
// Page locale « Architecte à Marseille » (maquette Page-SEO-Architecte-Marseille).
// JSON-LD : FAQPage généré depuis la FAQ visible (app/data/faq.ts) ; l'entreprise est dans le graphe commun (app.vue).
import { faqPageJsonLd } from '~/data/faq'
import { path } from '~/data/pages'
import type { SeoIdea } from '~/components/seo/SeoIdeas.vue'

const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Architecte à Marseille', page: 'seoMarseille' }] as const
usePageSeo('seoMarseille', {
  breadcrumb: [...crumb],
  image: 'studio-33-marseille-sejour',
  jsonld: [faqPageJsonLd('seoMarseille', useSiteUrl())],
})

const ideas: SeoIdea[] = [
  { image: 'studio-33-sejour-avant', alt: 'Le séjour du Studio 33 avant travaux, sombre, sous une grande mezzanine en bois', titre: 'Le potentiel, avant d’acheter', texte: 'Je visite avec vous pour repérer ce qui est faisable et ce qui coûtera cher, avant votre offre.' },
  { image: 'studio-33-coin-repas', alt: 'Le coin repas du Studio 33, entre les deux fenêtres', titre: 'La lumière', texte: 'Un trois-fenêtres est étroit et profond. Une cloison vitrée ou une estrade laissent circuler la lumière sans pousser les murs.' },
  { image: 'studio-33-evier-pierre', alt: 'L’ancien évier en pierre conservé dans le Studio 33, à Marseille', titre: 'Le caractère', texte: 'Pile en pierre, tomettes, cheminée\u00A0: on garde ce qui fait le charme du lieu, et on construit autour.' },
]
</script>

<template>
  <main id="contenu" class="seo">
    <SeoHero :crumb="[...crumb]" eyebrow="Rénovation d’appartement, visite avant achat" image="studio-33-marseille-sejour" alt="Le séjour du Studio 33 à Marseille, le canapé et la cloison vitrée verte du coin nuit" fig-page="studio33">
      <template #title>Architecte <span class="u">à Marseille</span></template>
      <template #lead>Studio, trois-fenêtres ou T3&nbsp;: je vous accompagne de la visite avant achat jusqu’au chantier. Vous gardez la main sur ce que vous faites vous-même.</template>
      <template #caption>Studio 33, Marseille&nbsp;: 33&nbsp;m² rénovés en famille</template>
    </SeoHero>
    <SeoIdeas eyebrow="Rénover à Marseille" :ideas="ideas" aside="Trois points à regarder avant de se lancer." credit="Photos&nbsp;: Studio 33, Marseille.">
      <template #title>Les questions <br><span class="u">d’un projet marseillais</span></template>
    </SeoIdeas>
    <SectionFormules :to="path('prestations')" />
    <SeoProjets>
      <template #title>Des projets <span class="u">à Marseille</span></template>
      <SeoProjet projet="studio33" />
      <SeoProjet projet="nuitPrat" rev />
    </SeoProjets>
    <SeoTarifs />
    <SeoQuestions page="seoMarseille" :guides="['guidePrix', 'guideAuto']" />
    <PreFooter />
  </main>
</template>
