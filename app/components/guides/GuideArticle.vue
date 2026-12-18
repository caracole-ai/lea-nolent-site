<script setup lang="ts">
// Corps d'un guide : sommaire (.toc, ancres vers les h2 de l'article), article (slot), puis l'encart
// « Réservez un rdv découverte », les sources officielles (app/data/guides.ts) et « À lire aussi ».
// Styles : maquette/11-guides.css (.gart, .art, .ctabox, .src, .alire).
import { GUIDES, type GuideKey } from '~/data/guides'
import { path, type PageKey } from '~/data/pages'

defineProps<{
  guide: GuideKey
  /** sommaire : id du h2 et son texte */
  toc: { id: string, label: string }[]
  /** phrase de l'encart final */
  cta: string
  alire: { label: string, page: PageKey }[]
}>()
</script>

<template>
  <section class="acc guide-body">
    <div class="gart">
      <nav class="toc" aria-label="Sommaire"><a v-for="t in toc" :key="t.id" :href="`#${t.id}`">{{ t.label }}</a></nav>
      <article class="art">
        <slot />
        <div class="ctabox"><p>{{ cta }}</p><NuxtLink class="cta light" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink></div>
        <div class="src"><p class="eyeb label">Sources</p><ul><li v-for="s in GUIDES[guide].sources" :key="s.href"><a :href="s.href" rel="noopener">{{ s.label }}</a></li></ul></div>
        <nav class="alire" aria-label="À lire aussi"><p class="eyeb label">À lire aussi</p><ul><li v-for="l in alire" :key="l.page"><NuxtLink :to="path(l.page)">{{ l.label }}</NuxtLink></li></ul></nav>
      </article>
    </div>
  </section>
</template>

<style scoped>
.guide-body{position:relative;background-color:#EADFD2;padding:72px 32px 110px}
.ctabox .cta{padding:16px 26px;border-radius:999px;font-weight:600}
.label{margin:0 0 12px}
@media (max-width:760px){
  .guide-body{padding:40px 20px 64px}
  .ctabox .cta{align-self:stretch;padding:0 22px}
}
</style>
