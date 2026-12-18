<script setup lang="ts">
// Qui suis-je — maquette Page-APropos. Texte de Léa repris presque mot pour mot (relecture : HANDOFF-SEO.md §1.6).
// Responsive : bloc @media du <style scoped> ; classes globales (.grid3, .grid4, .card…) dans responsive/pages.css.
import { path } from '~/data/pages'
import type { Crumb } from '~/composables/usePageSeo'
import type { IconName } from '~/components/AppIcon.vue'

const crumb: Crumb[] = [{ label: 'Accueil', page: 'home' }, { label: 'Qui suis-je', page: 'quiSuisJe' }]
usePageSeo('quiSuisJe', { breadcrumb: crumb })

const PROMESSES = [
  { titre: 'Méthode', texte: 'Cinq étapes, un livrable concret à chacune. Vous savez toujours où vous en êtes.' },
  { titre: 'Confiance', texte: 'Un regard d’architecte au bon moment, pour décider sereinement et éviter les mauvaises surprises.' },
  { titre: 'Fierté', texte: 'Celle d’avoir rénové votre logement vous-même, et de savoir pourquoi chaque choix a été fait.' },
] as const

const APPORTS: { icon: IconName, titre: [string, string], texte: string }[] = [
  { icon: 'shield', titre: ['Un regard ', 'd’architecte'], texte: 'Inscrite à l’Ordre, je vois ce qui compte\u00A0: structure, réglementation, cohérence du projet.' },
  { icon: 'euro', titre: ['Des ', 'économies'], texte: 'Vous faites ce qui est à votre portée et n’appelez un artisan que quand c’est utile.' },
  { icon: 'key', titre: ['Vous ', 'apprenez'], texte: 'Je vous explique le pourquoi et le comment. Vous gagnez en autonomie à chaque étape.' },
  { icon: 'clock', titre: ['À votre ', 'rythme'], texte: 'Des prestations à la carte, selon votre budget, votre temps et votre projet.' },
]
</script>

