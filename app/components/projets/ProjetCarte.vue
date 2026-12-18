<script setup lang="ts">
// Carte de projet en grand bandeau (.selb) : la page Réalisations et les pages locales.
// Styles : .selb dans maquette/07-pages.css ; mobile dans responsive/projets.css.
// Les attributs non déclarés (hidden, id…) vont sur la balise <a>.
// La maquette met des <span> dans le lien ; ce sont des <div> ici (h3, p et dl n'ont pas leur place
// dans un span) : même rendu, car ces blocs sont des éléments de grille ou de flex.
import type { ImageName } from '~/components/SiteImg.vue'
import type { Detail } from '~/data/projets'

withDefaults(defineProps<{
  /** chemin de la fiche, ex. path('studio33') */
  to: string
  image: ImageName
  alt: string
  /** surtitre « Ville · surface · mode » */
  kicker: string
  /** titre en deux temps, la seconde partie en italique */
  titre: [string, string]
  description: string
  /** lignes du tableau (dt / dd) */
  details: Detail[]
  /** image à droite (une carte sur deux) */
  rev?: boolean
}>(), {
  rev: false,
})
</script>

<template>
  <NuxtLink :class="['selb', { rev }]" :to="to">
    <div class="im">
      <SiteImg :name="image" :alt="alt" sizes="(max-width: 900px) 100vw, 800px" />
    </div>
    <div class="tx">
      <div>
        <span class="kk">{{ kicker }}</span>
        <h3>{{ titre[0] }}<em>{{ titre[1] }}</em></h3>
        <p>{{ description }}</p>
      </div>
      <dl>
        <template v-for="d in details" :key="d.terme">
          <dt>{{ d.terme }}</dt>
          <dd>{{ d.valeur }}</dd>
        </template>
      </dl>
      <span class="go">Voir le projet <span aria-hidden="true">→</span></span>
    </div>
  </NuxtLink>
</template>

<style scoped>
/* .selb est en display: grid : l'attribut hidden (filtre de la page Réalisations) doit l'emporter */
.selb[hidden] {
  display: none;
}
</style>
