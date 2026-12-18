<script setup lang="ts">
// « Les dernières réalisations » de l'accueil.
// Desktop : bandeau de quatre photos carrées, les repères (.pin) et la légende s'ouvrent au survol.
// 1920 px : le titre à gauche (collant), le bandeau à droite.
// Mobile : carrousel à glisser (compteur « 1/4 »), repères visibles d'emblée, un bouton œil par carte
// pour les masquer, la légende sous la photo (maquette C-Pervenche-Mobile).
// Toute la carte est un seul lien ; le bouton œil est posé à côté, sur la photo (pas de bouton dans un lien).
// Styles globaux : maquette/00-base.css (.band, .pin), responsive/home.css.
import type { ImageName } from '~/components/SiteImg.vue'
import { path } from '~/data/pages'

interface Pin {
  txt: string
  left: string
  top: string
  /** délai d'apparition au survol */
  d: string
  /** l : étiquette à gauche du point ; c : au-dessous (mobile seulement) */
  cls?: 'l' | 'c'
}

const PROJETS: {
  to: string
  img: ImageName
  alt: string
  pins: Pin[]
  kicker: string
  titre: [string, string, string]
  go: string
}[] = [
  {
    to: path('nuitPrat'),
    img: 'chambre-niches-lumineuses',
    alt: 'Chambre aux tons sable avec niches lumineuses',
    pins: [
      { txt: 'niches intégrées', left: '78.7%', top: '53.7%', d: '0.42s', cls: 'l' },
      { txt: 'grand placard sur mesure', left: '16.3%', top: '28.1%', d: '0.54s' },
    ],
    kicker: 'vue 3D · chambre',
    titre: ['Espace nuit & ', 'coin lecture', ''],
    go: 'Voir le projet',
  },
  {
    to: path('houseVt'),
    img: 'visite-avant-achat-salon-cheminee',
    alt: 'Salon avec cheminée mise en valeur',
    pins: [
      { txt: 'poutres apparentes', left: '50%', top: '8%', d: '0.3s', cls: 'c' },
      { txt: 'appliques murales', left: '41%', top: '31%', d: '0.42s' },
      { txt: 'cheminée mise en valeur', left: '68%', top: '60%', d: '0.54s', cls: 'l' },
    ],
    kicker: 'aix · cheminée et coin télé',
    titre: ['', 'Cheminée', ' à valoriser'],
    go: 'Voir le projet',
  },
  {
    to: path('realisations'),
    img: 'loft-milan-verriere',
    alt: 'Plan de travail sous verrière avec tabourets rouges',
    pins: [
      { txt: 'puits de lumière', left: '50%', top: '9%', d: '0.3s', cls: 'c' },
      { txt: 'maquette d’étude', left: '60%', top: '50%', d: '0.42s', cls: 'l' },
      { txt: 'tabourets rouges', left: '34%', top: '76%', d: '0.54s' },
    ],
    kicker: 'milan · loft étudiant',
    titre: ['Loft à ', 'Milan', ''],
    go: 'Voir les projets',
  },
  {
    to: path('studio33'),
    img: 'sejour-colore-banquette',
    alt: 'Séjour coloré avec banquette et verrière',
    pins: [
      { txt: 'mur de cadres', left: '40%', top: '18%', d: '0.3s' },
      { txt: 'verrière', left: '86%', top: '46%', d: '0.42s', cls: 'l' },
      { txt: 'banquette', left: '38%', top: '60%', d: '0.54s' },
    ],
    kicker: 'Marseille · studio',
    titre: ['Un petit espace à ', '(re)penser', ''],
    go: 'Voir le projet',
  },
]

// mobile : repères masqués carte par carte, carte affichée dans le carrousel
const pinsOff = ref<boolean[]>(PROJETS.map(() => false))
const toggle = (i: number) => { pinsOff.value[i] = !pinsOff.value[i] }

const current = ref(0)
const RAIL_GAP = 12
function onRail(e: Event) {
  const el = e.currentTarget as HTMLElement
  const first = el.firstElementChild
  if (!first) return
  const step = first.getBoundingClientRect().width + RAIL_GAP
  current.value = Math.max(0, Math.min(PROJETS.length - 1, Math.round(el.scrollLeft / step)))
}
</script>

