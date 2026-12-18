<script setup lang="ts">
// « Réalisations » d'une page locale : en-tête, lien vers tous les projets, puis les projets (slot)
// en fiches (.sel) ou en cartes (.seoprj).
import { path } from '~/data/pages'

withDefaults(defineProps<{ variant?: 'fiche' | 'carte' }>(), { variant: 'fiche' })
</script>

<template>
  <section class="acc seo-projets">
    <div class="wrap">
      <SeoHead eyebrow="Réalisations">
        <template #title><slot name="title" /></template>
        <template #aside><NuxtLink class="lnk" :to="path('realisations')">Voir tous les projets</NuxtLink></template>
      </SeoHead>
      <div :class="variant === 'fiche' ? 'sel' : 'seoprj'"><slot /></div>
    </div>
  </section>
</template>

<style scoped>
.seo-projets{position:relative;padding:110px 32px}
@media (max-width:760px){
  .seo-projets{padding:64px 20px 56px}
}
</style>
