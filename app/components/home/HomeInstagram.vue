<script setup lang="ts">
// « Suivez les projets sur Instagram » de l'accueil : le texte, et une fausse appli (profil, à la une, grille).
// Mobile : l'appli allégée (sans barre du haut ni onglets), le bouton du compte sous l'appli
// (maquette C-Pervenche-Mobile).
// Styles globaux : maquette/02-instagram.css, maquette/06-base-calques.css, responsive/home.css.
import type { ImageName } from '~/components/SiteImg.vue'
import { SITE } from '~/data/site'

const A_LA_UNE: { label: string, img: ImageName, blanc?: boolean }[] = [
  { label: 'Avant / après', img: 'visite-avant-achat-salon-cheminee' },
  { label: 'Chantiers', img: 'loft-milan-verriere' },
  { label: 'Croquis', img: 'croquis-coupe-alcove', blanc: true },
  { label: 'Couleurs', img: 'sejour-colore-banquette' },
  { label: 'Astuces', img: 'chambre-niches-lumineuses' },
]
const GRILLE: { label: string, img: ImageName, blanc?: boolean }[] = [
  { label: 'studio avec mezzanine', img: 'studio-mezzanine-verriere' },
  { label: 'cuisine sur tomettes', img: 'studio-33-cuisine-tomettes' },
  { label: 'croquis d’alcôve', img: 'croquis-coupe-alcove', blanc: true },
  { label: 'chambre aux tons sable', img: 'chambre-niches-lumineuses' },
  { label: 'séjour coloré avec banquette', img: 'sejour-colore-banquette' },
  { label: 'cheminée mise en valeur', img: 'visite-avant-achat-salon-cheminee' },
]
</script>

<template>
  <section id="instagram" class="insta">
    <div class="iglayout ig-in">
      <!-- Le texte -->
      <div class="ig-txt">
        <span class="ig-kick"><AppIcon name="instagram" :size="18" :stroke-width="1.8" />Instagram</span>
        <h2 class="ttl ig-h2">Suivez les projets <br class="br-d"><span class="u u--pervenche">sur Instagram</span>.</h2>
        <p class="ig-p">Chantiers en cours, avant / après, croquis et astuces pour rénover soi-même&nbsp;: le quotidien de l’atelier, en images.</p>
        <a class="igcta ig-cta" :href="SITE.instagram.url"><span class="ig-cta-l"><AppIcon name="instagram" :size="20" :stroke-width="1.8" />@{{ SITE.instagram.handle }}</span> <span class="ar" aria-hidden="true">↗</span></a>
      </div>

      <!-- L'appli -->
      <div class="igapp">
        <!-- barre du haut -->
        <div class="ig-bar only-d">
          <span class="ig-bar-name">{{ SITE.instagram.handle }} <AppIcon name="chevron-down" :size="14" :stroke-width="2.4" /></span>
          <span class="ig-bar-ics" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M12 8v8M8 12h8" /></svg>
            <AppIcon name="menu" :size="22" :stroke-width="1.8" />
          </span>
        </div>

        <!-- profil -->
        <div class="ig-prof">
          <div class="ig-top">
            <span class="ig-av" aria-hidden="true"><span class="ig-av-in">LN</span></span>
            <div class="ig-id">
              <span class="ig-name only-d">{{ SITE.name }}</span>
              <strong class="ig-name only-m">{{ SITE.instagram.handle }}</strong>
              <span class="ig-job">Architecte</span>
              <span class="ig-line">Auto-rénovation accompagnée · Aix &amp; Marseille</span>
              <span class="ig-line only-d">Rdv découverte &amp; devis gratuit ↓</span>
            </div>
          </div>
          <div class="ig-btns">
            <a class="igbtn main" :href="SITE.instagram.url">Suivre</a>
            <a class="igbtn sec" href="#contact">Écrire</a>
          </div>
          <!-- à la une -->
          <div class="ig-hls">
            <a v-for="h in A_LA_UNE" :key="h.label" class="ighl" :href="SITE.instagram.url"><span class="ighring"><SiteImg :name="h.img" alt="" sizes="64px" :img-class="h.blanc ? 'ig-blanc' : undefined" /></span>{{ h.label }}</a>
          </div>
        </div>

        <!-- onglets -->
        <div class="ig-tabs only-d" aria-hidden="true">
          <span class="igtab on"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /></svg></span>
          <span class="igtab"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M3 8h18M8 3l3 5M14 3l3 5" /><path d="M10 12v5l4.5-2.5z" fill="currentColor" stroke="none" /></svg></span>
          <span class="igtab"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3l-3 3-3-3H6a2 2 0 0 1-2-2z" /><circle cx="12" cy="9.5" r="2.5" /><path d="M7.5 16a4.5 4.5 0 0 1 9 0" /></svg></span>
        </div>

        <!-- la grille -->
        <div class="iggrid">
          <a v-for="c in GRILLE" :key="c.label" class="igcell" :href="SITE.instagram.url" :aria-label="`Voir sur Instagram : ${c.label}`"><SiteImg :name="c.img" alt="" sizes="(max-width: 760px) 33vw, 240px" :img-class="c.blanc ? 'ig-blanc' : undefined" /><span class="ov"><AppIcon name="instagram-outline" :size="28" /></span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* les icônes de l'appli suivent l'échelle du site (px convertis en rem au build) */
