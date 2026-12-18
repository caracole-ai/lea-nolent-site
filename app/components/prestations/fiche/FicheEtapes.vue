<script setup lang="ts">
// Étapes numérotées (.steps2 / .stp) : « Comment ça se passe » des fiches, « Trois étapes pour démarrer »
// de la page Prestations. La dernière étape ferme la liste d'un filet.
import type { Etape } from '~/data/fiches'

defineProps<{ etapes: Etape[] }>()
const numero = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <div class="steps2">
    <div v-for="(e, i) in etapes" :key="e.texte" class="stp" :class="{ 'stp-fin': i === etapes.length - 1 }"><span class="outline" aria-hidden="true">{{ numero(i) }}</span><div><h3>{{ e.titre[0] }}<em>{{ e.titre[1] }}</em>{{ e.titre[2] }}</h3><p>{{ e.texte }}</p></div></div>
  </div>
</template>

<style scoped>
.stp-fin{border-bottom:1px solid rgba(74,54,46,.16)}
</style>
