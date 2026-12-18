<script setup lang="ts">
// Footer « F1 » des maquettes : signature, plan du site, contact, réseaux, pages locales, grand logo.
// Sur écran haut, il est dévoilé au scroll (règle #pied de la maquette, dans 00-base.css).
import { SITE } from '~/data/site'
import { PAGES, path } from '~/data/pages'
import { FOOTER_ARCHITECTE, FOOTER_EXPLORE, FOOTER_EXPLORE_HOME } from '~/data/navigation'

const route = useRoute()
const isHome = computed(() => route.path === PAGES.home.path)
const explore = computed(() => (isHome.value ? FOOTER_EXPLORE_HOME : FOOTER_EXPLORE))
const isAnchor = (to: string) => to.startsWith('#')
</script>

<template>
  <footer id="pied" class="pied">
    <div class="wrap">
      <div class="cols">
        <p class="ttl tag2">Votre rénovation, <br class="br-d">avec une architecte <span class="u u--pervenche">à vos côtés</span>.</p>
        <nav aria-label="Plan du site">
          <p class="colh">Explorer</p>
          <div class="links">
            <template v-for="item in explore" :key="item.label">
              <a v-if="isAnchor(item.to)" :href="item.to">{{ item.label }} <span class="ar" aria-hidden="true">→</span></a>
              <NuxtLink v-else :to="item.to">{{ item.label }} <span class="ar" aria-hidden="true">→</span></NuxtLink>
            </template>
          </div>
        </nav>
        <div>
          <p class="colh">Contact</p>
          <div class="links">
            <a :href="SITE.phone.href">{{ SITE.phone.display }}</a>
            <a class="mail" :href="SITE.email.href">{{ SITE.email.address }}</a>
            <span class="zones">{{ SITE.zones[0] }} · {{ SITE.zones[1] }}<br class="br-d"><span class="only-m"> · </span>{{ SITE.zones[2] }}</span>
          </div>
        </div>
        <div>
          <p class="colh">Suivre</p>
          <div class="links">
            <a :href="SITE.instagram.url">Instagram <span class="ar" aria-hidden="true">↗</span></a>
            <a v-if="SITE.googleBusinessUrl" :href="SITE.googleBusinessUrl">Google Business <span class="ar" aria-hidden="true">↗</span></a>
            <span v-else class="soon">Google Business <small>[à venir]</small></span>
          </div>
        </div>
        <nav class="archi" aria-label="Architecte près de chez vous">
          <p class="colh">Architecte</p>
          <NuxtLink v-for="item in FOOTER_ARCHITECTE" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink>
        </nav>
      </div>

      <a class="wm" href="#top" aria-label="Léa Nolent Architecture, retour en haut de page">
        <span class="wordmark">Léa Nolent</span>
        <span class="wm2">architecture</span>
      </a>

      <div class="legal">
        <span class="copy">© {{ SITE.copyrightYear }} {{ SITE.name }}<span class="only-d"> · </span><br class="br-m">architecte inscrite à l’Ordre<span class="only-m"> · <NuxtLink :to="path('mentions')">Mentions légales</NuxtLink></span></span>
        <div class="legal-r">
          <NuxtLink class="only-d" :to="path('mentions')">mentions légales</NuxtLink>
          <a class="top" href="#top" aria-label="Revenir en haut de page"><AppIcon name="arrow-up" :size="22" :stroke-width="1.6" /></a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.pied{position:relative;background:#4A362E;color:#F4EEE6;font-family:'Instrument Sans',system-ui,sans-serif;font-size:17px;line-height:1.6;padding:96px 32px 28px;overflow:hidden}
.wrap{max-width:1376px;margin:0 auto;display:flex;flex-direction:column;gap:72px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:40px}
.tag2{margin:0;max-width:460px;font-size:clamp(26px,2.4vw,34px);line-height:1.15;letter-spacing:-0.02em;font-stretch:90%}
.zones{font-size:15px;opacity:.7;margin-top:6px}
.soon small{font-size:13px;opacity:.6}
.archi{grid-column:1 / -1;display:flex;flex-wrap:wrap;align-items:baseline;gap:10px 36px;padding-top:28px;border-top:1px solid rgba(244,238,230,.2)}
.archi .colh{margin:0}
.wm{display:flex;flex-direction:column;color:#F4EEE6}
.wm2{align-self:flex-end;margin-top:10px;font-size:13px;letter-spacing:.5em;text-transform:uppercase;font-weight:600;color:#86A6EA}
.legal{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px 28px;padding-top:24px;border-top:1px solid rgba(244,238,230,.2);font-size:14px}
.copy{opacity:.75}
.legal-r{display:flex;align-items:center;gap:24px}

/* ---- mobile (maquette 390 px) : 2 colonnes, liens de 40 px, place pour la barre d'action */
@media (max-width:760px){
  .pied{padding:56px 20px 116px}
  .wrap{gap:0}
  .tag2{max-width:none;font-size:28px;line-height:1.15;letter-spacing:-0.03em;font-stretch:100%}
  .cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 20px}
  .cols > .tag2{grid-column:1 / -1;margin-bottom:6px}
  .links{gap:0 !important;font-size:16px !important}
  .links a,.links .soon{display:flex !important;align-items:center;min-height:40px}
  .links .ar{display:none}
  .mail{font-size:14px;word-break:break-all}
  .zones{display:block;margin-top:6px;font-size:13.5px}
  .archi{display:block;padding-top:0;border-top:0}
  .archi .colh{margin:0 0 10px}
  .archi a{display:flex;align-items:center;min-height:40px;font-size:16px}
  .wm{margin-top:44px}
  .wm2{margin-top:8px;font-size:11px}
  .legal{flex-wrap:nowrap;gap:16px;margin-top:30px;padding-top:20px;font-size:13px}
  .copy{line-height:1.5}
  .copy a{text-decoration:underline}
}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .pied{font-size:18px}
}
</style>
