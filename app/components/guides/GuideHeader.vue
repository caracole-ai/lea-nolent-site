<script setup lang="ts">
// En-tête d'un guide (maquettes Page-Guide-*) et de la page /guides/ : fil d'Ariane, surtitre, titre (slot),
// une ligne sous le titre (slot : signature et date, ou accroche), photo à droite.
// Styles : maquette/10-seo.css (.seoh, .seofig), maquette/11-guides.css (.gfig, .byline).
import type { Crumb } from '~/composables/usePageSeo'
import type { ImageName } from '~/components/SiteImg.vue'

defineProps<{
  crumb: Crumb[]
  eyebrow: string
  image: ImageName
  alt: string
}>()
</script>

<template>
  <section class="acc guide-header">
    <div class="blob slow" aria-hidden="true" />
    <div class="wrap seoh">
      <div class="col">
        <PageCrumb :items="crumb" />
        <p class="eyeb">{{ eyebrow }}</p>
        <h1 class="ttl"><slot name="title" /></h1>
        <slot />
      </div>
      <figure class="seofig gfig"><SiteImg :name="image" :alt="alt" :priority="true" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 540px" /></figure>
    </div>
  </section>
</template>

<style scoped>
.guide-header{position:relative;overflow:hidden;padding:48px 32px 88px}
.blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.col{display:flex;flex-direction:column;gap:24px}
.ttl{margin:0;font-size:58px;line-height:1.02}
/* les attributs width/height de l'image (anti-décalage) ne doivent pas écraser l'aspect-ratio de la maquette */
.seofig :deep(img){height:auto}
@media (max-width:1100px){
  .ttl{font-size:48px}
}
@media (max-width:760px){
  .guide-header{padding:32px 20px 56px}
  .col{gap:18px}
  .ttl{font-size:40px;line-height:1.04}
}
</style>
