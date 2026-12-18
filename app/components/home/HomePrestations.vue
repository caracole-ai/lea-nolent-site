<script setup lang="ts">
// « Les prestations » de l'accueil (proposition 2 : colonnes & carte) : en-tête, les 3 colonnes,
// puis la carte des prix « Le détail, à la carte ».
// Mobile : colonnes empilées et carte (maquette C-Pervenche-Mobile), pied de carte raccourci.
// Styles globaux : maquette/05-prestations-colonnes.css, maquette/12-carte.css, responsive/base.css, responsive/home.css.
</script>

<template>
  <section id="prestations" class="pb presta">
    <div class="pr-in">
      <div class="hdb">
        <div>
          <p class="pr-kick">Trois façons de vous accompagner</p>
          <h2 class="ttl pr-h2">Les <span class="u u--pervenche">prestations</span></h2>
        </div>
        <p class="pr-lead">Choisissez l’accompagnement dont vous avez besoin, au moment où vous en avez besoin. Devis gratuit.</p>
      </div>
      <PrestationsColonnes />
      <div class="pbcard pr-card">
        <div class="pr-card-head">
          <p class="pr-card-kick">La carte</p>
          <h3 class="ttl pr-card-h3">Le détail, <span class="u u--pervenche">à la carte</span></h3>
          <div class="orn" aria-hidden="true"><i /><b /><i /></div>
        </div>
        <CarteMenu />
        <div class="foot">
          <p class="pr-foot-p"><span class="only-d">Chaque prestation peut se réserver seule ou se combiner.</span><span class="only-m">Seules ou combinées · devis gratuit</span></p>
          <div class="ctas">
            <a class="cta pr-cta rdv-m" href="#contact">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></a>
            <a class="lnk only-d" href="#contact">Demandez un devis gratuit</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.presta{position:relative;overflow:hidden;background:#3A2A22;color:#F4EEE6;font-family:'Instrument Sans',system-ui,sans-serif;font-size:17px;line-height:1.6;padding:120px 32px}
.pr-in{position:relative;z-index:2;max-width:1160px;margin:0 auto;display:flex;flex-direction:column;gap:0}
.pr-kick{margin:0 0 18px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.pr-h2{margin:0;font-size:104px;line-height:.92}
.pr-lead{margin:0 0 8px;font-size:19px;line-height:1.5;opacity:.85}
.pr-card{margin-top:72px;border-radius:30px}
.pr-card-head{text-align:center}
.pr-card-kick{margin:0 0 12px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.pr-card-h3{margin:0;font-size:50px;line-height:1}
.pr-foot-p{margin:0;font-size:15px;font-style:italic;opacity:.75}
.pr-cta{padding:16px 28px;border-radius:999px;font-weight:600}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .presta{font-size:18px;padding:150px 64px}
  .pr-in{max-width:1440px}
  .pr-h2{font-size:128px}
  .pr-lead{margin:0 0 10px;font-size:22px}
  .pr-card{margin-top:88px;border-radius:36px}
  .pr-card-h3{font-size:60px}
  .pr-foot-p{font-size:17px}
  .pr-cta{padding:18px 30px}
}

/* ---- mobile (maquette 390 px) */
@media (max-width:760px){
  .presta{font-size:16px;line-height:1.55;padding:64px 20px 40px}
  .pr-kick{margin:0 0 12px;font-size:11.5px;letter-spacing:.2em}
  .pr-h2{font-size:54px}
  .pr-lead{margin:0;font-size:15.5px}
  .pr-card{margin-top:32px}
  .pr-card-kick{margin:0 0 10px;font-size:10.5px;letter-spacing:.2em}
  .pr-card-h3{font-size:32px}
  .pr-foot-p{opacity:.72}
}
</style>
