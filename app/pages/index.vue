<script setup lang="ts">
// Accueil (maquettes C-Pervenche 1440 px, C-Pervenche-XL 1920 px, C-Pervenche-Mobile 390 px).
// Une section par composant (app/components/home/), dans l'ordre de la maquette 1440 px.
// Adaptations des classes globales des maquettes : app/assets/css/responsive/home.css (sous .p-home).
import { enLigne } from '~/data/pages'

usePageSeo('home')
</script>

<template>
  <main id="contenu" class="p-home">
    <HomeHero />
    <HomeApropos />
    <SectionFormules />
    <HomeArtisans />
    <HomeProjets />
    <HomeMethode />
    <HomePrestations />
    <HomeTemoignages v-if="enLigne('temoignages')" />
    <HomeContact />
    <HomeInstagram />
  </main>
</template>
