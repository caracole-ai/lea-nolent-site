<script setup lang="ts">
// Barre d'action collée en bas, sur mobile seulement (maquette C-Pervenche-Mobile) :
// le rdv découverte et l'appel restent sous le pouce. Elle apparaît après le premier écran
// (animation liée au défilement, navigateurs récents) et reste visible partout ailleurs.
// Le rdv découverte mène toujours à la page Contact, accueil compris.
import { SITE } from '~/data/site'
import { path } from '~/data/pages'
</script>

<template>
  <div class="bb">
    <div class="bbin">
      <NuxtLink class="btn rdv" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink>
      <a class="icbtn call" :href="SITE.phone.href" :aria-label="SITE.phone.label"><AppIcon name="phone" :size="20" /></a>
    </div>
  </div>
</template>

<style scoped>
.bb{display:none}
@media (max-width:760px){
  .bb{display:block;position:sticky;bottom:0;z-index:25;margin-top:-88px;padding:10px 12px calc(12px + env(safe-area-inset-bottom));pointer-events:none}
  .bbin{pointer-events:auto;display:flex;align-items:center;gap:6px;padding:6px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-radius:999px;box-shadow:0 16px 40px rgba(33,21,15,.24),0 1px 0 rgba(74,54,46,.06)}
  .bbin .btn{flex:1;min-height:52px;font-size:15.5px;padding:0 10px 0 20px;justify-content:space-between}
  .bbin .icbtn{width:52px;height:52px;border:0;background:#EFE6DC}
  @supports (animation-timeline: scroll()){
    .bbin{animation:bbIn linear both;animation-timeline:scroll(root block);animation-range:0 520px}
  }
}
@keyframes bbIn{0%,60%{opacity:0;transform:translateY(28px);visibility:hidden}100%{opacity:1;transform:none;visibility:visible}}
@media (prefers-reduced-motion:reduce){
  .bbin{animation:none !important}
}
</style>
