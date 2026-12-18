<script setup lang="ts">
// En-tête des pages locales (maquettes Page-SEO-Architecte-*) : fil d'Ariane, titre, accroche,
// boutons, repères, photo légendée qui mène au projet. Le titre, l'accroche et la légende
// viennent de la page (slots) : leurs retours à la ligne et espaces insécables restent ceux de sa maquette.
// Styles : maquette/10-seo.css (.seoh, .facts, .seofig), responsive/seo-guides.css.
import { path, type PageKey } from '~/data/pages'
import type { Crumb } from '~/composables/usePageSeo'
import type { ImageName } from '~/components/SiteImg.vue'

defineProps<{
  crumb: Crumb[]
  eyebrow: string
  image: ImageName
  alt: string
  /** page du projet montré par la photo (lien de la légende) */
  figPage: PageKey
}>()
</script>

<template>
  <section class="acc seo-hero">
    <div class="blob slow" aria-hidden="true" />
    <div class="wrap seoh">
      <div class="col">
        <PageCrumb :items="crumb" />
        <p class="eyeb">{{ eyebrow }}</p>
        <h1 class="ttl"><slot name="title" /></h1>
        <p class="lead"><slot name="lead" /></p>
        <div class="actions"><NuxtLink class="cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink> <NuxtLink class="lnk" :to="path('contact')">Demandez un devis gratuit</NuxtLink></div>
        <ul class="facts"><li>Léa Nolent, architecte inscrite à l’Ordre</li><li>7&nbsp;ans d’expérience</li><li>Prestations dès 150&nbsp;€</li></ul>
      </div>
      <figure class="seofig">
        <SiteImg :name="image" :alt="alt" :priority="true" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 540px" />
        <figcaption><NuxtLink :to="path(figPage)"><slot name="caption" /></NuxtLink></figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.seo-hero{position:relative;overflow:hidden;padding:48px 32px 104px}
.blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.col{display:flex;flex-direction:column;gap:26px}
.ttl{margin:0;font-size:68px;line-height:1}
.actions{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px}
.cta{padding:17px 28px;border-radius:999px;font-weight:600}
/* les attributs width/height de l'image (anti-décalage) ne doivent pas écraser l'aspect-ratio de la maquette */
.seofig :deep(img){height:auto}
@media (max-width:1100px){
  .ttl{font-size:56px}
}
@media (max-width:760px){
  .seo-hero{padding:32px 20px 56px}
  .col{gap:18px}
  .ttl{font-size:44px;line-height:1.02}
  .actions{flex-direction:column;align-items:stretch;gap:4px}
  .cta{padding:0 22px}
  .lnk{align-self:center;display:inline-flex;align-items:center;min-height:44px}
}
</style>
