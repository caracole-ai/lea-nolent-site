<script setup lang="ts">
// Page d'erreur, 404 comprise (générée en 404.html) : des liens utiles plutôt qu'une impasse
// (HANDOFF-SEO.md §4). Pas de maquette : composée avec les classes et la palette du site.
import type { NuxtError } from '#app'
import { path } from '~/data/pages'

const props = defineProps<{ error: NuxtError }>()
const introuvable = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: introuvable.value ? 'Page introuvable | Léa Nolent' : 'Erreur | Léa Nolent',
  robots: 'noindex',
})
</script>

<template>
  <NuxtLayout>
    <main id="contenu">
      <section class="err">
        <div class="filigrane err-fil" aria-hidden="true" />
        <div class="err-in">
          <p class="err-kick"><span aria-hidden="true" />{{ introuvable ? 'Erreur 404' : `Erreur ${error.statusCode}` }}<span aria-hidden="true" /></p>
          <h1 class="ttl err-title">
            <template v-if="introuvable">Cette page <span class="u">n’existe pas</span>.</template>
            <template v-else>Un souci <span class="u">de notre côté</span>.</template>
          </h1>
          <p class="err-lead">
            {{ introuvable ? 'Elle a peut-être changé d’adresse. Voici de quoi reprendre le fil :' : 'Réessayez dans un instant, ou reprenez le fil ici :' }}
          </p>
          <div class="err-ctas">
            <NuxtLink class="cta err-cta" :to="path('prestations')">Les prestations <span class="ar" aria-hidden="true">→</span></NuxtLink>
            <NuxtLink class="lnk err-lnk" :to="path('realisations')">Les réalisations</NuxtLink>
            <NuxtLink class="lnk err-lnk" :to="path('contact')">Contact</NuxtLink>
          </div>
          <NuxtLink class="err-home" :to="path('home')">Retour à l’accueil</NuxtLink>
        </div>
      </section>
    </main>
  </NuxtLayout>
</template>

<style scoped>
.err{position:relative;overflow:hidden;margin-top:calc(-1 * var(--header-h));min-height:760px;box-sizing:border-box;padding:calc(var(--header-h) + 96px) 32px 120px;display:flex;align-items:center}
.err-fil{position:absolute;inset:0;z-index:0;opacity:.22;pointer-events:none;background-image:url(/images/bg/sejour-colore-banquette.webp);filter:grayscale(1) sepia(.55) contrast(.6) brightness(1.06)}
.err-in{position:relative;z-index:2;max-width:860px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:24px;text-align:center}
.err-kick{margin:0;display:flex;align-items:center;gap:14px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:600}
.err-kick span{width:36px;height:1px;background:#4A362E}
.err-title{margin:0;font-size:72px;line-height:1}
.err-lead{margin:0;max-width:520px;font-size:18px}
.err-ctas{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px 28px}
.err-cta{display:inline-flex;align-items:center;gap:12px;padding:17px 28px;border-radius:999px;font-weight:600}
.err-lnk{font-weight:600;border-bottom:1.5px solid currentColor;padding-bottom:2px}
.err-home{font-size:14px;opacity:.7;border-bottom:1px solid currentColor}
@media (max-width:760px){
  .err{min-height:600px;padding:calc(var(--header-h) + 56px) 20px 72px}
  .err-title{font-size:40px;line-height:1.05}
  .err-lead{font-size:16px}
  .err-ctas{flex-direction:column;align-items:stretch;width:100%;gap:4px}
  .err-cta{justify-content:center;min-height:54px;box-sizing:border-box}
  .err-lnk{align-self:center;display:inline-flex;align-items:center;min-height:44px}
}
</style>
