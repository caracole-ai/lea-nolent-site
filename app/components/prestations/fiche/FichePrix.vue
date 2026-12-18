<script setup lang="ts">
// Prix d'une prestation, écrit comme dans les maquettes :
// « <small>dès</small> 150 € <small>/ visite</small> », ou « sur devis » sans montant.
// La classe (.price, .pp…) est posée par le parent.
import type { Prix } from '~/data/prestations'

const props = defineProps<{ prix: Prix }>()
const montant = computed(() => props.prix.montant === undefined ? undefined : `${props.prix.montant}\u00A0€`)
</script>

<template>
  <span v-if="montant === undefined">sur devis</span>
  <span v-else><small v-if="prix.des">dès</small>{{ prix.des ? ' ' : '' }}{{ montant }}<template v-if="prix.unite">{{ ' ' }}<small>/ {{ prix.unite }}</small></template></span>
</template>
