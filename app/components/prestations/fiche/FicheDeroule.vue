<script setup lang="ts">
// « Comment ça se passe » d'une fiche : le titre reste collé à gauche, les trois étapes défilent à droite.
import type { Fiche } from '~/data/fiches'

defineProps<{ fiche: Fiche }>()
</script>

<template>
  <section class="dr">
    <div class="wrap dr-grid">
      <div class="dr-head">
        <p class="eyeb">Le déroulé</p>
        <h2 class="ttl h2">Comment ça <span class="u">se passe</span></h2>
      </div>
      <FicheEtapes :etapes="fiche.deroule" />
    </div>
  </section>
</template>

<style scoped>
.dr{position:relative;padding:110px 32px}
.dr-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:80px;align-items:start}
.dr-head{position:sticky;top:140px;display:flex;flex-direction:column;gap:16px}
@media (max-width:760px){
  .dr{padding:64px 20px 56px}
  .dr-grid{grid-template-columns:minmax(0,1fr);gap:28px}
  .dr-head{position:static;gap:12px}
}
</style>
