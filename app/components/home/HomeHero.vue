<script setup lang="ts">
// Hero « H3 » de l'accueil : accroche, deux appels, éléments de confiance, photo en filigrane (fond CSS).
// Le hero passe sous le header collant (marge négative de la hauteur du header).
// Mobile : accroche, paragraphe et éléments de confiance raccourcis (maquette C-Pervenche-Mobile).
// Styles globaux : maquette/04-home.css (.h3r, .h3trust, #accueil .cta/.lnk), responsive/home.css.
</script>

<template>
  <section id="accueil" class="hero">
    <!-- image en filigrane en fond du hero -->
    <div class="filigrane hero-fili" aria-hidden="true" />
    <!-- voile doux derrière le texte : garde 7:1 de contraste sur l’image -->
    <div class="hero-voile" aria-hidden="true" />
    <div class="hero-in">
      <p class="h3r hero-kick"><span class="hero-rule" aria-hidden="true" /><span class="only-d">Architecte à Aix et Marseille · auto-rénovation accompagnée</span><span class="only-m">Architecte · Aix et Marseille</span><span class="hero-rule" aria-hidden="true" /></p>
      <h1 class="ttl h3r h3d1 hero-h1">Votre rénovation<br>avec <span class="u--fonce">une architecte</span> à vos côtés.</h1>
      <p class="h3r h3d2 hero-p"><span class="only-d">Et si vous pouviez rénover votre logement vous-même, <br>sans être livré à vous-même&nbsp;? <br>Je vous aide à concevoir, préparer et réaliser, à votre rythme.</span><span class="only-m">Concevoir, préparer, réaliser&nbsp;: je vous aide à rénover vous-même, à votre rythme.</span></p>
      <div class="h3r h3d3 hero-ctas">
        <a class="cta hero-cta rdv-m" href="#contact">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></a>
        <a class="lnk hero-lnk lnk-m" href="#projets"><span>Voir les réalisations</span></a>
      </div>
      <div class="h3r h3d4 hero-trust">
        <span class="h3trust"><AppIcon name="shield" :size="20" /><span class="only-d">Architecte inscrite à l’Ordre</span><span class="only-m">Inscrite à l’Ordre</span></span>
        <span class="hero-sep" aria-hidden="true" />
        <span class="h3trust"><AppIcon name="pin" :size="20" /><span class="only-d">Aix · Marseille · Les Pennes-Mirabeau</span><span class="only-m">Aix · Marseille</span></span>
        <span class="hero-sep" aria-hidden="true" />
        <span class="h3trust"><AppIcon name="calendar" :size="20" /><span class="only-d">1<sup class="hero-sup">er</sup> rdv découverte · devis gratuit</span><span class="only-m">Devis gratuit</span></span>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
/* le hero occupe tout l'écran (100vh, sous le header collant) ; le texte est centré verticalement :
   marges haute et basse égales à la hauteur du header, donc centré sur la fenêtre */
.hero{position:relative;overflow:hidden;margin-top:calc(-1 * var(--header-h));height:100vh;height:100svh;min-height:600px;box-sizing:border-box;padding:var(--header-h) 32px;display:flex;align-items:center;justify-content:center}
.hero-fili{position:absolute;inset:0;z-index:0;opacity:.3;pointer-events:none;background-image:url(/images/bg/sejour-colore-banquette.webp);filter:grayscale(1) sepia(.55) contrast(.6) brightness(1.06)}
.hero-voile{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse 705px 386px at 50% 50%,rgba(234,223,210,.7) 0%,rgba(234,223,210,.6) 60%,rgba(234,223,210,0) 100%)}
.hero-in{position:relative;z-index:2;width:100%;max-width:1140px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:26px;text-align:center}
.hero-kick{margin:0;display:flex;align-items:center;gap:14px;font-size:14px;letter-spacing:.2em;text-transform:uppercase;font-weight:600}
.hero-rule{width:36px;height:1px;background:#4A362E}
.hero-h1{margin:0;font-size:84px;line-height:1}
.hero-p{margin:0;max-width:660px;font-size:21px}
.hero-ctas{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px 28px}
.hero-cta{padding:19px 32px;border-radius:999px;font-weight:600;font-size:18px}
.hero-lnk{font-size:18px}
.h3trust{font-size:16px}
.hero-trust{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 18px}
.hero-sep{width:4px;height:4px;border-radius:50%;background:#86A6EA}
.hero-sup{font-size:.7em;line-height:0}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .hero{padding:var(--header-h) 64px}
  .hero-voile{background:radial-gradient(ellipse 893px 465px at 50% 50%,rgba(234,223,210,.7) 0%,rgba(234,223,210,.6) 60%,rgba(234,223,210,0) 100%)}
  .hero-in{max-width:1440px;gap:30px}
  .hero-h1{font-size:112px}
  .hero-p{max-width:780px;font-size:24px}
  .hero-cta{padding:22px 38px;font-size:20px}
  .hero-lnk{font-size:20px}
  .h3trust{font-size:16px}
}

/* ---- mobile (maquette 390 px) */
@media (max-width:760px){
  .hero{height:auto;min-height:100vh;min-height:100svh;flex-direction:column;padding:calc(16px + var(--header-h)) 20px 40px}
  .hero-voile{background:radial-gradient(ellipse 252px 320px at 50% 50%,rgba(234,223,210,.7) 0%,rgba(234,223,210,.6) 60%,rgba(234,223,210,0) 100%)}
  .hero-in{width:100%;gap:14px}
  .hero-kick{font-size:12px}
  .hero-rule,.hero-sep{display:none}
  .hero-h1{font-size:35px;line-height:1.05}
  .hero-p{max-width:330px;font-size:17px;line-height:1.5;opacity:.85}
  .hero-ctas{flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:4px;width:100%;margin-top:4px}
  .hero-lnk{align-self:center;font-size:16px}
  .hero-trust{gap:6px}
  .h3trust{gap:6px;padding:5px 10px;border-radius:999px;background:rgba(251,247,242,.75);border:1px solid rgba(74,54,46,.1);font-size:13.5px;font-weight:600}
  .h3trust svg{width:14px;height:14px;flex:none}
}
</style>
