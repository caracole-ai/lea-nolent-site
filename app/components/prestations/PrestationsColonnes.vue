<script setup lang="ts">
// Les 3 colonnes de prestations (proposition 2 validée) : accueil et page Prestations.
// Styles : maquette/05-prestations-colonnes.css, responsive/base.css.
import { COLONNES } from '~/data/prestations'
import { path } from '~/data/pages'
</script>

<template>
  <div class="pb-cols">
    <NuxtLink v-for="c in COLONNES" :key="c.num" class="pbf" :to="path(c.page)">
      <span class="num"><b>{{ c.num }}</b><span class="pic"><AppIcon :name="c.icon" :size="30" :stroke-width="c.iconStroke" /></span></span>
      <span class="t">{{ c.titre[0] }}<br class="br-d"> <em>{{ c.titre[1] }}</em></span>
      <span class="d">{{ c.description }}</span>
      <span class="inc">{{ c.inclus }}</span>
      <span class="go">Découvrir <i aria-hidden="true" /></span>
    </NuxtLink>
  </div>
</template>
