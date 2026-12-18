<script setup lang="ts">
// « Pour qui ? » d'une fiche (« Les situations concernées » pour les dépôts) : trois cartes.
import type { Fiche } from '~/data/fiches'

defineProps<{ fiche: Fiche }>()
</script>

<template>
  <section class="pq">
    <div class="wrap">
      <FicheEntete :eyebrow="fiche.pourQui.eyebrow">{{ fiche.pourQui.titre[0] }}<span class="u">{{ fiche.pourQui.titre[1] }}</span>{{ fiche.pourQui.titre[2] }}</FicheEntete>
      <div class="grid3">
        <div v-for="c in fiche.pourQui.cartes" :key="c.titre" class="card"><span class="cic"><AppIcon :name="c.icon" :size="22" /></span><p class="ct">{{ c.titre }}</p><p>{{ c.texte }}</p></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pq{position:relative;background:#F4EEE6;padding:110px 32px}
@media (max-width:760px){
  .pq{padding:64px 20px 56px}
}
</style>
