<script setup lang="ts">
// « Rénover à … » en cartes photo (.ideas) : Marseille (3 cartes, crédit photo), Rénovation (4 cartes).
// Styles : maquette/07-pages.css (.ideas, .idea), maquette/11-guides.css (.seo .ideas).
import type { ImageName } from '~/components/SiteImg.vue'

export interface SeoIdea {
  image: ImageName
  alt: string
  titre: string
  texte: string
}

const props = defineProps<{
  eyebrow: string
  ideas: SeoIdea[]
  /** texte à droite du titre */
  aside?: string
  /** légende des photos, sous les cartes */
  credit?: string
}>()
const four = computed(() => props.ideas.length === 4)
const num = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section class="acc seo-ideas">
    <div class="wrap">
      <SeoHead :eyebrow="eyebrow">
        <template #title><slot name="title" /></template>
        <template v-if="aside" #aside><p class="aside">{{ aside }}</p></template>
      </SeoHead>
      <div class="ideas" :class="{ four }">
        <div v-for="(d, i) in ideas" :key="d.titre" class="idea"><div class="ph"><SiteImg :name="d.image" :alt="d.alt" :sizes="four ? '(max-width: 760px) 100vw, (max-width: 1100px) 25vw, 310px' : '(max-width: 760px) 100vw, (max-width: 1100px) 33vw, 420px'" /></div><div><span class="no">{{ num(i) }}</span><h3>{{ d.titre }}</h3><p>{{ d.texte }}</p></div></div>
      </div>
      <p v-if="credit" class="credit">{{ credit }}</p>
    </div>
  </section>
</template>

<style scoped>
.seo-ideas{position:relative;background-color:#F4EEE6;padding:110px 32px}
.aside{margin:0;max-width:400px;font-size:17px;opacity:.85}
@media (max-width:760px){
  .seo-ideas{padding:64px 20px 56px}
  .aside{font-size:16px}
}
</style>
