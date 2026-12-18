<script setup lang="ts">
// Fiche projet Studio 33 (maquette Page-Projet-Studio33).
import { projet } from '~/data/projets'

const p = projet('studio33')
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
      eyebrow="Projet · auto-rénovation"
      :image="p.image"
      alt="Le séjour du Studio 33 à Marseille, le canapé et la cloison vitrée verte du coin nuit"
    >
      <template #title>Studio <span class="u">33</span></template>
      <p class="lead">Un studio marseillais conçu avec mon frère Pablo, puis rénové par lui-même et nos proches&nbsp;: la lumière et l’espace maximisés, des rangements partout.</p>
      <dl class="facts"><div><dt>Localisation</dt><dd>Marseille</dd></div><div><dt>Surface</dt><dd>33 m²</dd></div><div><dt>Budget travaux</dt><dd>20 000 €</dd></div><div><dt>Réalisation</dt><dd>Auto-rénovation<small>avec interventions ponctuelles&nbsp;: maçon, plombier, menuisier, électricien</small></dd></div><div class="full"><dt>Mon accompagnement</dt><dd>Visite avant achat, conception, suivi de chantier ponctuel<small>Prix global de la prestation&nbsp;: 4 500 €</small></dd></div></dl>
    </ProjetHero>

    <!-- l'histoire -->
    <section class="pjsec alt">
      <div class="wrap story">
        <div class="story-head"><p class="eyeb">L’histoire</p><h2 class="ttl h2">Un projet <span class="u">en famille</span></h2></div>
        <div>
          <p class="big">Mon frère Pablo, artiste, tatoueur et céramiste, habite ce studio. J’ai conçu le projet avec lui, puis il a fait les travaux lui-même, entouré de nos proches, pour 20&nbsp;000&nbsp;€.</p>
          <p>Nous avons cherché la lumière, l’espace et les rangements&nbsp;: sous le lit, posé sur une plateforme sur mesure, dans une grande armoire à l’entrée, dans la cuisine et au-dessus de la salle de bain.</p>
          <p>La salle de bain, la cuisine et le coin nuit sont compacts, pour laisser la place au séjour et à un coin de travail. Trois marches et une cloison vitrée verte, emblématique du projet, séparent le coin nuit du reste.</p>
          <p>Nous poursuivons ce projet avec beaucoup de fierté et d’amour en famille&nbsp;!</p>
        </div>
      </div>
    </section>

    <!-- avant / après -->
    <section class="pjsec">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">Avant / après</p><h2 class="ttl h2">Le même studio, <span class="u">transformé</span></h2></div><p>Trois pièces photographiées avant les travaux, puis une fois le chantier terminé.</p></div>
        <div class="pairs">
          <div>
            <h3>Le séjour et le coin nuit</h3>
            <div class="pair">
              <figure class="fig"><div class="ph"><span class="tag">Avant</span><SiteImg name="studio-33-sejour-avant" alt="Le séjour avant travaux, sombre, sous une grande mezzanine en bois" sizes="(max-width: 760px) 84vw, 650px" /></div><figcaption>Sombre, avec une grande mezzanine, mal optimisé et offrant peu de rangement.</figcaption></figure>
              <figure class="fig"><div class="ph"><span class="tag dk">Après</span><SiteImg name="studio-33-marseille-sejour" alt="Le séjour après travaux, le coin nuit sur estrade derrière la cloison vitrée verte" sizes="(max-width: 760px) 84vw, 650px" /></div><figcaption>Le coin nuit sur sa plateforme, séparé par une cloison vitrée qui laisse passer la lumière.</figcaption></figure>
            </div>
          </div>
          <div>
            <h3>La cuisine</h3>
            <div class="pair">
              <figure class="fig"><div class="ph"><span class="tag">Avant</span><SiteImg name="studio-33-cuisine-avant" alt="La cuisine avant travaux" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
              <figure class="fig"><div class="ph"><span class="tag dk">Après</span><SiteImg name="studio-33-cuisine-apres" alt="La cuisine après travaux, organisée en L avec un coin repas" sizes="(max-width: 760px) 84vw, 650px" /></div><figcaption>Réorganisée en L autour de l’ancien évier en pierre, fonctionnelle, avec beaucoup de rangements.</figcaption></figure>
            </div>
          </div>
          <div>
            <h3>La salle de bain</h3>
            <div class="pair">
              <figure class="fig"><div class="ph"><span class="tag">Avant</span><SiteImg name="studio-33-salle-de-bain-avant" alt="La salle de bain avant travaux" sizes="(max-width: 760px) 84vw, 650px" /></div></figure>
              <figure class="fig"><div class="ph"><span class="tag dk">Après</span><SiteImg name="studio-33-salle-de-bain-apres" alt="La salle de bain après travaux, carrelage vert" sizes="(max-width: 760px) 84vw, 650px" /></div><figcaption>Compacte, pour libérer de la place au séjour.</figcaption></figure>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- les plans -->
    <section class="pjsec alt">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">Les plans</p><h2 class="ttl h2">Du plan existant <span class="u">au projet</span></h2></div><p>L’existant et les démolitions en rouge, puis le projet&nbsp;; l’animation montre le studio se meubler pièce par pièce.</p></div>
        <div class="plans">
          <figure class="plan"><div class="ph"><SiteImg name="studio-33-plan-existant" alt="Plans de l’existant et des démolitions du studio" sizes="(max-width: 760px) 100vw, 400px" /></div><figcaption>Existant et démolitions</figcaption></figure>
          <figure class="plan"><div class="ph"><SiteImg name="studio-33-plan-projet" alt="Plan du projet du studio" sizes="(max-width: 760px) 100vw, 400px" /></div><figcaption>Le projet</figcaption></figure>
          <figure class="plan"><div class="ph"><SiteImg name="studio-33-plan-anime" alt="Animation&nbsp;: le plan du studio se meuble pièce par pièce" /></div><figcaption>Le plan en mouvement</figcaption></figure>
        </div>
      </div>
    </section>

    <!-- les idées clés -->
    <section class="pjsec">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">Les idées clés</p><h2 class="ttl h2">Chaque mètre carré <span class="u">compte</span></h2></div></div>
        <div class="ideas">
          <div class="idea"><div class="ph"><SiteImg name="studio-33-marches-cloison-vitree" alt="Les trois marches qui mènent au coin nuit, derrière la cloison vitrée" sizes="(max-width: 900px) 100vw, 420px" /></div><div><span class="no">01</span><h3>Un coin nuit sur estrade</h3><p>La plateforme sépare le coin nuit de l’espace de vie. La cloison vitrée crée de l’intimité et laisse passer la lumière.</p></div></div>
          <div class="idea"><div class="ph"><SiteImg name="studio-33-placards-estrade" alt="Les placards ouverts sous la plateforme du coin nuit" sizes="(max-width: 900px) 100vw, 420px" /></div><div><span class="no">02</span><h3>Des rangements sous la plateforme</h3><p>Des placards s’ouvrent sur l’espace de vie. L’une des portes donne accès au volume sous la plateforme.</p></div></div>
          <div class="idea"><div class="ph"><SiteImg name="studio-33-table-basse-bois-recupere" alt="La table basse et le banc en bois récupéré" sizes="(max-width: 900px) 100vw, 420px" /></div><div><span class="no">03</span><h3>Le bois de la mezzanine, réemployé</h3><p>Il a servi à fabriquer la structure de la plateforme, la table basse et le banc.</p></div></div>
          <div class="idea"><div class="ph"><SiteImg name="studio-33-coin-bureau" alt="Le coin bureau avec ses étagères" sizes="(max-width: 900px) 100vw, 420px" /></div><div><span class="no">04</span><h3>Un bureau autour de la cheminée</h3><p>La cheminée devait rester&nbsp;: elle accueille un petit bureau et des étagères.</p></div></div>
          <div class="idea"><div class="ph"><SiteImg name="studio-33-evier-pierre" alt="L’ancien évier en pierre conservé" sizes="(max-width: 900px) 100vw, 420px" /></div><div><span class="no">05</span><h3>La pile marseillaise, mise en valeur</h3><p>Cet ancien évier en pierre, typique de Marseille, était déjà là. Nous l’avons gardé.</p></div></div>
          <div class="idea"><div class="ph"><SiteImg name="studio-33-coin-repas" alt="Le coin repas entre les fenêtres" sizes="(max-width: 900px) 100vw, 420px" /></div><div><span class="no">06</span><h3>La lumière, avant tout</h3><p>Nous avons changé les fenêtres pour faire entrer plus de lumière, et aménagé entre elles un coin repas et des rangements.</p></div></div>
        </div>
      </div>
    </section>

    <!-- en images -->
    <section class="pjsec alt">
      <div class="wrap">
        <div class="pjhead"><div><p class="eyeb">En images</p><h2 class="ttl h2">Encore quelques <span class="u">détails</span></h2></div></div>
        <div class="gal g4">
          <figure class="fig"><div class="ph"><SiteImg name="studio-33-sejour-bureau-canape" alt="Le séjour, le coin bureau et le canapé" sizes="(max-width: 760px) 84vw, 320px" /></div><figcaption>Un séjour généreux pour la taille du studio, sols moquettés et meubles en bois récupéré.</figcaption></figure>
          <figure class="fig"><div class="ph"><SiteImg name="studio-33-cuisine-en-l" alt="La cuisine en L, vue de l’angle" sizes="(max-width: 760px) 84vw, 320px" /></div></figure>
          <figure class="fig"><div class="ph"><SiteImg name="studio-33-marches-coin-nuit-pablo" alt="Pablo monte les marches du coin nuit" sizes="(max-width: 760px) 84vw, 320px" /></div></figure>
          <figure class="fig"><div class="ph"><SiteImg name="studio-33-pile-marseillaise-coin-repas" alt="La pile marseillaise et le coin repas" sizes="(max-width: 760px) 84vw, 320px" /></div></figure>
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
