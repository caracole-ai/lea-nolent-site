<script setup lang="ts">
// Témoignages — maquette Page-Temoignages. Les témoignages sont FICTIFS (voir app/data/temoignages.ts,
// HANDOFF-SEO.md §1.1) : aucun JSON-LD Review tant qu'ils ne sont pas réels.
// « Laisser un avis » : vers la fiche Google dès que SITE.googleBusinessUrl existe ; d'ici là vers la page
// Contact (« ou écrivez-moi directement »), la mention « [à venir] » de la maquette reste affichée.
import { path } from '~/data/pages'
import { SITE } from '~/data/site'
import { TEMOIGNAGE_UNE, TEMOIGNAGES } from '~/data/temoignages'
import type { Crumb } from '~/composables/usePageSeo'

const crumb: Crumb[] = [{ label: 'Accueil', page: 'home' }, { label: 'Témoignages', page: 'temoignages' }]
usePageSeo('temoignages', { breadcrumb: crumb })

const avisUrl = SITE.googleBusinessUrl
</script>

<template>
  <main id="contenu" class="p-temoignages">
    <section class="hero">
      <div class="fil filigrane hero-fil" aria-hidden="true" />
      <div class="blob slow hero-blob" aria-hidden="true" />
      <div class="wrap hero-grid">
        <div class="hero-text">
          <PageCrumb :items="crumb" />
          <p class="eyeb">Ils ont rénové eux-mêmes</p>
          <h1 class="ttl hero-title">Un aperçu de <span class="u">leur bonheur</span></h1>
          <p class="lead">Des particuliers qui ont pris en main leur rénovation, avec une architecte à leurs côtés. Ils racontent.</p>
          <div class="chips">
            <span class="pill2"><AppIcon name="star" :size="16" />Avis Google Business <span v-if="!avisUrl" class="pill-todo">[à venir]</span></span>
          </div>
        </div>
      </div>
    </section>

    <section class="une">
      <div class="wrap bigq">
        <div class="archimg une-photo">
          <SiteImg :name="TEMOIGNAGE_UNE.image" :alt="TEMOIGNAGE_UNE.alt" sizes="(max-width: 760px) 100vw, 460px" :priority="true" />
        </div>
        <figure class="une-fig">
          <span class="une-qm" aria-hidden="true">“</span>
          <blockquote>{{ TEMOIGNAGE_UNE.citation[0] }}<span class="u">{{ TEMOIGNAGE_UNE.citation[1] }}</span>{{ TEMOIGNAGE_UNE.citation[2] }}</blockquote>
          <figcaption class="une-cap">
            <span class="who-txt une-who"><strong>{{ TEMOIGNAGE_UNE.nom }}</strong><span>{{ TEMOIGNAGE_UNE.lieu }}</span></span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="mots">
      <div class="wrap mots-wrap">
        <div class="mots-head">
          <div class="mots-titles"><p class="eyeb">Leurs mots</p><h2 class="ttl h2">Ce qu’ils en <span class="u">retiennent</span></h2></div>
        </div>
        <div class="tgrid">
          <figure v-for="t in TEMOIGNAGES" :key="t.nom" class="tcard" :class="{ dark: t.sombre }">
            <span class="qm" aria-hidden="true">“</span>
            <blockquote>{{ t.citation[0] }}<span class="u">{{ t.citation[1] }}</span>{{ t.citation[2] }}</blockquote>
            <span class="tag">{{ t.prestations }}</span>
            <figcaption class="who">
              <SiteImg :name="t.image" alt="" sizes="56px" />
              <span class="who-txt"><strong>{{ t.nom }}</strong><span>{{ t.lieu }}</span></span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="avis">
      <div class="wrap avis-card">
        <div class="avis-text">
          <h2 class="ttl avis-title">Vous avez été <span class="u">accompagné</span>&nbsp;?</h2>
          <p class="avis-p">Votre retour aide d’autres particuliers à se lancer. Laissez un avis sur la fiche Google Business ou écrivez-moi directement.</p>
        </div>
        <div class="avis-act">
          <a v-if="avisUrl" class="cta avis-cta" :href="avisUrl">Laisser un avis <span class="ar" aria-hidden="true">→</span></a>
          <NuxtLink v-else class="cta avis-cta" :to="path('contact')">Laisser un avis <span class="ar" aria-hidden="true">→</span></NuxtLink>
          <span v-if="!avisUrl" class="avis-note">lien Google Business [à venir]</span>
        </div>
      </div>
    </section>

    <PreFooter />
  </main>
