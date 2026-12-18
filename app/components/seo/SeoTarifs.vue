<script setup lang="ts">
// « Prestations et tarifs » des pages locales : la carte des prix de l'accueil, sur fond sombre.
// Identique sur les 4 maquettes Page-SEO-Architecte-*. Styles : maquette/12-carte.css, maquette/11-guides.css (.seo .pb).
import { path } from '~/data/pages'
</script>

<template>
  <section id="prestations" class="pb seo-tarifs">
    <div class="glow" aria-hidden="true" />
    <div class="inner">
      <div class="hdb">
        <div>
          <p class="kick">À la carte</p>
          <h2 class="ttl">Prestations <span class="u u--pervenche">et tarifs</span></h2>
        </div>
        <p class="intro">Chaque prestation se réserve seule ou se combine. Le devis est gratuit.</p>
      </div>
      <div class="pbcard">
        <CarteMenu class="menu-top" />
        <div class="foot">
          <div class="ctas"><NuxtLink class="cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink> <NuxtLink class="lnk" :to="path('contact')">Demandez un devis gratuit</NuxtLink></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.seo-tarifs{position:relative;overflow:hidden;background-color:#3A2A22;color:#F4EEE6;padding:110px 32px}
.glow{position:absolute;z-index:-1;width:700px;height:700px;left:50%;margin-left:-350px;top:-420px;border-radius:50%;background:radial-gradient(circle,rgba(134,166,234,.22),rgba(134,166,234,0) 65%)}
.inner{position:relative;z-index:2;max-width:1160px;margin:0 auto}
.seo-tarifs .hdb{border-bottom:0}
.kick{margin:0 0 18px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.intro{margin:0 0 8px;font-size:19px;line-height:1.5;opacity:.85}
.pbcard{border-radius:30px}
.pbcard .menu-top{margin-top:0}
.cta{padding:16px 28px;border-radius:999px;font-weight:600}
@media (max-width:760px){
  .seo-tarifs{padding:64px 20px 56px}
  .kick{margin-bottom:12px;font-size:11.5px;letter-spacing:.2em}
  .intro{margin:0;font-size:16px}
  .cta{padding:0 22px}
}
</style>