svg[width="22"]{width:22px;height:22px}
/* ---- desktop (maquette 1440 px) */
.insta{position:relative;background:#F4EEE6;color:#4A362E;font-family:'Instrument Sans',system-ui,sans-serif;font-size:17px;line-height:1.6;padding:120px 32px;overflow:hidden}
.ig-in{max-width:1240px;margin:0 auto}
.ig-txt{display:flex;flex-direction:column;align-items:flex-start;gap:24px}
.ig-kick{display:inline-flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.ig-h2{margin:0;font-weight:500;font-size:clamp(44px,4.6vw,68px);line-height:.98;letter-spacing:-0.04em;font-stretch:88%}
.ig-p{margin:0;max-width:420px;font-size:19px}
.ig-cta{margin-top:8px;padding:16px 26px 16px 22px;border-radius:999px;font-weight:600}
.ig-cta-l{display:inline-flex;align-items:center;gap:12px}
.ig-bar{display:flex;align-items:center;justify-content:space-between;padding:16px 22px;border-bottom:1px solid #EFE6DC}
.ig-bar-name{display:inline-flex;align-items:center;gap:6px;font-size:18px;font-weight:700;color:#2E211B}
.ig-bar-ics{display:inline-flex;gap:20px;color:#2E211B}
.ig-prof{display:flex;flex-direction:column;gap:16px;padding:22px 22px 18px}
.ig-top{display:flex;align-items:center;gap:22px}
.ig-av{flex:none;width:92px;height:92px;border-radius:50%;padding:3px;box-sizing:border-box;background:conic-gradient(from 200deg,#86A6EA,#DDB7B1,#86A6EA,#86A6EA)}
.ig-av-in{display:flex;width:100%;height:100%;border-radius:50%;border:3px solid #FFFDFB;box-sizing:border-box;background:#4A362E;color:#F4EEE6;align-items:center;justify-content:center;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:28px;letter-spacing:-0.02em}
.ig-id{display:flex;flex-direction:column;gap:2px;line-height:1.35}
.ig-name{font-size:16px;font-weight:700;color:#2E211B}
.ig-job{font-size:14px;color:#8C7A6E}
.ig-line{font-size:14px}
.ig-btns{display:flex;gap:8px}
.ig-hls{display:flex;gap:18px;padding-top:4px}
.ig-tabs{display:flex;border-top:1px solid #EFE6DC}
.igapp :deep(.ig-blanc){background:#FFFFFF}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .insta{font-size:18px;padding:150px 64px}
  .ig-in{max-width:1440px}
  .ig-h2{font-size:clamp(44px,4.6vw,84px)}
  .ig-p{max-width:500px;font-size:21px}
}

/* ---- mobile (maquette 390 px) : texte, appli, puis le bouton du compte */
@media (max-width:760px){
  .insta{font-size:16px;line-height:1.55;padding:64px 20px 56px}
  /* .iglayout passe en colonne dans responsive/home.css (la règle globale porte un id) */
  .ig-txt{display:contents}
  .ig-kick{gap:8px;font-size:12px}
  .ig-kick svg{width:17px;height:17px}
  .ig-h2{font-size:40px;line-height:1}
  .ig-p{max-width:none;font-size:16px}
  .igapp{order:1;margin-top:10px}
  .ig-cta{order:2}
  .ig-prof{gap:0;padding:0}
  .ig-top{gap:14px;padding:16px 16px 12px}
  .ig-av{width:70px;height:70px}
  .ig-av-in{font-size:22px;letter-spacing:normal}
  .ig-id{gap:0;font-size:13.5px}
  .ig-name{font-size:15px}
  .ig-job,.ig-line{font-size:inherit}
  .ig-btns{padding:0 16px 12px}
  .ig-hls{gap:14px;overflow-x:auto;padding:2px 16px 14px;scrollbar-width:none}
  .ig-hls::-webkit-scrollbar{display:none}
}
</style>