</template>

<style scoped>
/* styles en ligne de la maquette Page-Temoignages, mêmes valeurs */
.hero{position:relative;overflow:hidden;padding:48px 32px 104px}
.hero-fil{background-image:url(/images/bg/visite-avant-achat-salon-cheminee.webp);width:720px;height:720px;right:-160px;top:-200px}
.hero-blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.hero-grid{display:grid;grid-template-columns:1fr;gap:72px;align-items:center}
.hero-text{display:flex;flex-direction:column;gap:26px}
.hero-title{margin:0;font-size:76px;line-height:.98}
.pill-todo{opacity:.6;font-weight:500}

.une{position:relative;padding:8px 32px 110px}
.une-photo{aspect-ratio:4 / 5;max-width:460px;width:100%;justify-self:center}
.une-fig{margin:0;display:flex;flex-direction:column;gap:28px}
.une-qm{font-family:'Fraunces',Georgia,serif;font-size:120px;line-height:.5;height:50px;font-style:italic;color:#86A6EA}
.une-cap{display:flex;align-items:center;gap:16px;padding-top:24px;border-top:1px solid rgba(74,54,46,.18)}
.who-txt{display:flex;flex-direction:column;line-height:1.3}
.who-txt strong{font-size:17px}
.who-txt span{font-size:14px;opacity:.75}
.une-who{line-height:1.35}
.une-who strong{font-size:18px}
.une-who span{font-size:15px}

.mots{position:relative;background-color:#F4EEE6;padding:110px 32px}
.mots-wrap{max-width:1240px}
.mots-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 64px;margin-bottom:56px}
.mots-titles{display:flex;flex-direction:column;gap:16px;max-width:760px}
.tcard{margin:0}
/* <picture> est en display: contents : ses <source> deviendraient des éléments flex (2 écarts de trop) */
.who :deep(source){display:none}
.tcard blockquote{margin:0;font-size:20px;line-height:1.45;letter-spacing:-0.01em}
.tcard.dark{padding:44px 38px 36px}
.tcard.dark blockquote{font-size:23px}

.avis{position:relative;padding:100px 32px}
.avis-card{max-width:1100px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:48px;align-items:center;padding:48px 56px;border-radius:36px;background:#FBF7F2;box-shadow:0 20px 50px rgba(74,54,46,.07)}
.avis-text{display:flex;flex-direction:column;gap:10px}
.avis-title{margin:0;font-size:40px;line-height:1.05}
.avis-p{margin:0;font-size:17px;opacity:.85;max-width:560px}
.avis-act{display:flex;flex-direction:column;align-items:flex-start;gap:12px}
.avis-cta{padding:16px 26px;border-radius:999px;font-weight:600}
.avis-note{font-size:13px;opacity:.6}

/* ===== tablette ≤ 1100 px */
@media (max-width:1100px){
  .hero-title{font-size:64px}
}

/* ===== mobile ≤ 760 px */
@media (max-width:760px){
  .hero{padding:28px 20px 56px}
  .hero-fil{width:420px;height:420px;right:-180px;top:-140px}
  .hero-text{gap:20px}
  .hero-title{font-size:44px;line-height:1}

  .une{padding:0 20px 64px}
  .une-photo{max-width:320px}
  .une-fig{gap:22px}
  .une-qm{font-size:96px;height:40px}

  .mots{padding:64px 20px 56px}
  .mots-head{margin-bottom:32px}
  .tcard.dark{padding:28px 24px 24px}
  .tcard blockquote,.tcard.dark blockquote{font-size:19px}

  .avis{padding:64px 20px 56px}
  .avis-card{grid-template-columns:minmax(0,1fr);gap:24px;padding:32px 24px;border-radius:28px}
  .avis-title{font-size:34px}
  .avis-p{font-size:16px}
  .avis-act{align-items:stretch}
  .avis-cta{justify-content:center;padding:0 22px}
  .avis-note{text-align:center}
}
</style>
