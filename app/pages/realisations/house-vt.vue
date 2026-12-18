<script setup lang="ts">
// Fiche projet House V.T. (maquette Page-Projet-HouseVT).
import { projet } from '~/data/projets'

const p = projet('houseVt')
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
      eyebrow="Projet · scénarios en 3D"
      :image="p.image"
      alt="Collage d’ambiance de House V.T., à Aix-en-Provence&nbsp;: mur vert sauge, meuble bas, poutres claires, sol terracotta"
    >
      <template #title>House <span class="u">V.T.</span></template>
      <p class="lead">Dans une maison d’Aix-en-Provence, un recoin autour de la cheminée et de l’envolée d’escalier&nbsp;: cinq scénarios en 3D pour le révéler, dans l’esprit méditerranéen de la maison.</p>
      <dl class="facts"><div><dt>Localisation</dt><dd>Aix-en-Provence</dd></div><div><dt>Surface</dt><dd>7 m²</dd></div><div><dt>Budget travaux</dt><dd>1 100 €</dd></div><div><dt>Réalisation</dt><dd>Auto-rénovation</dd></div><div class="full"><dt>Mon accompagnement</dt><dd>Visite avec relevé, conception 3D de 5 scénarios d’aménagement, avec 1 aller-retour<small>Prix global de la prestation&nbsp;: 400 €</small></dd></div></dl>
    </ProjetHero>

    <!-- l'existant -->
    <section class="pjsec alt">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">L’existant</p><h2 class="ttl h2">Un espace <span class="u">un peu délaissé</span></h2></div><p>Le séjour, la cheminée et l’envolée d’escalier, avant le projet.</p></div>
        <div class="gal gal-existant">
          <figure class="fig"><div class="ph"><span class="tag">Existant</span><SiteImg name="house-vt-sejour-face-cheminee" alt="Le séjour face à la cheminée, avant le projet" sizes="(max-width: 760px) 84vw, 520px" /></div></figure>
          <figure class="fig"><div class="ph"><span class="tag">Existant</span><SiteImg name="house-vt-sejour-cuisine-cote" alt="Vue de côté sur le séjour et la cuisine" sizes="(max-width: 760px) 84vw, 380px" /></div></figure>
          <figure class="fig"><div class="ph"><span class="tag">Existant</span><SiteImg name="house-vt-aix-sejour-cheminee" alt="Vue de l’autre côté, vers la cheminée" sizes="(max-width: 760px) 84vw, 380px" /></div></figure>
        </div>
      </div>
    </section>

    <!-- objectifs et réponses -->
    <section class="pjsec">
      <div class="wrap duo">
        <div>
          <p class="eyeb duo-eyeb">Les objectifs</p><h3 class="ttl duo-ttl">Ce que le projet <span class="u">devait permettre</span></h3>
          <ul class="ck pj">
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Mettre en valeur la cheminée et l’envolée d’escalier</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Apporter davantage de lumière à cet espace assez sombre</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Prévoir des rangements généreux pour des papiers, une box et des plaids</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Offrir une surface pour disposer des éléments de décoration</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Préserver le style méditerranéen de la maison et s’en inspirer</span></li>
          </ul>
        </div>
        <div>
          <p class="eyeb duo-eyeb">Les réponses</p><h3 class="ttl duo-ttl">Pour <span class="u">y arriver</span></h3>
          <ul class="ck pj">
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Le mur du fond est repeint pour faire ressortir la cheminée et l’envolée d’escalier</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Les poutrelles sont peintes</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Un long meuble en béton cellulaire est installé entre l’escalier et la cheminée, dans la continuité de l’existant à droite de la cheminée</span></li>
            <li><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>Une nouvelle étagère, à droite de la cheminée, ajoute des espaces d’exposition et anime cet espace délaissé</span></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- analyse et préconisations -->
    <section class="pjsec alt">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">La méthode</p><h2 class="ttl h2">Analyser, <span class="u">puis préconiser</span></h2></div></div>
        <div class="boards">
          <figure class="fig"><div class="ph"><SiteImg name="house-vt-planche-analyse" alt="Planche d’analyse de l’existant, annotée" sizes="(max-width: 760px) 84vw, 650px" /></div><figcaption class="blab">Analyse</figcaption></figure>
          <figure class="fig"><div class="ph"><SiteImg name="house-vt-planche-preconisations" alt="Planche des préconisations, annotée" sizes="(max-width: 760px) 84vw, 650px" /></div><figcaption class="blab">Préconisations</figcaption></figure>
        </div>
      </div>
    </section>

    <!-- les 5 scénarios -->
    <section class="pjsec">
      <div class="wrap duo scen-duo">
        <div>
          <p class="eyeb duo-eyeb">Les scénarios</p>
          <h2 class="ttl h2">Cinq scénarios, <span class="u">un choix</span></h2>
          <p class="scen-text">Cinq scénarios en 3D, puis un aller-retour pour affiner. L’ambiance retenue&nbsp;: un vert doux, des poutres claires, la terre cuite au sol.</p>
          <p class="chosen"><b>n°5</b><span>Le scénario sélectionné.</span></p>
        </div>
        <div class="boards">
          <figure class="fig"><div class="ph"><SiteImg name="house-vt-cinq-scenarios-3d" alt="Les cinq scénarios d’aménagement en 3D" sizes="(max-width: 760px) 84vw, 320px" /></div><figcaption class="blab">5 scénarios</figcaption></figure>
          <figure class="fig"><div class="ph"><SiteImg name="house-vt-aix-collage-ambiance" alt="Collage d’ambiance du scénario retenu" sizes="(max-width: 760px) 84vw, 320px" /></div><figcaption class="blab">Ambiance</figcaption></figure>
        </div>
      </div>
    </section>

    <!-- projet précédent / suivant -->
    <ProjetNav :projet="p.page" />

    <PreFooter />
  </main>
</template>

<style scoped>
.gal-existant {
  grid-template-columns: 1.4fr 1fr 1fr;
}

.duo-eyeb {
  margin-bottom: 16px;
}

.duo-ttl {
  font-size: 44px;
}

.scen-duo {
  align-items: center;
}

.scen-text {
  margin: 24px 0 0;
  font-size: 18px;
  max-width: 520px;
}

@media (max-width: 760px) {
  .duo-ttl {
    font-size: 34px;
  }

  .scen-text {
    font-size: 17px;
  }
}
</style>
