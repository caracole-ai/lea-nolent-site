<script setup lang="ts">
// En-tête de section des pages Prestations : sur-titre (.eyeb) et titre (.ttl.h2) à gauche,
// un texte d'appui éventuel à droite (slot « aside »). Le titre passe par le slot par défaut.
defineProps<{ eyebrow: string }>()
</script>

<template>
  <div class="ent">
    <div class="ent-tx"><p class="eyeb">{{ eyebrow }}</p><h2 class="ttl h2"><slot /></h2></div>
    <slot name="aside" />
  </div>
</template>

<style scoped>
.ent{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 64px;margin-bottom:56px}
.ent-tx{display:flex;flex-direction:column;gap:16px;max-width:760px}
@media (max-width:760px){
  .ent{gap:14px;margin-bottom:28px}
  .ent-tx{gap:12px}
}
</style>
