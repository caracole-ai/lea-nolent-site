<script setup lang="ts">
// Fiche « Le dossier de conception autonome » (maquette Page-Presta-DossierConception).
// Gabarit commun des fiches (components/prestations/fiche), textes dans data/fiches.ts.
import { FICHES, ficheCrumb, ficheService } from '~/data/fiches'

const fiche = FICHES.prestaDossier
const crumb = ficheCrumb(fiche)
usePageSeo(fiche.page, { breadcrumb: crumb, image: fiche.image.name, jsonld: [ficheService(fiche, useSiteUrl())] })
</script>

<template>
  <main id="contenu" class="p-presta">
    <FicheHero :fiche :crumb />
    <FichePourQui :fiche />
    <FicheDeroule :fiche />
    <FicheObtenez :fiche />
    <FicheAutres :page="fiche.page" />
    <PreFooter />
  </main>
</template>
