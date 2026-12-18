<script setup lang="ts">
// En-tête de section des pages locales : surtitre et titre à gauche, texte ou lien à droite (slot « aside »).
defineProps<{ eyebrow: string }>()
</script>

<template>
  <div class="head">
    <div class="titles"><p class="eyeb">{{ eyebrow }}</p><h2 class="ttl h2"><slot name="title" /></h2></div>
    <slot name="aside" />
  </div>
</template>

<style scoped>
.head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 64px;margin-bottom:56px}
.titles{display:flex;flex-direction:column;gap:16px;max-width:760px}
@media (max-width:760px){
  .head{gap:16px;margin-bottom:32px}
  .titles{gap:12px}
}
</style>
