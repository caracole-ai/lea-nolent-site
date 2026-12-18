<script setup lang="ts">
// Header collant « N1 » des maquettes.
// - desktop : capsule blanche, logo, navigation, appel, rdv (maquettes C-Pervenche et Page-*) ;
// - grand écran : mêmes éléments, un cran plus grands (C-Pervenche-XL) ;
// - tablette (≤ 1100 px) : la navigation laisse place au bouton menu ;
// - mobile (≤ 760 px) : capsule compacte, appel et menu à 44 px, panneau de navigation (C-Pervenche-Mobile).
import { SITE } from '~/data/site'
import { PAGES, path, type PageKey } from '~/data/pages'
import { MAIN_NAV, MAIN_NAV_HOME, type NavItem } from '~/data/navigation'

const route = useRoute()
const isHome = computed(() => route.path === PAGES.home.path)
const items = computed(() => (isHome.value ? MAIN_NAV_HOME : MAIN_NAV))

// page courante : la page elle-même ou sa rubrique (une fiche prestation relève des prestations)
const SECTIONS: Partial<Record<PageKey, string>> = {
  prestations: PAGES.prestations.path,
  realisations: PAGES.realisations.path,
}
function isCurrent(item: NavItem) {
  if (!item.page) return false
  const prefix = SECTIONS[item.page]
  return prefix ? route.path.startsWith(prefix) : route.path === PAGES[item.page].path
}

// accueil : la section qui passe sous le milieu haut de l'écran est marquée dans la navigation
// (« Qui suis-je » tant qu'on est en haut, comme sur la maquette). Les sections sans entrée dans
// la navigation (formules, artisans, Instagram) laissent allumée l'entrée précédente.
const activeSection = ref('apropos')
const SPY_IDS = MAIN_NAV_HOME.flatMap(i => (i.section ? [i.section] : []))
let spyFrame = 0
function spy() {
  spyFrame = 0
  if (!isHome.value) return
  const line = window.innerHeight * 0.4
  let current = SPY_IDS[0]!
  for (const id of SPY_IDS) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= line) current = id
  }
  activeSection.value = current
}
function onScroll() {
  if (!spyFrame) spyFrame = requestAnimationFrame(spy)
}
const isAnchor = (item: NavItem) => item.to.startsWith('#')
function isOn(item: NavItem) {
  return isHome.value ? item.section === activeSection.value : isCurrent(item)
}
const activeLabel = computed(() => items.value.find(isOn)?.label ?? null)

// pastille de la navigation : un seul fond qui glisse d'un lien à l'autre, en s'étirant
// (le bord avant part le premier, l'arrière le rattrape avec un rebond), et le point pervenche
// fait un petit saut à l'arrivée. Sans JavaScript, le lien actif garde son style de maquette (.on).
const navEl = ref<HTMLElement>()
const pillReady = ref(false)
const pill = reactive({ x: 0, w: 0, show: false, dir: 'r' as 'l' | 'r', hop: 0 })
function placePill() {
  const el = navEl.value?.querySelector<HTMLElement>('.n1link.on')
  if (!el || !el.offsetWidth) {
    pill.show = false
    return
  }
  const x = el.offsetLeft
  if (pill.show && x !== pill.x) {
    pill.dir = x > pill.x ? 'r' : 'l'
    pill.hop++
  }
  pill.x = x
  pill.w = el.offsetWidth
  pill.show = true
}
let navResize: ResizeObserver | undefined
watch(activeLabel, () => nextTick(placePill))

// menu (tablette et mobile)
const open = ref(false)
const burger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()
function close(returnFocus = false) {
  open.value = false
  if (returnFocus) burger.value?.focus()
}
async function toggle() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    menu.value?.querySelector<HTMLElement>('a')?.focus()
  }
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close(true)
}

watch(() => route.fullPath, () => close())
watch(isHome, () => nextTick(spy))
onMounted(async () => {
  spy()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  await document.fonts?.ready
  placePill()
  if (navEl.value) {
    navResize = new ResizeObserver(() => placePill())
    navResize.observe(navEl.value)
  }
  // les transitions ne démarrent qu'une fois la pastille posée : pas de glissement au chargement
  requestAnimationFrame(() => { pillReady.value = true })
})
onBeforeUnmount(() => {
  if (spyFrame) cancelAnimationFrame(spyFrame)
  navResize?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})

</script>

