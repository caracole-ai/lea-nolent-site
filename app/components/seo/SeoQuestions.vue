<script setup lang="ts">
// « Vos questions, mes réponses » des pages locales : cartes « Guide », questions fréquentes en <details>,
// puis « Où j'interviens » (les 4 pages locales, la page courante marquée).
// Les questions viennent de app/data/faq.ts, le même tableau que le JSON-LD FAQPage de la page.
// Styles : maquette/10-seo.css (.faq, .zones, .gcards), maquette/11-guides.css (.qr).
import { FAQ, type SeoPageKey } from '~/data/faq'
import { path } from '~/data/pages'
import { FOOTER_ARCHITECTE } from '~/data/navigation'
import type { GuideKey } from '~/data/guides'

const props = defineProps<{
  page: SeoPageKey
  guides: GuideKey[]
}>()
const faq = computed(() => FAQ[props.page])
const current = computed(() => path(props.page))
</script>

<template>
  <section class="acc seo-questions">
    <div class="wrap qr">
      <div class="side">
        <p class="eyeb">Questions fréquentes</p>
        <h2 class="ttl h2">Vos questions, <br><span class="u">mes réponses</span></h2>
        <GuideCartes :guides="guides" />
      </div>
      <div class="faq">
        <details v-for="(f, i) in faq" :key="f.q" :open="i === 0"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
      </div>
    </div>
    <nav class="zones" aria-label="Zones d’intervention">
      <template v-for="z in FOOTER_ARCHITECTE" :key="z.to">
        <span v-if="z.to === current" aria-current="page">{{ z.label }}</span>
        <NuxtLink v-else :to="z.to">{{ z.label }}</NuxtLink>
      </template>
    </nav>
  </section>
</template>

<style scoped>
.seo-questions{position:relative;background-color:#F4EEE6;padding:110px 32px 96px}
.side{display:flex;flex-direction:column;gap:16px}
.zones{margin-top:88px}
@media (max-width:760px){
  .seo-questions{padding:64px 20px 56px}
  .side{gap:12px}
  .zones{margin-top:48px}
}
</style>
