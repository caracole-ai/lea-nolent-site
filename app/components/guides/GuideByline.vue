<script setup lang="ts">
// Signature d'un guide : « Par Léa Nolent, architecte inscrite à l’Ordre · Mis à jour le … ».
// La date vient de PAGES.<cle>.updated, la même que le dateModified du JSON-LD Article.
import { PAGES, path } from '~/data/pages'
import { dateLongue, type GuideKey } from '~/data/guides'

const props = defineProps<{ guide: GuideKey }>()
const updated = computed(() => PAGES[props.guide].updated)
</script>

<template>
  <p class="byline">Par <NuxtLink :to="path('quiSuisJe')">Léa Nolent</NuxtLink>, architecte inscrite à l’Ordre · Mis à jour le <time :datetime="updated">{{ dateLongue(updated) }}</time></p>
</template>
