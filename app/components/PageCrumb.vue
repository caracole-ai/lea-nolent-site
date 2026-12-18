<script setup lang="ts">
// Fil d'Ariane visible des pages intérieures (« Accueil / Prestations / Le workshop rénovation »).
// Passer la même liste à usePageSeo({ breadcrumb }) : le JSON-LD BreadcrumbList reste identique au visible.
// Le dernier élément est la page courante. Styles : .crumb dans maquette/07-pages.css.
import { PAGES } from '~/data/pages'
import type { Crumb } from '~/composables/usePageSeo'

defineProps<{ items: Crumb[] }>()
</script>

<template>
  <nav aria-label="Fil d’Ariane">
    <p class="crumb">
      <template v-for="(c, i) in items" :key="c.page">
        <span v-if="i > 0" aria-hidden="true">/</span>{{ ' ' }}
        <span v-if="i === items.length - 1" aria-current="page">{{ c.label }}</span>
        <NuxtLink v-else :to="PAGES[c.page].path">{{ c.label }}</NuxtLink>{{ ' ' }}
      </template>
    </p>
  </nav>
</template>
