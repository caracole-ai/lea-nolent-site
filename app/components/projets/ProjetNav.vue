<script setup lang="ts">
// Bas d'une fiche projet : projet précédent / suivant (.pnav, en boucle dans l'ordre de la page
// Réalisations), lien vers tous les projets et vers la page locale de la ville (HANDOFF-SEO.md §5).
import { path } from '~/data/pages'
import { lienVille, projet, voisins, type ProjetKey } from '~/data/projets'

const props = defineProps<{ projet: ProjetKey }>()

const nav = computed(() => voisins(props.projet))
const ville = computed(() => lienVille(projet(props.projet)))
</script>

<template>
  <section class="pjsec alt pjnav">
    <div class="wrap">
      <div class="pnav">
        <NuxtLink :to="path(nav.precedent.page)">
          <span class="ph"><SiteImg :name="nav.precedent.image" alt="" sizes="150px" /></span>
          <span><span class="k">← Projet précédent</span><span class="n">{{ nav.precedent.nom }}</span></span>
        </NuxtLink>
        <NuxtLink class="nx" :to="path(nav.suivant.page)">
          <span class="ph"><SiteImg :name="nav.suivant.image" alt="" sizes="150px" /></span>
          <span><span class="k">Projet suivant →</span><span class="n">{{ nav.suivant.nom }}</span></span>
        </NuxtLink>
      </div>
      <div class="allp">
        <NuxtLink class="lnk" :to="path('realisations')">Voir tous les projets</NuxtLink>
        <NuxtLink class="lnk" :to="ville.to">{{ ville.label }}</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pjnav {
  padding: 90px 32px;
}

/* deuxième lien (page locale de la ville) à côté de « Voir tous les projets » */
.allp {
  flex-wrap: wrap;
  gap: 16px 28px;
}

@media (max-width: 760px) {
  .pjnav {
    padding: 56px 20px;
  }
}
</style>