<template>
  <section id="projets" class="projets">
    <div class="pj-in">
      <div class="pj-head">
        <h2 class="ttl pj-h2">Les dernières<span class="only-d pj-nbsp">&nbsp;</span><span class="only-m">{{ ' ' }}</span><br class="pj-br-xl"><span class="u">réalisations</span></h2>
        <span class="pj-rule" aria-hidden="true" />
        <p class="pj-survol">Survolez une image pour découvrir les détails de chaque projet.</p>
        <NuxtLink class="lnk pj-all-d only-d" :to="path('realisations')">Voir tous les projets <span aria-hidden="true">→</span></NuxtLink>
        <p class="hint only-m"><span class="cnt" aria-live="polite">{{ current + 1 }}<small>/{{ PROJETS.length }}</small></span><span class="hint-sep" aria-hidden="true">·</span>Glissez <AppIcon name="chevron-right" :size="16" :stroke-width="2" /></p>
      </div>
      <div class="band" role="region" :aria-label="`Réalisations, ${PROJETS.length} projets à faire défiler`" @scroll.passive="onRail">
        <div
          v-for="(p, i) in PROJETS"
          :key="p.to + p.img"
          class="pj"
          role="group"
          :aria-label="`Projet ${i + 1} sur ${PROJETS.length}`"
          :data-pins="pinsOff[i] ? 'off' : 'on'"
        >
          <NuxtLink :to="p.to" class="pj-a">
            <span class="ph">
              <SiteImg :name="p.img" :alt="p.alt" sizes="(max-width: 760px) 84vw, (min-width: 1680px) 640px, 50vw" />
              <span class="pins">
                <span v-for="pin in p.pins" :key="pin.txt" class="pin" :class="pin.cls" aria-hidden="true" :style="{ left: pin.left, top: pin.top, '--d': pin.d }"><span class="dot" /><span class="line" /><span class="txt">{{ pin.txt }}</span></span>
              </span>
            </span>
            <span class="cap">
              <span class="k">{{ p.kicker }}</span>
              <span class="t">{{ p.titre[0] }}<span class="u">{{ p.titre[1] }}</span>{{ p.titre[2] }}</span>
              <span class="pj-go only-m"><span>{{ p.go }}</span>&nbsp;→</span>
            </span>
          </NuxtLink>
          <button
            type="button"
            class="eye only-m"
            :aria-pressed="pinsOff[i] ? 'true' : 'false'"
            :aria-label="pinsOff[i] ? 'Afficher les détails du projet' : 'Masquer les détails du projet'"
            @click="toggle(i)"
          >
            <AppIcon :name="pinsOff[i] ? 'eye-off' : 'eye'" :size="18" :stroke-width="1.8" />
          </button>
        </div>
      </div>
      <div class="pj-all-m only-m">
        <NuxtLink class="btn" :to="path('realisations')">Voir tous les projets <span class="ar" aria-hidden="true">→</span></NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.projets{position:relative;padding:110px 32px}
.pj-in{max-width:1320px;margin:0 auto;display:flex;flex-direction:column;gap:40px}
.pj-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px}
.pj-h2{margin:0;font-weight:500;font-size:clamp(36px,4.4vw,60px);line-height:1;letter-spacing:-0.03em;font-stretch:88%}
.pj-br-xl,.pj-rule,.pj-survol{display:none}
.pj-all-d{margin-bottom:8px;font-weight:600;border-bottom:1.5px solid currentColor;padding-bottom:2px}
.cap{position:absolute;left:20px;right:20px;bottom:20px;display:flex;flex-direction:column;gap:2px;background:#F4EEE6;border-radius:18px;padding:14px 18px}
.k{font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:600}
.t{font-size:18px}
/* la photo et ses repères se posent directement dans la carte carrée */
.ph{display:contents}
.pins{position:absolute;inset:0}

/* ---- grand écran (maquette 1920 px) : titre collant à gauche, bandeau à droite */
@media (min-width:1680px){
  .projets{padding:140px 64px}
  .pj-in{max-width:1440px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.2fr);gap:72px;align-items:start}
  .pj-head{position:sticky;top:150px;flex-direction:column;flex-wrap:nowrap;justify-content:flex-start;align-items:stretch;gap:28px}
  .pj-h2{font-size:72px}
  .pj-nbsp{display:none}
  .pj-br-xl{display:inline}
  .pj-rule{display:block;width:44px;height:2px;background:#86A6EA}
  .pj-survol{display:block;margin:0;max-width:340px;opacity:.8}
  .pj-all-d{margin-bottom:10px;font-size:19px}
}

/* ---- mobile (maquette 390 px) : carrousel */
@media (max-width:760px){
  .projets{padding:64px 0 56px}
  .pj-in{gap:0}
  .pj-head{flex-wrap:nowrap;align-items:flex-end;gap:16px;margin-bottom:18px;padding:0 20px}
  .pj-h2{font-size:40px;line-height:1}
  .hint{flex:none;margin:0;padding-bottom:6px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;opacity:.7}
  .hint svg{animation:nudge 1.8s ease-in-out infinite}
  .hint-sep{opacity:.5}
  .cnt{font-variant-numeric:tabular-nums;opacity:1}
  .cnt small{font-size:inherit;font-weight:500;opacity:.6}
  .pj{position:relative;display:flex;flex-direction:column;container-type:inline-size}
  .ph{position:relative;display:block;aspect-ratio:4 / 5;border-radius:24px;overflow:hidden;background:#E6D7C6}
  .pins{z-index:2;pointer-events:none;transition:opacity .35s ease,visibility .35s}
  .pj[data-pins="off"] .pins{opacity:0;visibility:hidden}
  .cap{position:static;display:contents;background:none;padding:0;border-radius:0}
  .k{margin-top:6px;opacity:.75}
  .t{font-family:'Fraunces',Georgia,serif;font-size:22px;line-height:1.15;font-variation-settings:"SOFT" 60,"opsz" 144}
  .t .u{color:#86A6EA}
  .pj-go{align-self:flex-start;display:inline-flex;align-items:center;min-height:44px;font-weight:600}
  .pj-go > span{border-bottom:1.5px solid currentColor;padding-bottom:1px}
  /* le bouton œil, en bas à droite de la photo (photo au format 4/5 de la largeur de la carte) */
  .eye{position:absolute;right:10px;top:calc(125cqw - 50px);z-index:7;width:40px;height:40px;border-radius:50%;border:0;padding:0;background:rgba(244,238,230,.95);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#4A362E;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(33,21,15,.22);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s,background .25s,color .25s}
  .eye::before{content:"";position:absolute;inset:-4px;border-radius:50%}
  .eye:active{transform:scale(.9)}
  .pj[data-pins="off"] .eye{background:#4A362E;color:#F4EEE6}
  .pj-all-m{margin-top:14px;padding:0 20px}
  .pj-all-m .btn{justify-content:space-between;padding:0 14px 0 22px}
}
@keyframes nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}
@media (prefers-reduced-motion:reduce){
  .hint svg{animation:none}
}
</style>