<template>
  <main id="contenu" class="p-qui-suis-je">
    <!-- En-tête : Léa, en une phrase et une photo -->
    <section class="hero">
      <div class="blob slow hero-blob" aria-hidden="true" />
      <div class="wrap hero-grid">
        <div class="hero-text">
          <PageCrumb :items="crumb" />
          <p class="eyeb eyeb--fonce">Qui suis-je&nbsp;?</p>
          <h1 class="ttl hero-title">Je suis Léa Nolent, <span class="u u--fonce nowrap">architecte</span>.</h1>
          <p class="lead">Architecte diplômée d’État et urbaniste, inscrite à l’Ordre, basée à Aix-en-Provence. <br>Sept ans d’expérience en architecture et en aménagement.</p>
        </div>
        <div class="hero-photo">
          <SiteImg name="lea-nolent-portrait" alt="Portrait de Léa Nolent, souriante, devant un fond vichy lilas" sizes="(max-width: 760px) 100vw, 520px" :priority="true" />
        </div>
      </div>
    </section>

    <!-- Mon parcours -->
    <section class="parcours">
      <div class="wrap parcours-grid">
        <div class="parcours-head">
          <p class="eyeb eyeb--fonce">Mon parcours</p>
          <h2 class="ttl h2">Une vision <span class="u u--fonce">complète</span> <br>du projet</h2>
        </div>
        <div class="prose">
          <p>J’ai travaillé en agence, en France et en Belgique, et au sein d’une collectivité territoriale. Logements, équipements publics, rénovations, aménagements urbains&nbsp;: ces projets très variés m’ont appris à suivre un projet des premières réflexions jusqu’à sa réalisation.</p>
          <p>Ce que j’aime&nbsp;: comprendre les lieux, réfléchir à leurs usages et imaginer des solutions adaptées à ceux qui les habitent.</p>
          <blockquote class="parcours-quote">Un projet réussi ne se résume pas à un beau dessin&nbsp;: il doit avant tout répondre à des besoins.</blockquote>
          <p>Il faut trouver l’équilibre entre les envies, le budget et les possibilités techniques. J’accorde beaucoup d’importance à l’écoute et à l’échange&nbsp;: les meilleurs projets se construisent ensemble.</p>
        </div>
      </div>
    </section>

    <!-- Pourquoi je me lance -->
    <section class="lancement">
      <div class="wrap lancement-grid">
        <div class="lancement-photo">
          <SiteImg name="lea-nolent-rendez-vous-client" alt="Léa en rendez-vous avec un client, devant une bibliothèque" sizes="(max-width: 760px) 100vw, 560px" />
        </div>
        <div class="prose lancement-text">
          <p class="eyeb eyeb--fonce">Pourquoi je me lance à mon compte&nbsp;?</p>
          <h2 class="ttl h2">Une histoire <span class="u u--fonce">de famille</span></h2>
          <p>Quand mon frère a acheté son premier appartement, il voulait faire lui-même une partie des travaux, sans connaissances particulières. Je l’ai accompagné dès la visite du bien&nbsp;: conception, budget, planning, puis suivi ponctuel du chantier.</p>
          <p>J’y ai découvert une autre façon de faire de l’architecture, plus collaborative et plus accessible, où l’on transmet ce que l’on sait et où l’on avance main dans la main.</p>
          <p>Je l’ai vu apprendre, gagner en autonomie et être fier du résultat. J’ai compris que d’autres voulaient rénover leur logement eux-mêmes, sans se lancer seuls dans l’aventure. C’est pour eux que j’ai créé mon activité.</p>
          <NuxtLink class="lnk lancement-lnk" :to="path('studio33')">Découvrir le studio de mon frère <span aria-hidden="true">→</span></NuxtLink>
        </div>
      </div>
    </section>

    <!-- Aujourd'hui -->
    <section class="aujourdhui">
      <div class="aujourdhui-inner">
        <p class="eyeb eyeb--fonce eyeb--centre">Aujourd’hui</p>
        <p class="ttl aujourdhui-ttl">J’ai à cœur de vous donner les clés pour faire les bons choix <br>et, si vous le souhaitez, réaliser vous-même une partie des travaux.</p>
        <p class="aujourdhui-txt">Mon objectif&nbsp;: un projet qui vous ressemble, mené sereinement, avec <em>la fierté de l’avoir fait vous-même</em>.</p>
      </div>
    </section>

    <!-- Ma vision -->
    <section class="vision">
      <div class="vision-halo" aria-hidden="true" />
      <div class="vision-inner">
        <p class="eyeb eyeb--centre">Ma vision</p>
        <p class="ttl vision-ttl">«&nbsp;Accompagner les particuliers qui souhaitent rénover eux-mêmes leur logement pour réaliser des <span class="u u--pervenche">économies</span>, apprendre à faire et créer un intérieur qui leur ressemble, sans avancer seuls ni improviser chaque étape.&nbsp;»</p>
        <span class="vision-k">La promesse</span>
      </div>
      <div class="grid3 vision-grid">
        <div v-for="p in PROMESSES" :key="p.titre" class="vision-item">
          <p class="ttl vision-item-ttl"><span class="u u--pervenche">{{ p.titre }}</span></p>
          <p class="vision-item-txt">{{ p.texte }}</p>
        </div>
      </div>
    </section>

    <!-- Ce que je vous apporte -->
    <section class="apports">
      <div class="wrap">
        <div class="apports-head">
          <div class="apports-titles">
            <p class="eyeb">Pourquoi faire appel à moi&nbsp;?</p>
            <h2 class="ttl h2">Ce que je vous <span class="u">apporte</span></h2>
          </div>
          <p class="apports-intro">Une architecte quand vous en avez besoin, et seulement quand vous en avez besoin.</p>
        </div>
        <div class="grid4">
          <div v-for="a in APPORTS" :key="a.icon" class="card">
            <span class="cic"><AppIcon :name="a.icon" :size="22" /></span>
            <p class="ct">{{ a.titre[0] }}<em>{{ a.titre[1] }}</em></p>
            <p>{{ a.texte }}</p>
          </div>
        </div>
      </div>
    </section>

    <SectionFormules :to="path('prestations')" />
    <PreFooter />
  </main>
</template>

<style scoped>
/* styles en ligne de la maquette Page-APropos, mêmes valeurs */
.eyeb--fonce{color:#4F6EB8}
.eyeb--centre{justify-content:center}
.nowrap{white-space:nowrap}
.prose p{margin:0}

.hero{position:relative;overflow:hidden;padding:48px 32px 104px}
.hero-blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:72px;align-items:center}
.hero-text{display:flex;flex-direction:column;gap:26px}
.hero-title{margin:0;font-size:76px;line-height:.98}
.hero-photo{position:relative;z-index:6;justify-self:center;width:100%;max-width:520px;aspect-ratio:1 / 1;border-radius:32px;overflow:hidden;box-shadow:0 40px 80px rgba(74,54,46,.18)}
.hero-photo :deep(img){width:100%;height:100%;object-fit:cover;display:block}