<template>
  <header class="hd">
    <div class="bar">
      <a v-if="isHome" class="logo" href="#accueil" aria-label="Léa Nolent Architecture, accueil" @click="close()">
        <span class="l1">Léa Nolent</span><span class="l2">Architecture</span>
      </a>
      <NuxtLink v-else class="logo" :to="path('home')" aria-label="Léa Nolent Architecture, accueil">
        <span class="l1">Léa Nolent</span><span class="l2">Architecture</span>
      </NuxtLink>

      <nav ref="navEl" class="n1nav" :class="{ ready: pillReady }" aria-label="Navigation principale">
        <span
          class="n1pill"
          :class="[pill.dir, { show: pill.show }]"
          :style="{ '--x': `${pill.x}px`, '--w': `${pill.w}px` }"
          aria-hidden="true"
        >
          <i :key="`g${pill.hop}`" class="n1glow" :class="{ go: pill.hop > 0 }" />
          <i :key="`d${pill.hop}`" class="n1dot" :class="{ go: pill.hop > 0 }" />
        </span>
        <template v-for="item in items" :key="item.label">
          <a v-if="isAnchor(item)" class="n1link" :class="{ on: isOn(item) }" :href="item.to">{{ item.label }}</a>
          <NuxtLink
            v-else
            class="n1link"
            :class="{ on: isOn(item) }"
            :to="item.to"
            :aria-current="isCurrent(item) ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>
        </template>
      </nav>

      <div class="acts">
        <a class="n1tel" :href="SITE.phone.href" :aria-label="SITE.phone.label"><AppIcon name="phone" :size="18" /></a>
        <!-- le rdv découverte mène toujours à la page Contact, accueil compris -->
        <NuxtLink class="n1cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink>
        <button
          ref="burger"
          type="button"
          class="burger"
          aria-controls="menu-mobile"
          :aria-expanded="open ? 'true' : 'false'"
          :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="toggle"
        >
          <AppIcon :name="open ? 'close' : 'menu'" :size="22" :stroke-width="1.8" />
        </button>
      </div>
    </div>

    <template v-if="open">
      <button type="button" class="scrim" aria-label="Fermer le menu" tabindex="-1" @click="close(true)" />
      <nav id="menu-mobile" ref="menu" class="menu" aria-label="Navigation principale">
        <template v-for="(item, i) in items" :key="item.label">
          <a v-if="isAnchor(item)" class="mlink" :href="item.to" @click="close()">
            <span class="no">{{ String(i + 1).padStart(2, '0') }}</span>{{ item.label }}<span class="ar" aria-hidden="true">→</span>
          </a>
          <NuxtLink v-else class="mlink" :to="item.to" :aria-current="isCurrent(item) ? 'page' : undefined" @click="close()">
            <span class="no">{{ String(i + 1).padStart(2, '0') }}</span>{{ item.label }}<span class="ar" aria-hidden="true">→</span>
          </NuxtLink>
        </template>
        <NuxtLink class="btn rdv" :to="path('contact')" @click="close()">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink>
        <div class="mquick">
          <a class="mq" :href="SITE.phone.href"><AppIcon name="phone" :size="20" />Appeler</a>
          <a class="mq" :href="SITE.email.href"><AppIcon name="mail" :size="20" />E-mail</a>
          <a class="mq" :href="SITE.instagram.url"><AppIcon name="instagram" :size="20" />Instagram</a>
        </div>
        <p class="mzone">{{ SITE.zones.join(' · ') }}</p>
      </nav>
    </template>
  </header>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.hd{position:sticky;top:0;z-index:20;height:var(--header-h);box-sizing:border-box;padding:16px 32px 0;pointer-events:none}
