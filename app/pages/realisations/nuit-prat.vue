<script setup lang="ts">
// Fiche projet Nuit Prat (maquette Page-Projet-NuitPrat).
// Chantier chez des particuliers : rien d'autre que ce que montre la maquette (ni nom, ni adresse).
import { projet } from '~/data/projets'

const p = projet('nuitPrat')
const crumb = [
  { label: 'Accueil', page: 'home' },
  { label: 'Les projets', page: 'realisations' },
  { label: p.nom, page: p.page },
] as const
usePageSeo(p.page, { breadcrumb: [...crumb], image: p.image })
</script>

<template>
  <main id="contenu" class="pjx">
    <!-- en-tête du projet : le nom, l'essentiel en chiffres, une image -->
    <ProjetHero
      :crumb="[...crumb]"
      eyebrow="Projet · mission complète"
      :image="p.image"
      alt="Vue 3D de la future chambre de Nuit Prat, à Marseille 8e&nbsp;: lit, voilages et ventilateur de plafond"
    >
      <template #title>Nuit <span class="u">Prat</span></template>
      <p class="badge">Chantier en cours · photographies à venir</p>
      <p class="lead">Dans un appartement marseillais, la chambre et le bureau échangent leur place&nbsp;: un bureau généreux, un coin nuit compact mais agréable, un dressing optimisé.</p>
      <dl class="facts"><div><dt>Localisation</dt><dd>Marseille 8<sup>e</sup></dd></div><div><dt>Surface</dt><dd>27 m²</dd></div><div class="full"><dt>Réalisation</dt><dd>Par une entreprise</dd></div><div class="full"><dt>Mon accompagnement</dt><dd>Mission complète d’architecture<small>Relevé, conception, consultation d’entreprises, suivi de chantier</small></dd></div></dl>
    </ProjetHero>

    <!-- le programme -->
    <section class="pjsec alt">
      <div class="wrap duo">
        <div>
          <p class="eyeb duo-eyeb">Le programme</p><h3 class="ttl duo-ttl">Des espaces qui répondent <br><span class="u">aux besoins d’aujourd’hui</span></h3>
          <ul class="ck pj">
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Un espace bureau fonctionnel et généreux</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>De nombreux rangements</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Un coin nuit compact mais agréable</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Un dressing optimisé</span></li>
          </ul>
        </div>
        <div>
          <p class="eyeb duo-eyeb">Deux gestes forts</p>
          <div class="gest">
            <div><b>1</b><span>La chambre et le bureau s’échangent leur place.</span></div>
            <div><b>2</b><span>Un nouvel accès est créé entre la future chambre et son dressing.</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- existant / projet -->
    <section class="pjsec">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">Existant / projet</p><h2 class="ttl h2">Aujourd’hui, <span class="u">demain</span></h2></div><p>Les photographies de l’existant, face aux vues 3D du projet.</p></div>
        <div class="pairs">
          <div>
            <h3>Le bureau et le coin lecture</h3>
            <div class="pair">
              <figure class="fig"><div class="ph"><span class="tag">Existant</span><SiteImg name="nuit-prat-existant-lit-armoire" alt="La pièce aujourd’hui, avec le lit et une armoire sombre" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
              <figure class="fig"><div class="ph"><span class="tag dk">Projet · vue 3D</span><SiteImg name="nuit-prat-bureau-etageres-3d" alt="Vue 3D du bureau, des étagères et de la bibliothèque" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
            </div>
          </div>
          <div>
            <h3>Un bureau baigné de lumière</h3>
            <div class="pair">
              <figure class="fig"><div class="ph"><span class="tag">Existant</span><SiteImg name="nuit-prat-existant-murs-bordeaux" alt="La pièce aujourd’hui, murs bordeaux" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
              <figure class="fig"><div class="ph"><span class="tag dk">Projet · vue 3D</span><SiteImg name="nuit-prat-bureau-fauteuil-3d" alt="Vue 3D du bureau sous les étagères, un fauteuil près de la porte" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
            </div>
          </div>
          <div>
            <h3>La chambre</h3>
            <div class="pair">
              <figure class="fig"><div class="ph"><span class="tag">Existant</span><SiteImg name="nuit-prat-existant-bureau-bibliotheques" alt="La future chambre aujourd’hui, bureau et bibliothèques" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
              <figure class="fig"><div class="ph"><span class="tag dk">Projet · vue 3D</span><SiteImg name="nuit-prat-chambre-tete-de-lit-3d" alt="Vue 3D de la chambre, lit, appliques et tête de lit" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
            </div>
          </div>
          <div>
            <h3>Un coin nuit doux et enveloppant</h3>
            <div class="pair">
              <figure class="fig"><div class="ph"><span class="tag">Existant</span><SiteImg name="nuit-prat-existant-canape" alt="La pièce aujourd’hui, canapé et bibliothèque" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
              <figure class="fig"><div class="ph"><span class="tag dk">Projet · vue 3D</span><SiteImg name="nuit-prat-coin-nuit-voilages-3d" alt="Vue 3D du coin nuit, voilages et lumière du matin" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- l'ambiance -->
    <section class="pjsec alt">
      <div class="wrap story">
        <div class="story-head"><p class="eyeb">L’ambiance</p><h2 class="ttl h2">Clair, lumineux, <span class="u">chaleureux</span></h2></div>
        <div><p class="big">Des teintes ivoire, avec des touches de marron, de terracotta et de bois clair.</p><p>Les rideaux et les tapis rendent l’ensemble doux et enveloppant.</p></div>
      </div>
    </section>

    <!-- les plans -->
    <section class="pjsec">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">Les plans</p><h2 class="ttl h2">Deux pièces <span class="u">qui permutent</span></h2></div><p>L’existant avec les démolitions en rouge, puis le projet et son calepinage.</p></div>
        <div class="plans two">
          <figure class="plan"><div class="ph"><SiteImg name="nuit-prat-plans-existant" alt="Plans de niveau de l’existant&nbsp;: démolitions et électricité" sizes="(max-width: 760px) 100vw, 620px" /></div><figcaption>Existant</figcaption></figure>
          <figure class="plan"><div class="ph"><SiteImg name="nuit-prat-plans-projet" alt="Plans de niveau du projet et calepinage" sizes="(max-width: 760px) 100vw, 620px" /></div><figcaption>Le projet</figcaption></figure>
        </div>
        <p class="chosen chosen-center"><span>Chantier en cours, photographies à venir</span></p>
      </div>
    </section>

    <!-- projet précédent / suivant -->
    <ProjetNav :projet="p.page" />

    <PreFooter />
  </main>
</template>

<style scoped>
.duo-eyeb {
  margin-bottom: 16px;
}

.duo-ttl {
  font-size: 44px;
}

.story-head {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chosen-center {
  justify-content: center;
}

@media (max-width: 760px) {
  .duo-ttl {
    font-size: 34px;
  }
}
</style>
