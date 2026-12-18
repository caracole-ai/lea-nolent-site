<script setup lang="ts">
// « Les autres prestations » d'une fiche : les quatre autres fiches en cartes .mini.
// Mobile : un carrousel à faire glisser (la carte suivante dépasse), comme les rails de la maquette mobile.
import { ORDRE_FICHES, type FicheKey } from '~/data/fiches'

const props = defineProps<{ page: FicheKey }>()
const autres = computed(() => ORDRE_FICHES.filter(k => k !== props.page))
</script>

<template>
  <section class="au">
    <div class="wrap">
      <FicheEntete eyebrow="À combiner">Les autres <span class="u">prestations</span></FicheEntete>
      <div class="grid4 au-rail">
        <FicheCarte v-for="k in autres" :key="k" :page="k" mini />
      </div>
    </div>
  </section>
</template>

<style scoped>
.au{position:relative;background:#F4EEE6;padding:100px 32px 110px}
@media (max-width:760px){
  .au{padding:64px 0 56px}
  .au .wrap > :deep(.ent){padding:0 20px}
  .au-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 20px;padding:6px 20px 22px;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
  .au-rail::-webkit-scrollbar{display:none}
  .au-rail > *{flex:0 0 84%;scroll-snap-align:start;min-width:0;box-sizing:border-box}
}
</style>
