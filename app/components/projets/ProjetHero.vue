<script setup lang="ts">
// En-tête d'une fiche projet (.pjh) : fil d'Ariane, surtitre, nom, texte et chiffres à gauche,
// image principale à droite (chargée en priorité). Maquettes Page-Projet-*.
// Slots : `title` (contenu du h1, avec son .u et ses <br>) ; par défaut, ce qui suit le h1
// (.badge, .lead, dl.facts).
import type { ImageName } from '~/components/SiteImg.vue'
import type { Crumb } from '~/composables/usePageSeo'

defineProps<{
  crumb: Crumb[]
  eyebrow: string
  image: ImageName
  alt: string
}>()
</script>

<template>
  <section class="pjhero">
    <div class="wrap pjh">
      <div class="pjhero-intro">
        <PageCrumb :items="crumb" />
        <p class="eyeb">{{ eyebrow }}</p>
        <h1 class="ttl"><slot name="title" /></h1>
        <slot />
      </div>
      <div class="cover">
        <SiteImg :name="image" :alt="alt" :priority="true" sizes="(max-width: 900px) 100vw, 620px" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.pjhero {
  position: relative;
  overflow: hidden;
  padding: 48px 32px 104px;
}

.pjhero-intro {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

@media (max-width: 760px) {
  .pjhero {
    padding: 24px 20px 56px;
  }

  .pjhero-intro {
    gap: 20px;
  }
}
</style>
