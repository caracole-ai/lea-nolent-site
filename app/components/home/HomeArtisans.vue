<script setup lang="ts">
// Bandeau « Vous êtes artisan ? » de l'accueil : une ligne, un lien vers la page Contact.
// Mobile : centré, le bouton en pleine largeur.
// Styles globaux : maquette/09-formules.css (#artisans .acta), responsive/home.css.
import { path } from '~/data/pages'
</script>

<template>
  <section id="artisans" class="artisans">
    <div class="art-in">
      <div class="art-txt">
        <span class="art-ic" aria-hidden="true"><AppIcon name="hammer" :size="24" :stroke-width="1.6" /></span>
        <h2 class="ttl art-h2">Vous êtes <span class="u u--brun">artisan</span> et souhaitez me contacter&nbsp;?</h2>
      </div>
      <NuxtLink class="cta acta art-cta rdv-m" :to="path('contact')">Contact artisans <span class="ar" aria-hidden="true">→</span></NuxtLink>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.artisans{position:relative;padding:32px 32px;background:#DDB7B1}
.art-in{max-width:1320px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 48px}
.art-txt{display:flex;align-items:center;gap:20px}
.art-ic{flex:none;width:50px;height:50px;border-radius:50%;border:1.5px solid #4A362E;display:flex;align-items:center;justify-content:center}
.art-h2{margin:0;font-weight:500;font-size:30px;line-height:1.1}
.art-cta{padding:14px 24px;border-radius:999px;font-weight:600;font-size:16px}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .artisans{padding:40px 64px}
  .art-in{max-width:1440px;gap:20px 56px}
  .art-txt{gap:24px}
  .art-ic{width:60px;height:60px}
  .art-ic svg{width:28px;height:28px}
  .art-h2{font-size:38px}
  .art-cta{padding:16px 28px;font-size:17px}
}

/* ---- mobile (maquette 390 px) : centré, bouton pleine largeur */
@media (max-width:760px){
  .artisans{padding:30px 20px 32px}
  .art-in{flex-direction:column;flex-wrap:nowrap;align-items:center;gap:14px;text-align:center}
  .art-txt{flex-direction:column;gap:14px}
  .art-ic{width:46px;height:46px}
  .art-ic svg{width:22px;height:22px}
  .art-h2{font-size:25px;line-height:1.12}
  .art-cta{align-self:stretch}
}
</style>