.parcours{position:relative;background-color:#F4EEE6;padding:110px 32px}
.parcours-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:80px;align-items:start}
.parcours-head{display:flex;flex-direction:column;gap:16px}
.parcours-grid .prose{display:flex;flex-direction:column;gap:20px;font-size:18px;line-height:1.65}
.parcours-quote{margin:8px 0;padding:4px 0 4px 26px;border-left:2px solid #86A6EA;font-family:'Fraunces',Georgia,serif;font-size:28px;line-height:1.3;letter-spacing:-0.015em;font-variation-settings:'SOFT' 60,'opsz' 144}

.lancement{position:relative;padding:110px 32px}
.lancement-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:80px;align-items:center}
.lancement-photo{position:relative;z-index:6;aspect-ratio:4 / 5;border-radius:32px;overflow:hidden;box-shadow:0 40px 80px rgba(74,54,46,.16)}
.lancement-photo :deep(img){width:100%;height:100%;object-fit:cover;object-position:50% 80%;display:block}
.lancement-text{display:flex;flex-direction:column;gap:22px;font-size:18px;line-height:1.65}
.lancement-lnk{align-self:flex-start}

.aujourdhui{position:relative;background-color:#F4EEE6;padding:100px 32px}
.aujourdhui-inner{max-width:980px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:24px;text-align:center}
.aujourdhui-ttl{margin:0;font-size:40px;line-height:1.25}
.aujourdhui-txt{margin:0;max-width:680px;font-size:19px;line-height:1.6}
.aujourdhui-txt em{font-style:italic}

.vision{position:relative;overflow:hidden;background-color:#3A2A22;color:#F4EEE6;padding:130px 32px}
.vision-halo{position:absolute;z-index:-1;width:760px;height:760px;left:50%;margin-left:-380px;top:-460px;border-radius:50%;background:radial-gradient(circle,rgba(134,166,234,.24),rgba(134,166,234,0) 65%)}
.vision-inner{max-width:1040px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:30px;text-align:center}
.vision-ttl{margin:0;font-size:46px;line-height:1.2;font-style:italic}
.vision-k{font-size:13px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;opacity:.7}
.vision-grid{max-width:1160px;margin:80px auto 0}
.vision-item{padding-top:26px;border-top:1px solid rgba(244,238,230,.25)}
.vision-item-ttl{margin:0 0 10px;font-size:30px}
.vision-item-txt{margin:0;opacity:.85}

.apports{position:relative;padding:110px 32px}
.apports-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 64px;margin-bottom:56px}
.apports-titles{display:flex;flex-direction:column;gap:16px;max-width:760px}
.apports-intro{margin:0;max-width:400px;font-size:17px;opacity:.85}

/* ===== tablette ≤ 1100 px */
@media (max-width:1100px){
  .hero-title{font-size:64px}
  .parcours-grid,.lancement-grid{gap:56px}
}

/* ===== mobile ≤ 760 px */
@media (max-width:760px){
  .hero{padding:28px 20px 56px}
  .hero-grid{grid-template-columns:minmax(0,1fr);gap:40px}
  .hero-text{gap:20px}
  .hero-title{font-size:44px;line-height:1}
  .hero-photo{border-radius:24px}

  .parcours,.lancement,.apports{padding:64px 20px 56px}
  .parcours-grid,.lancement-grid{grid-template-columns:minmax(0,1fr);gap:32px}
  .parcours-grid .prose,.lancement-text{font-size:17px;gap:18px}
  .parcours-quote{padding-left:20px;font-size:23px}
  .lancement-photo{border-radius:24px}
  /* cible tactile de 44 px sans déplacer le soulignement */
  .lancement-lnk{position:relative}
  .lancement-lnk::after{content:"";position:absolute;inset:-10px 0}

  .aujourdhui{padding:64px 20px 56px}
  .aujourdhui-inner{gap:20px}
  .aujourdhui-ttl{font-size:27px;line-height:1.3}
  .aujourdhui-txt{font-size:17px}

  .vision{padding:72px 20px 64px}
  .vision-halo{width:520px;height:520px;margin-left:-260px;top:-320px}
  .vision-inner{gap:24px}
  .vision-ttl{font-size:29px;line-height:1.25}
  .vision-grid{margin-top:48px;gap:28px}
  .vision-item{padding-top:20px}
  .vision-item-ttl{font-size:26px}

  .apports-head{margin-bottom:32px}
}
</style>
