<script setup lang="ts">
// Page Prestations (maquette Page-Prestations) : hero, les trois moments clés (colonnes de l'accueil),
// le détail en cartes vers les 5 fiches, les trois étapes pour démarrer.
// Styles mobiles des classes de la maquette : responsive/prestations.css.
import { ORDRE_FICHES, type Etape } from '~/data/fiches'
import { path } from '~/data/pages'
import type { Crumb } from '~/composables/usePageSeo'

const crumb: Crumb[] = [
  { label: 'Accueil', page: 'home' },
  { label: 'Les prestations', page: 'prestations' },
]
usePageSeo('prestations', { breadcrumb: crumb })

const ETAPES: Etape[] = [
  { titre: ['Le rendez-vous ', 'découverte'], texte: 'On parle de votre logement, de vos envies, de votre budget et du temps dont vous disposez.' },
  { titre: ['Un ', 'devis', ' gratuit'], texte: 'Je vous propose les prestations utiles, avec un prix clair. Vous choisissez ce que vous gardez.' },
  { titre: ['On avance ', 'ensemble'], texte: 'De l’analyse aux finitions, un livrable concret à chaque étape, à votre rythme.' },
]
</script>

<template>
  <main id="contenu" class="p-prestations">
    <section class="hero">
      <div class="fil filigrane hero-fil" aria-hidden="true" />
      <div class="blob slow hero-blob" aria-hidden="true" />
      <div class="wrap hero-grid">
        <div class="hero-tx">
          <PageCrumb :items="crumb" />
          <p class="eyeb">À la carte, dès 150&nbsp;€</p>
          <h1 class="ttl hero-title">Prestations <span class="u">et tarifs</span></h1>
          <p class="lead">Prenez l’aide dont vous avez besoin, au moment où vous en avez besoin. Chaque prestation se réserve seule ou se combine. Devis gratuit.</p>
          <div class="hero-ctas"><NuxtLink class="cta hero-cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink><NuxtLink class="lnk" :to="path('contact')">Demandez un devis gratuit</NuxtLink></div>
        </div>
      </div>
    </section>

    <section id="prestations" class="pb">
      <div class="pb-glow" aria-hidden="true" />
      <div class="pb-in">
        <div class="hdb">
          <div>
            <p class="pb-kick">De l’achat au chantier</p>
            <h2 class="ttl pb-title">Trois <span class="u u--pervenche">moments clés</span></h2>
          </div>
          <p class="pb-intro">Du premier doute à la dernière finition, je vous accompagne quand c’est utile.</p>
        </div>
        <PrestationsColonnes />
      </div>
    </section>

    <section class="dt">
      <div class="wrap">
        <FicheEntete eyebrow="À la carte">Le détail, <span class="u">prestation par prestation</span><template #aside><p class="dt-intro">Pour qui, comment ça se passe, ce que vous obtenez&nbsp;: tout est dans chaque fiche.</p></template></FicheEntete>
        <div class="grid3">
          <FicheCarte v-for="k in ORDRE_FICHES" :key="k" :page="k" />
          <div class="pcard dt-oriente"><span class="pn">Vous ne savez pas <br><em>par où commencer</em>&nbsp;?</span>
            <span class="pd dt-oriente-d">Au rendez-vous découverte, on regarde votre situation ensemble et je vous oriente vers la bonne prestation.</span>
            <NuxtLink class="cta light dt-oriente-cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="et">
      <div class="wrap et-in">
        <FicheEntete eyebrow="Comment ça marche">Trois étapes <span class="u">pour démarrer</span></FicheEntete>
        <FicheEtapes :etapes="ETAPES" />
      </div>
    </section>

    <PreFooter />
  </main>
</template>

<style scoped>
/* hero */
.hero{position:relative;overflow:hidden;padding:48px 32px 104px}
.hero-fil{background-image:url(/images/bg/croquis-coupe-alcove.webp);width:720px;height:720px;right:-160px;top:-200px}
.hero-blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.hero-grid{display:grid;grid-template-columns:1fr;gap:72px;align-items:center}
.hero-tx{display:flex;flex-direction:column;gap:26px}
.hero-title{margin:0;font-size:76px;line-height:.98}
.hero-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px}
.hero-cta{padding:17px 28px;border-radius:999px;font-weight:600}

/* trois moments clés */
.pb{position:relative;overflow:hidden;background:#3A2A22;color:#F4EEE6;padding:110px 32px}
.pb-glow{position:absolute;z-index:-1;width:700px;height:700px;left:50%;margin-left:-350px;top:-420px;border-radius:50%;background:radial-gradient(circle,rgba(134,166,234,.22),rgba(134,166,234,0) 65%)}
.pb-in{position:relative;z-index:2;max-width:1160px;margin:0 auto}
.pb-kick{margin:0 0 18px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.pb-title{margin:0;font-size:84px;line-height:.94}
.pb-intro{margin:0 0 8px;font-size:19px;line-height:1.5;opacity:.85}

/* le détail */
.dt{position:relative;padding:110px 32px}
.dt-intro{margin:0;max-width:400px;font-size:17px;opacity:.85}
/* la carte d'orientation garde son fond sombre au survol (style en ligne dans la maquette) */
.dt-oriente,.dt-oriente:hover{background:#4A362E;color:#F4EEE6;justify-content:space-between}
.dt-oriente .pn{color:#F4EEE6}
.dt-oriente-d{opacity:.85}
.dt-oriente-cta{align-self:flex-start;padding:14px 22px;border-radius:999px;font-weight:600}
/* sous 1280 px la carte rétrécit : le texte du bouton suit, pour tenir sur une ligne (taille de la maquette au-delà) */
.dt-oriente-cta{white-space:nowrap;font-size:clamp(14px,1.33vw,1em)}

/* trois étapes */
.et{position:relative;background:#F4EEE6;padding:110px 32px}
.et-in{max-width:1160px}

@media (max-width:1100px){
  /* le détail : deux cartes par rangée */
  .dt .grid3{grid-template-columns:repeat(2,minmax(0,1fr))}
  .dt-oriente-cta{font-size:clamp(14px,2vw,1em)}
}

@media (max-width:760px){
  .hero{padding:24px 20px 56px}
  .hero-fil{width:420px;height:420px;right:-170px;top:-110px}
  .hero-blob{width:320px;height:280px;left:-140px;bottom:-150px}
  .hero-tx{gap:20px}
  .hero-title{font-size:44px;line-height:1}
  .hero-ctas{flex-direction:column;align-items:stretch;gap:4px}
  .hero-cta{padding:0 22px}
  /* lien secondaire : soulignement collé au texte, cible tactile agrandie à 44 px et plus */
  .hero-ctas .lnk{align-self:center;position:relative;margin:10px 0}
  .hero-ctas .lnk::after{content:"";position:absolute;inset:-12px -10px}

  .pb{padding:64px 20px 40px}
  .pb-kick{margin:0 0 12px;font-size:11.5px;letter-spacing:.2em}
  .pb-title{font-size:54px;line-height:.92}
  .pb-intro{margin:0;font-size:15.5px}

  .dt{padding:64px 20px 56px}
  .dt .grid3{grid-template-columns:minmax(0,1fr)}
  .dt-intro{font-size:15.5px}
  .dt-oriente-cta{align-self:stretch;padding:0 22px;font-size:16px}

  .et{padding:64px 20px 56px}
}
</style>
