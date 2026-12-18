<script setup lang="ts">
// Page des guides (/guides/, HANDOFF-SEO.md §2) : pas de maquette. En-tête dans le style des guides,
// les 3 guides en cartes .gcards (même composant que les pages locales), pré-footer.
// Titre et description : PAGES.guides ; cartes : app/data/guides.ts.
import { GUIDE_KEYS } from '~/data/guides'
import { PAGES, type PageKey } from '~/data/pages'

const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Guides', page: 'guides' }] satisfies { label: string, page: PageKey }[]
usePageSeo('guides', { breadcrumb: crumb, image: 'croquis-coupe-alcove' })
</script>

<template>
  <main id="contenu" class="guide guides-index">
    <GuideHeader :crumb="crumb" eyebrow="Guides" image="croquis-coupe-alcove" alt="Croquis en coupe d’une alcôve">
      <template #title>Guides rénovation <br><span class="u">d’une architecte</span></template>
      <p class="lead">{{ PAGES.guides.description }}</p>
    </GuideHeader>
    <section class="acc guides-list">
      <div class="wrap">
        <GuideCartes :guides="GUIDE_KEYS" />
      </div>
    </section>
    <PreFooter />
  </main>
</template>

<style scoped>
.guides-list{position:relative;background-color:#EADFD2;padding:0 32px 110px}
.guides-list .gcards{grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:900px){
  .guides-list .gcards{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:760px){
  .guides-list{padding:0 20px 64px}
}
</style>
