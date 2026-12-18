<script setup lang="ts">
// Cartes « Guide » (.gcards) : bloc « Guides » des pages locales et liste de la page /guides/.
// Titres et descriptions : app/data/guides.ts. Styles : maquette/10-seo.css, maquette/11-guides.css (.qr .gcards).
import { GUIDES, type GuideKey } from '~/data/guides'
import { path } from '~/data/pages'

defineProps<{ guides: GuideKey[] }>()
</script>

<template>
  <div class="gcards">
    <NuxtLink v-for="g in guides" :key="g" :to="path(g)"><span class="gk">Guide</span> <span class="gt">{{ GUIDES[g].carte.titre }}</span> <span class="gd">{{ GUIDES[g].carte.description }}</span></NuxtLink>
  </div>
</template>
