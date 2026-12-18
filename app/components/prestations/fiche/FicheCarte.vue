<script setup lang="ts">
// Carte « prestation » (.pcard) : page Prestations (avec la description courte) et
// « Les autres prestations » des fiches (.mini, sans description ni icône).
// Étape, prix et description viennent de la carte des prix (CARTE).
import { FICHES, ligneCarte, type FicheKey } from '~/data/fiches'
import { path } from '~/data/pages'

const props = defineProps<{ page: FicheKey, mini?: boolean }>()
const fiche = computed(() => FICHES[props.page])
const carte = computed(() => ligneCarte(props.page))
</script>

<template>
  <NuxtLink class="pcard" :class="{ mini }" :to="path(page)">
    <span class="pc-top"><span class="stage">{{ carte.groupe.titre }}</span><span class="cic pc-ic"><AppIcon :name="fiche.icon" :size="20" /></span></span>
    <span class="pn">{{ fiche.nom[0] }}<em>{{ fiche.nom[1] }}</em></span>
    <FichePrix class="pp" :prix="carte.ligne.prix" />
    <span v-if="!mini" class="pd">{{ carte.ligne.description }}</span>
    <span class="go">Découvrir <span aria-hidden="true">→</span></span>
  </NuxtLink>
</template>

<style scoped>
.pc-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
.pc-ic{width:44px;height:44px;color:#86A6EA;background:#F4EEE6}
</style>