.bar{position:relative;z-index:2;max-width:1320px;height:72px;box-sizing:border-box;margin:0 auto;padding:0 12px 0 10px;display:flex;align-items:center;justify-content:space-between;gap:24px;background:#FFFFFF;border-radius:999px;box-shadow:0 18px 40px rgba(74,54,46,.12),0 1px 0 rgba(74,54,46,.06);pointer-events:auto}
.logo{display:flex;flex-direction:column;align-items:center;line-height:1.05;border:1.5px solid #4A362E;border-radius:999px;padding:6px 20px;flex:none;font-family:'Fraunces',Georgia,serif}
.logo .l1{font-weight:600;font-size:16px}
.logo .l2{font-weight:500;font-size:14px}
.n1nav{position:relative;display:flex;gap:2px}
.n1link{z-index:1}

/* ---- pastille animée de la navigation */
.n1pill{position:absolute;z-index:0;top:0;bottom:0;left:var(--x);right:calc(100% - var(--x) - var(--w));border-radius:999px;background:#EADFD2;opacity:0;pointer-events:none}
.n1pill.show{opacity:1}
/* le bord avant file, le bord arrière suit avec du ressort : la pastille s'étire puis se resserre */
.n1nav.ready .n1pill.r{transition:right .34s cubic-bezier(.3,1.35,.5,1),left .62s cubic-bezier(.45,1.45,.45,1) .05s,opacity .3s}
.n1nav.ready .n1pill.l{transition:left .34s cubic-bezier(.3,1.35,.5,1),right .62s cubic-bezier(.45,1.45,.45,1) .05s,opacity .3s}
.n1dot{position:absolute;left:50%;bottom:3px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#86A6EA}
.n1dot.go{animation:n1hop .8s cubic-bezier(.3,1.4,.5,1) .12s both}
.n1glow{position:absolute;inset:0;border-radius:inherit}
.n1glow.go{animation:n1glow .9s ease-out .3s both}
@keyframes n1hop{
  0%{transform:translateY(0) scale(1)}
  35%{transform:translateY(-10px) scale(1.7)}
  62%{transform:translateY(1px) scale(1.4,.7)}
  80%{transform:translateY(-2px) scale(.9,1.15)}
  100%{transform:none}
}
@keyframes n1glow{
  0%{box-shadow:0 0 0 0 rgba(134,166,234,.55)}
  100%{box-shadow:0 0 0 9px rgba(134,166,234,0)}
}
/* la pastille remplace le fond et le point du lien actif de la maquette */
.n1nav.ready .n1link.on,.n1nav.ready .n1link.on:hover{background:transparent}
.n1nav.ready .n1link.on::after{display:none}
.acts{display:flex;align-items:center;gap:10px}
.n1cta{padding:9px 10px 9px 22px;border-radius:999px;font-weight:600;font-size:15px}
.burger{display:none;width:44px;height:44px;flex:none;border-radius:50%;border:1.5px solid #4A362E;background:#4A362E;color:#F4EEE6;align-items:center;justify-content:center;padding:0;cursor:pointer;transition:transform .15s}
.burger:active{transform:scale(.92)}

/* ---- panneau de navigation (maquette mobile) */
.scrim{position:fixed;inset:0;z-index:1;pointer-events:auto;background:rgba(33,21,15,.42);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:fade .3s ease both;border:0;padding:0;cursor:pointer}
.menu{position:absolute;z-index:2;right:32px;top:calc(var(--header-h) + 8px);width:min(420px,calc(100% - 24px));pointer-events:auto;max-height:min(calc(100svh - 96px),700px);overflow:auto;overscroll-behavior:contain;background:#FBF7F2;border-radius:28px;box-shadow:0 30px 80px rgba(33,21,15,.32);padding:6px 20px 20px;box-sizing:border-box;animation:menuIn .42s cubic-bezier(.2,.7,.2,1) both}
@keyframes menuIn{from{opacity:0;transform:translateY(-12px) scale(.98)}to{opacity:1;transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}
.mlink{display:flex;align-items:center;gap:14px;min-height:58px;border-bottom:1px solid rgba(74,54,46,.12);font-family:'Fraunces',Georgia,serif;font-size:27px;letter-spacing:-0.02em;font-variation-settings:"SOFT" 60,"opsz" 144}
.mlink .no{width:22px;font-family:'Instrument Sans',sans-serif;font-size:12px;font-weight:700;letter-spacing:.08em;color:#86A6EA}
.mlink .ar{margin-left:auto;font-family:'Instrument Sans',sans-serif;font-size:18px;opacity:.45}
.mlink:active,.mlink[aria-current="page"]{background:#F1E8DD}
.menu .btn{margin-top:18px}
.mquick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}
.mq{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:72px;border-radius:18px;background:#EFE6DC;font-size:13px;font-weight:600}
.mq:active{background:#E4D6C8}
.mzone{margin:14px 0 0;text-align:center;font-size:13px;opacity:.65}

/* ---- tablette : la navigation laisse place au menu */
@media (max-width:1100px){
  .n1nav{display:none}
  .burger{display:inline-flex}
}

/* ---- mobile (maquette 390 px) */
@media (max-width:760px){
  .hd{padding:10px 12px 0;z-index:30}
  .bar{height:60px;gap:8px;padding:0 8px;box-shadow:0 14px 34px rgba(74,54,46,.14),0 1px 0 rgba(74,54,46,.06)}
  .logo{padding:5px 16px}
  .logo .l1{font-size:15px}
  .logo .l2{font-size:13px}
  .acts{gap:8px}
  .n1cta{display:none}
  .menu{left:12px;right:12px;width:auto;top:78px}
}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .hd{padding:16px 64px 0}
  .bar{max-width:1440px;height:80px}
  .logo{padding:7px 24px}
  .logo .l1{font-size:18px}
  .logo .l2{font-size:15px}
  .n1cta{padding:11px 12px 11px 26px;font-size:16px}
}

@media (prefers-reduced-motion:reduce){
  .menu,.scrim,.n1dot.go,.n1glow.go{animation:none}
  .n1nav.ready .n1pill.r,.n1nav.ready .n1pill.l{transition:opacity .3s}
}
</style>
