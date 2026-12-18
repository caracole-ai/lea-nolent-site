<script setup lang="ts">
// Page Réalisations (maquette Page-Projets) : les 4 projets en grands bandeaux, filtrés par façon de travailler.
// Toutes les cartes sont dans le HTML servi ; le filtre les masque (attribut hidden), sans rien retirer.
// Une carte visible sur deux a l'image à droite (.selb.rev), comme dans la maquette.
import { path } from '~/data/pages'
import { FILTRES, PROJETS, detailsCarte, type Facon } from '~/data/projets'

const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Les projets', page: 'realisations' }] as const
usePageSeo('realisations', { breadcrumb: [...crumb], image: PROJETS[0]!.image })

const filtre = ref<Facon | 'all'>('all')

const cartes = computed(() => {
  let rang = 0
  return PROJETS.map((p) => {
    const visible = filtre.value === 'all' || p.facons.includes(filtre.value)
    return { p, visible, rev: visible && rang++ % 2 === 1 }
  })
})

const nombre = computed(() => cartes.value.filter(c => c.visible).length)
</script>

<template>
  <main id="contenu" class="pjx">
    <!-- en-tête : les projets, et un filtre par façon de travailler -->
    <section class="projets-top">
      <div class="fil filigrane projets-fil" aria-hidden="true" />
      <div class="wrap projets-intro">
        <PageCrumb :items="[...crumb]" />
        <p class="eyeb">Réalisations</p>
        <h1 class="ttl projets-title">Projets <span class="u">de rénovation</span></h1>
        <p class="lead">À Marseille, Aix-en-Provence et Calas&nbsp;: de la visite conseil à la mission complète, en auto-rénovation ou avec une entreprise.</p>
        <div class="chips" role="group" aria-label="Filtrer les projets">
          <button
            v-for="f in FILTRES"
            :key="f.id"
            type="button"
            :class="['chipf', { on: filtre === f.id }]"
            :aria-pressed="filtre === f.id ? 'true' : 'false'"
            @click="filtre = f.id"
          >
            {{ f.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- la liste : un grand bandeau par projet -->
    <section class="projets-list">
      <div class="wrap">
        <p class="count" aria-live="polite">{{ nombre }} {{ nombre > 1 ? 'projets' : 'projet' }}</p>
        <div class="sel">
          <ProjetCarte
            v-for="c in cartes"
            :key="c.p.page"
            :hidden="!c.visible"
            :to="path(c.p.page)"
            :image="c.p.image"
            :alt="c.p.carte.alt"
            :kicker="c.p.carte.kicker"
            :titre="c.p.carte.titre"
            :description="c.p.carte.description"
            :details="detailsCarte(c.p)"
            :rev="c.rev"
          />
        </div>
      </div>
    </section>

    <PreFooter />
  </main>
</template>

<style scoped>
.projets-top {
  position: relative;
  overflow: hidden;
  padding: 48px 32px 72px;
}

.projets-fil {
  width: 720px;
  height: 720px;
  right: -160px;
  top: -200px;
  background-image: url(/images/bg/studio-33-sejour-bureau-canape.webp);
}

.projets-intro {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.projets-title {
  margin: 0;
  font-size: 96px;
  line-height: .94;
}

.projets-list {
  position: relative;
  padding: 0 32px 110px;
}

@media (max-width: 760px) {
  .projets-top {
    padding: 24px 20px 40px;
  }

  .projets-fil {
    width: 420px;
    height: 420px;
    right: -180px;
    top: -120px;
  }

  .projets-intro {
    gap: 20px;
  }

  .projets-title {
    font-size: 46px;
    line-height: .98;
  }

  .projets-list {
    padding: 0 20px 56px;
  }
}
</style>
