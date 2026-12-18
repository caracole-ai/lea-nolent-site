<script setup lang="ts">
// « Qui suis-je ? » de l'accueil : photo plein cadre sous un voile cacao, texte posé dessus.
// Mobile : la photo d'abord, le texte en dessous (pas de texte sur le visage), maquette C-Pervenche-Mobile.
// La fin du titre change selon la maquette : 1440 px « vous-même, ou avec l’aide d’un artisan spécialisé. »,
// 1920 px et mobile « vous-même. ».
// Styles globaux : maquette/00-base.css (.kb, .q3grid, .bio, .pill), responsive/home.css.
</script>

<template>
  <section id="apropos" class="apropos">
    <!-- photo plein cadre qui respire lentement, sous un voile cacao -->
    <SiteImg name="lea-nolent-rendez-vous-client" alt="Léa en rendez-vous avec des clients, devant une bibliothèque" sizes="100vw" img-class="kb apropos-photo" />
    <span class="apropos-voile" aria-hidden="true" />

    <div class="q3grid apropos-grid">
      <div class="apropos-titre">
        <h2 class="apropos-kick"><span class="apropos-rule" aria-hidden="true" />Qui suis-je&nbsp;?</h2>
        <p class="ttl apropos-lead">Je suis Léa, architecte depuis 7 ans.<br>Je vous aide à rénover <span class="u u--pervenche apropos-u">vous-même<span class="apropos-suite">, ou avec l’aide<br>d’un artisan spécialisé.</span></span><span class="apropos-point">.</span></p>
      </div>

      <div class="bio bio-libre">
        <span class="apropos-bar" aria-hidden="true" />
        <p class="apropos-bio1"><strong>Architecte inscrite à l’Ordre</strong>, <br class="br-d">j’accompagne les particuliers qui souhaitent prendre en main leur rénovation.</p>
        <p class="apropos-bio2">Concevoir un projet cohérent, comprendre le chantier, choisir les bons matériaux, réaliser les travaux à votre portée&nbsp;: je vous donne les clés.</p>
        <span class="apropos-pills"><span class="pill">méthode</span><span class="pill">confiance</span><span class="pill">fierté</span></span>
      </div>
      <div class="q3quote apropos-quote">
        <span class="apropos-bar" aria-hidden="true" />
        <p class="ttl apropos-devise">Votre rénovation, <br>votre rythme, <br>votre projet.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.apropos{position:relative;min-height:900px;background:#2E211B;color:#F4EEE6;overflow:hidden}
.apropos :deep(.apropos-photo){position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 88%}
.apropos-voile{position:absolute;inset:0;background:rgba(40,27,21,.55)}
.apropos-grid{position:relative;z-index:2;max-width:1320px;min-height:900px;margin:0 auto;padding:110px 32px;box-sizing:border-box}
.apropos-titre{display:flex;flex-direction:column;gap:22px;max-width:700px}
.apropos-kick{margin:0;display:flex;align-items:center;gap:14px;font-size:13px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.apropos-rule{width:44px;height:1px;background:#86A6EA}
.apropos-lead{margin:0;font-weight:500;font-size:70px;line-height:.94;letter-spacing:-0.04em;font-stretch:88%}
.apropos-u{white-space:nowrap}
.apropos-point{display:none}
.apropos-bar{width:44px;height:2px;background:#86A6EA}
.apropos-bio1{margin:0;font-size:19px;line-height:1.5}
.apropos-bio2{margin:0;font-size:16px;opacity:.85}
.apropos-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
.apropos-quote{grid-column:2;grid-row:2;justify-self:end;align-self:end;display:flex;flex-direction:column;align-items:flex-end;gap:16px;max-width:380px;text-align:right;text-shadow:0 1px 14px rgba(20,12,8,.45)}
.apropos-devise{margin:0;font-size:clamp(26px,2.4vw,34px);line-height:1.2;font-style:italic;letter-spacing:-0.02em}

/* ---- grand écran (maquette 1920 px) : le titre s'arrête à « vous-même. » */
@media (min-width:1680px){
  .apropos{min-height:1080px}
  .apropos-grid{max-width:1568px;min-height:1080px;padding:140px 64px}
  .apropos-titre{gap:26px;max-width:920px}
  .apropos-lead{font-size:92px}
  .apropos-suite{display:none}
  .apropos-point{display:inline}
  .apropos-bio1{font-size:22px}
  .apropos-bio2{font-size:18px}
  .apropos-quote{gap:18px;max-width:460px}
  .apropos-devise{font-size:clamp(26px,2.4vw,44px)}
}

/* ---- mobile (maquette 390 px) : la photo, puis le texte */
@media (max-width:760px){
  .apropos{min-height:0;padding-bottom:56px}
  .apropos :deep(.apropos-photo){position:relative;inset:auto;display:block;height:auto;aspect-ratio:5 / 4;object-position:50% 80%;animation:none}
  .apropos-voile{bottom:auto;aspect-ratio:5 / 4;background:linear-gradient(180deg,rgba(46,33,27,0) 60%,#2E211B 100%)}
  .apropos-grid{display:block;min-height:0;padding:0}
  /* la règle ≤ 900 px de la maquette cale chaque bloc à gauche (!important), ce qui les rétrécit aussi en bloc */
  .apropos-grid > *{justify-self:stretch !important}
  .apropos-titre{gap:14px;max-width:none;padding:6px 20px 0}
  .apropos-kick{gap:12px;font-size:12px;letter-spacing:.2em}
  .apropos-rule{width:28px;height:1.5px;background:currentColor}
  .apropos-lead{font-size:40px;line-height:.98;font-weight:400;letter-spacing:-0.03em;font-stretch:100%}
  .apropos-suite{display:none}
  .apropos-point{display:inline}
  .bio{max-width:none;gap:14px;margin-top:26px;padding:0 20px;text-shadow:none}
  .apropos-bar{width:40px}
  .apropos-bio1{font-size:18px}
  .apropos-bio2{font-size:15.5px}
  .apropos-pills{margin-top:2px}
  .pill{border-color:rgba(244,238,230,.45)}
  .apropos-quote{display:block;max-width:none;margin-top:36px;padding:0 20px;text-align:left;text-shadow:none}
  .apropos-quote .apropos-bar{display:none}
  .apropos-devise{padding-top:22px;border-top:1px solid rgba(244,238,230,.18);font-size:26px}
}
</style>
