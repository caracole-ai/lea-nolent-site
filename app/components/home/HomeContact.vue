<script setup lang="ts">
// « Un projet ? Parlons-en. » de l'accueil : l'arche (une fenêtre sur un projet terminé) et les coordonnées.
// Les deux appels mènent à la page Contact ; la ligne « secteur » n'est pas un lien.
// Mobile : chaque ligne est une action directe, avec un intitulé (maquette C-Pervenche-Mobile).
// Styles globaux : maquette/00-base.css (#contact .kbArche, .spinArche, .cline), responsive/home.css.
import { SITE } from '~/data/site'
import { path } from '~/data/pages'
</script>

<template>
  <section id="contact" class="contact">
    <div class="ct-in">
      <!-- L'arche : une fenêtre sur un projet terminé -->
      <div class="ct-arche">
        <div class="ct-fr">
          <SiteImg name="studio-mezzanine-verriere" alt="Studio rénové avec mezzanine et verrière verte" sizes="(max-width: 760px) 74vw, (min-width: 1680px) 600px, 480px" img-class="kbArche" />
        </div>
        <svg class="spinArche ct-badge" viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="rond-contact" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
          <circle cx="100" cy="100" r="96" fill="#4A362E" />
          <text font-family="Instrument Sans, sans-serif" font-size="14" font-weight="600" fill="#F4EEE6" letter-spacing="1"><textPath href="#rond-contact" textLength="458" lengthAdjust="spacing">rendez-vous découverte ✦ devis gratuit ✦ </textPath></text>
          <path d="M100 74c2 14 11 23 26 26-15 3-24 12-26 26-2-14-11-23-26-26 15-3 24-12 26-26z" fill="#86A6EA" />
        </svg>
      </div>

      <!-- Le texte -->
      <div class="ct-txt">
        <h2 class="ct-h2"><span class="ttl ct-h2a">Un projet&nbsp;?</span><span class="ttl u u--pervenche ct-h2b">Parlons-en.</span></h2>
        <p class="ct-p">Un premier rendez-vous découverte pour faire le point sur votre logement, vos envies et ce que vous pouvez faire vous-même.</p>
        <div class="ct-ctas">
          <NuxtLink class="cta ct-cta rdv-m" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink>
          <NuxtLink class="ct-lnk lnk-m" :to="path('contact')"><span>ou remplir le questionnaire projet</span></NuxtLink>
        </div>
        <div class="ct-lines">
          <a class="cline" :href="SITE.phone.href">
            <span class="cic"><AppIcon name="phone" :size="20" :stroke-width="1.6" /></span>
            <span class="cv"><small class="only-m">Appeler</small><span class="cv-main">{{ SITE.phone.display }}</span></span>
            <AppIcon class="chev only-m" name="chevron-right" :size="18" :stroke-width="2" />
          </a>
          <a class="cline" :href="SITE.email.href">
            <span class="cic"><AppIcon name="mail" :size="20" :stroke-width="1.6" /></span>
            <span class="cv"><small class="only-m">Écrire</small><span class="cv-main">{{ SITE.email.address }}</span></span>
            <AppIcon class="chev only-m" name="chevron-right" :size="18" :stroke-width="2" />
          </a>
          <div class="cline cline-fixe">
            <span class="cic"><AppIcon name="pin" :size="20" :stroke-width="1.6" /></span>
            <span class="cv cv-zones"><small class="only-m">Secteur</small><span class="cv-main">{{ SITE.zones[0] }} · {{ SITE.zones[1] }}</span><span class="cv-sub">et {{ SITE.zones[2] }}</span></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.contact{position:relative;background:#EADFD2;padding:120px 32px;overflow:hidden}
.ct-in{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(440px,100%),1fr));gap:72px;align-items:center}
.ct-arche{position:relative;z-index:6;max-width:480px;width:100%;justify-self:center}
.ct-fr{aspect-ratio:4 / 5;border-radius:32px;overflow:hidden;box-shadow:0 40px 80px rgba(74,54,46,.2)}
.ct-fr :deep(.kbArche){display:block;width:100%;height:100%;object-fit:cover}
.ct-badge{position:absolute;left:-54px;bottom:60px;width:160px;height:160px}
.ct-txt{display:flex;flex-direction:column;gap:26px;max-width:540px}
.ct-h2{margin:0;font-weight:500;letter-spacing:-0.04em;font-stretch:88%;line-height:.9}
.ct-h2a{display:block;font-size:clamp(36px,3.6vw,52px)}
.ct-h2b{display:block;white-space:nowrap;font-size:clamp(64px,7.2vw,108px)}
.ct-p{margin:0;font-size:19px;max-width:440px}
.ct-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px}
.ct-cta{padding:18px 28px;border-radius:999px;font-weight:600;font-size:17px}
.ct-lnk{font-weight:600;border-bottom:1.5px solid currentColor;padding-bottom:2px}
.ct-lines{display:flex;flex-direction:column;margin-top:10px;border-bottom:1px solid rgba(74,54,46,.2)}
.cic{color:#4A362E}
.cv-main{font-size:20px;font-weight:500}
.cv-zones{display:flex;flex-direction:column;line-height:1.3}
.cv-sub{font-size:14px;opacity:.7}
/* la ligne « secteur » n'est pas un lien : même style, sans l'effet de survol */
#contact .cline-fixe:hover{padding-left:4px}
#contact .cline-fixe:hover .cic{background:#F4EEE6}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .contact{padding:150px 64px}
  .ct-in{max-width:1440px;gap:112px}
  .ct-arche{max-width:600px}
  .ct-badge{left:-70px;bottom:80px;width:196px;height:196px}
  .ct-txt{gap:30px;max-width:660px}
  .ct-h2a{font-size:clamp(36px,3.6vw,66px)}
  .ct-h2b{font-size:clamp(64px,7.2vw,138px)}
  .ct-p{font-size:22px;max-width:540px}
  .cv-main{font-size:22px}
}

/* ---- mobile (maquette 390 px) */
@media (max-width:760px){
  .contact{padding:64px 20px 56px}
  .ct-in{display:block}
  .ct-arche{width:74%;max-width:300px;margin:0 auto}
  .ct-fr{border-radius:24px;box-shadow:0 30px 60px rgba(74,54,46,.2)}
  .ct-badge{left:-38px;bottom:34px;width:112px;height:112px}
  .ct-txt{display:block;max-width:none}
  .ct-h2{margin:34px 0 0;font-weight:400;letter-spacing:-0.03em;font-stretch:100%;line-height:.92}
  .ct-h2a{font-size:34px}
  .ct-h2b{white-space:normal;font-size:64px}
  .ct-p{max-width:none;margin-top:16px;font-size:16.5px}
  .ct-ctas{flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:2px;margin:22px 0 18px}
  .ct-lnk{align-self:center}
  .ct-lines{margin-top:0;border-bottom-color:rgba(74,54,46,.18)}
  .cv{display:flex;flex-direction:column;line-height:1.3}
  .cv small{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.6}
  .cv-main{font-size:18px}
  .cv-sub{font-size:13px}
  .cic svg{width:19px;height:19px;stroke-width:1.7}
}
</style>
