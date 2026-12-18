<script setup lang="ts">
// « Un aperçu de leur bonheur » de l'accueil : trois témoignages, la carte du milieu en sombre.
// Mobile : carrousel à glisser (maquette C-Pervenche-Mobile).
// Styles globaux : maquette/00-base.css (.tgrid, .tcard), maquette/04-home.css, responsive/home.css.
</script>

<template>
  <section id="temoignages" class="temoignages">
    <div class="te-in">
      <div class="te-head">
        <h2 class="ttl te-h2">Un aperçu <br class="br-m">de <span class="u">leur bonheur</span></h2>
        <p class="hint only-m">Glissez <AppIcon name="chevron-right" :size="16" :stroke-width="2" /></p>
      </div>
      <!-- FICTIF : section hors ligne tant que `temoignages` est dans PAGES_HORS_LIGNE (app/data/pages.ts, HANDOFF-SEO.md §1.1) -->
      <div class="tgrid" role="region" aria-label="Témoignages, 3 avis à faire défiler">
        <figure class="tcard">
          <span class="qm" aria-hidden="true">“</span>
          <blockquote class="te-q">Je pensais devoir tout confier à une entreprise. Léa m’a dessiné une mezzanine sur mesure et m’a montré comment poser moi-même les rangements. Mon studio paraît deux fois plus grand, et j’en suis <span class="u">fier</span>.</blockquote>
          <span class="tag">dossier de conception · chantier</span>
          <figcaption class="who"><SiteImg name="studio-mezzanine-verriere" alt="" sizes="56px" /><span class="te-who"><strong class="te-name">Pablo</strong><span class="te-place">Marseille 5e · studio</span></span></figcaption>
        </figure>
        <figure class="tcard dark te-dark">
          <span class="qm" aria-hidden="true">“</span>
          <blockquote class="te-q te-q-dark">La visite avant achat nous a évité une mauvaise surprise sur la toiture. Ensuite, le workshop nous a donné un plan clair&nbsp;: on savait exactement quoi faire nous-mêmes, et quand appeler un <span class="u">artisan</span>.</blockquote>
          <span class="tag">visite avant achat · workshop</span>
          <figcaption class="who"><SiteImg name="visite-avant-achat-salon-cheminee" alt="" sizes="56px" /><span class="te-who"><strong class="te-name">Isabelle et Claude</strong><span class="te-place">Aix-en-Provence · maison individuelle</span></span></figcaption>
        </figure>
        <figure class="tcard">
          <span class="qm" aria-hidden="true">“</span>
          <blockquote class="te-q">On avait mille idées et aucun ordre. En une journée, Léa a tout remis à plat&nbsp;: budget, planning, matériaux. Nous avons refait la cuisine nous-mêmes, <span class="u">sereinement</span>.</blockquote>
          <span class="tag">workshop rénovation</span>
          <figcaption class="who"><SiteImg name="studio-33-cuisine-tomettes" alt="" sizes="56px" /><span class="te-who"><strong class="te-name">Marik et Gérard</strong><span class="te-place">Marseille 8e · appartement T3</span></span></figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.temoignages{position:relative;background:#F4EEE6;padding:120px 32px}
.te-in{max-width:1240px;margin:0 auto;display:flex;flex-direction:column;gap:56px}
.te-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px 40px}
.te-h2{margin:0;font-weight:500;font-size:clamp(40px,4.8vw,68px);line-height:1;letter-spacing:-0.035em;font-stretch:88%}
.tcard{margin:0}
.te-dark{padding:44px 38px 36px}
.te-dark .qm{color:#86A6EA}
.te-q{margin:0;font-size:20px;line-height:1.45;letter-spacing:-0.01em}
.te-q-dark{font-size:23px;line-height:1.4;letter-spacing:-0.015em}
.te-who{display:flex;flex-direction:column;line-height:1.3}
.te-name{font-size:17px}
.te-place{font-size:14px;opacity:.75}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .temoignages{padding:150px 64px}
  .te-in{max-width:1440px}
  .te-h2{font-size:clamp(40px,4.8vw,84px)}
  .te-dark{padding:56px 50px 46px}
  .te-q{font-size:23px}
  .te-q-dark{font-size:27px}
}

/* ---- mobile (maquette 390 px) : carrousel */
@media (max-width:760px){
  .temoignages{padding:64px 0 56px}
  .te-in{gap:0}
  .te-head{flex-wrap:nowrap;align-items:flex-end;gap:16px;margin-bottom:18px;padding:0 20px}
  .te-h2{font-size:40px}
  .hint{flex:none;margin:0;padding-bottom:6px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;opacity:.7}
  .hint svg{animation:nudge 1.8s ease-in-out infinite}
  .te-dark{padding:26px 22px 22px}
  .te-q,.te-q-dark{flex:1;font-size:17px;line-height:1.5;letter-spacing:normal}
  .te-who{font-size:13px}
  .te-name{font-size:16px}
  .te-place{font-size:inherit;opacity:.72}
}
@keyframes nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}
@media (prefers-reduced-motion:reduce){
  .hint svg{animation:none}
}
</style>
