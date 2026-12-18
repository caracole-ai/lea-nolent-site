<script setup lang="ts">
// « Rénover à … » en photo et trois étapes (.locg) : Aix-en-Provence, Les Pennes-Mirabeau.
// Titre et introduction viennent de la page (slots) ; une étape peut finir sur un lien.
// Styles : maquette/11-guides.css (.locg), maquette/07-pages.css (.stp).
import { path, type PageKey } from '~/data/pages'
import type { ImageName } from '~/components/SiteImg.vue'

export interface SeoStep {
  titre: string
  /** fin du titre, en italique */
  em: string
  texte: string
  lien?: { label: string, page: PageKey }
}

defineProps<{
  eyebrow: string
  image: ImageName
  alt: string
  steps: SeoStep[]
}>()
const num = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section class="acc seo-local">
    <div class="wrap locg">
      <div class="ph"><SiteImg :name="image" :alt="alt" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 45vw, 540px" /></div>
      <div class="tx">
        <p class="eyeb">{{ eyebrow }}</p>
        <h2 class="ttl h2"><slot name="title" /></h2>
        <p class="intro"><slot name="intro" /></p>
        <div class="steps2">
          <div v-for="(s, i) in steps" :key="s.titre" class="stp"><span class="outline" aria-hidden="true">{{ num(i) }}</span><div><h3>{{ s.titre }} <em>{{ s.em }}</em></h3><p>{{ s.texte }}{{ s.lien ? ' ' : '' }}<NuxtLink v-if="s.lien" :to="path(s.lien.page)">{{ s.lien.label }}</NuxtLink></p></div></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.seo-local{position:relative;background-color:#F4EEE6;padding:110px 32px}
.intro{margin:0;font-size:18px;opacity:.85;max-width:520px}
.stp:last-child{border-bottom:1px solid rgba(74,54,46,.16)}
@media (max-width:760px){
  .seo-local{padding:64px 20px 56px}
  .intro{font-size:16.5px}
}
</style>
