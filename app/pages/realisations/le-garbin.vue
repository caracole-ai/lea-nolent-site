<script setup lang="ts">
// Fiche projet Dressing Le Garbin (maquette Page-Projet-Garbin).
import { projet } from '~/data/projets'

const p = projet('garbin')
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
      eyebrow="Projet · visite conseil et 3D"
      :image="p.image"
      alt="Vue 3D du dressing Le Garbin, à Calas, scénario B&nbsp;: dressing éclairé, miroir et étagères"
    >
      <template #title>Dressing <br><span class="u">Le Garbin</span></template>
      <p class="lead">Un placard donnant sur un couloir, à intégrer à la chambre parentale&nbsp;: une visite, un relevé et trois scénarios en 3D, au cœur d’une rénovation complète.</p>
      <dl class="facts"><div><dt>Localisation</dt><dd>Calas</dd></div><div><dt>Surface</dt><dd>3 m²</dd></div><div><dt>Budget travaux</dt><dd>Non communiqué</dd></div><div><dt>Réalisation</dt><dd>Par une entreprise générale</dd></div><div class="full"><dt>Mon accompagnement</dt><dd>Visite conseil, conception 3D de trois scénarios<small>Prix global de la prestation&nbsp;: 300 €</small></dd></div></dl>
    </ProjetHero>

    <!-- la demande -->
    <section class="pjsec alt">
      <div class="wrap story">
        <div class="story-head"><p class="eyeb">La demande</p><h2 class="ttl h2">Que faire <br><span class="u">de ce placard&nbsp;?</span></h2></div>
        <div><p class="big">Les clients rénovent toute leur maison et savent ce qu’ils veulent. Une question reste ouverte&nbsp;: que faire d’un placard qui donne sur le couloir&nbsp;?</p><p>Ils aimeraient l’intégrer à la chambre parentale. J’interviens ponctuellement&nbsp;: une visite, un relevé et trois scénarios en 3D, pour qu’ils poursuivent leurs travaux avec l’entreprise générale.</p></div>
      </div>
    </section>

    <!-- les trois scénarios -->
    <section class="pjsec">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">Les scénarios</p><h2 class="ttl h2">Trois façons <span class="u">d’y répondre</span></h2></div><p>Pour chacun, la vue de dessus pour comprendre l’organisation, et une vue 3D pour se projeter.</p></div>
        <div class="pairs">
          <div>
            <h3>A · Le dressing derrière des voilages</h3>
            <div class="scen">
              <figure class="plan"><div class="ph"><SiteImg name="le-garbin-scenario-a-dessus" alt="Scénario A en vue de dessus" sizes="(max-width: 900px) 100vw, 520px" /></div><figcaption>Vue de dessus</figcaption></figure>
              <figure class="fig"><div class="ph"><span class="tag">Vue 3D</span><SiteImg name="le-garbin-scenario-a-3d" alt="Scénario A en vue 3D : un dressing derrière des voilages, dans une niche cintrée" sizes="(max-width: 900px) 100vw, 780px" /></div></figure>
            </div>
          </div>
          <div>
            <h3>B · Les niches éclairées</h3>
            <div class="scen">
              <figure class="plan"><div class="ph"><SiteImg name="le-garbin-scenario-b-dessus" alt="Scénario B en vue de dessus" sizes="(max-width: 900px) 100vw, 520px" /></div><figcaption>Vue de dessus</figcaption></figure>
              <figure class="fig"><div class="ph"><span class="tag">Vue 3D</span><SiteImg name="le-garbin-calas-scenario-b-3d" alt="Scénario B en vue 3D : des niches éclairées, un miroir et des étagères ouvertes" sizes="(max-width: 900px) 100vw, 780px" /></div></figure>
            </div>
          </div>
          <div>
            <h3>C · L’armoire toute hauteur</h3>
            <div class="scen">
              <figure class="plan"><div class="ph"><SiteImg name="le-garbin-scenario-c-dessus" alt="Scénario C en vue de dessus" sizes="(max-width: 900px) 100vw, 520px" /></div><figcaption>Vue de dessus</figcaption></figure>
              <figure class="fig"><div class="ph"><span class="tag">Vue 3D</span><SiteImg name="le-garbin-calas-scenario-c-3d" alt="Scénario C en vue 3D : une armoire bois toute hauteur, ouverte sur la chambre" sizes="(max-width: 900px) 100vw, 780px" /></div></figure>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- projet précédent / suivant -->
    <ProjetNav :projet="p.page" />

    <PreFooter />
  </main>
</template>

<style scoped>
.story-head {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
