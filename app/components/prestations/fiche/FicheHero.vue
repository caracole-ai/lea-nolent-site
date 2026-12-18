<script setup lang="ts">
// Hero d'une fiche prestation : fil d'Ariane, étape, titre, accroche et appels à l'action ;
// à droite l'image en arche et la pastille du tarif.
import { ligneCarte, type Fiche } from '~/data/fiches'
import type { Crumb } from '~/composables/usePageSeo'
import { path } from '~/data/pages'

const props = defineProps<{ fiche: Fiche, crumb: Crumb[] }>()
const carte = computed(() => ligneCarte(props.fiche.page))
</script>

<template>
  <section class="hero">
    <div class="blob slow hero-blob" aria-hidden="true" />
    <div class="wrap hero-grid">
      <div class="hero-tx">
        <PageCrumb :items="crumb" />
        <p class="hero-stage"><span class="stage">{{ carte.groupe.titre }}</span></p>
        <h1 class="ttl hero-title">{{ fiche.nom[0] }}<span class="u">{{ fiche.nom[1] }}</span></h1>
        <p class="lead">{{ fiche.lead }}</p>
        <div class="hero-ctas"><NuxtLink class="cta hero-cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink><NuxtLink class="lnk" :to="path('contact')">Demandez un devis gratuit</NuxtLink></div>
      </div>
      <div class="hero-fig">
        <div class="archimg hero-img"><SiteImg :name="fiche.image.name" :alt="fiche.image.alt" sizes="(max-width: 760px) 100vw, 470px" :priority="true" :img-class="fiche.image.surBlanc ? 'sur-blanc' : undefined" /></div>
        <div class="hero-badge">
          <span class="hero-badge-k">Tarif</span>
          <FichePrix class="price" :prix="carte.ligne.prix" />
          <span class="hero-badge-note">devis gratuit</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{position:relative;overflow:hidden;padding:48px 32px 104px}
.hero-blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:72px;align-items:center}
.hero-tx{display:flex;flex-direction:column;gap:26px}
.hero-stage{margin:0}
.hero-stage .stage{color:#4A362E;letter-spacing:.14em}
.hero-title{margin:0;font-size:76px;line-height:.98}
.hero-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px}
.hero-cta{padding:17px 28px;border-radius:999px;font-weight:600}
.hero-fig{position:relative;justify-self:center;width:100%;max-width:470px}
.hero-img{aspect-ratio:4 / 5}
.hero-img :deep(img.sur-blanc){background:#FFFFFF}
.hero-badge{position:absolute;left:-48px;bottom:56px;display:flex;flex-direction:column;gap:4px;padding:20px 26px;border-radius:24px;background:#FBF7F2;box-shadow:0 24px 50px rgba(74,54,46,.16)}
.hero-badge-k{font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;opacity:.6}
.hero-badge-note{font-size:13px;opacity:.7}

@media (max-width:1100px){
  .hero-grid{gap:48px}
  .hero-title{font-size:60px}
}

@media (max-width:760px){
  .hero{padding:24px 20px 56px}
  .hero-blob{width:320px;height:280px;left:-140px;bottom:-150px}
  .hero-grid{grid-template-columns:minmax(0,1fr);gap:44px}
  .hero-tx{gap:20px}
  .hero-title{font-size:44px;line-height:1}
  .hero-ctas{flex-direction:column;align-items:stretch;gap:4px}
  .hero-cta{padding:0 22px}
  /* lien secondaire : soulignement collé au texte, cible tactile agrandie à 44 px et plus */
  .hero-ctas .lnk{align-self:center;position:relative;margin:10px 0}
  .hero-ctas .lnk::after{content:"";position:absolute;inset:-12px -10px}
  .hero-fig{max-width:340px}
  .hero-badge{left:-8px;bottom:28px;padding:14px 20px;border-radius:20px}
}
</style>
