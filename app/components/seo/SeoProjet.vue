<script setup lang="ts">
// Un projet sur une page locale, en fiche large (.selb, le composant ProjetCarte de la page Réalisations)
// ou en carte (.seoprj). Titre et chemin viennent de app/data/projets.ts ; restent ici les textes propres
// aux maquettes Page-SEO-Architecte-* (photo, surtitre, description, repères), qui diffèrent de la page Réalisations.
// Styles : maquette/07-pages.css (.selb), maquette/10-seo.css (.seoprj), maquette/11-guides.css (.seo .selb).
import { path } from '~/data/pages'
import { projet as projetData, type ProjetKey } from '~/data/projets'
import type { ImageName } from '~/components/SiteImg.vue'

interface Projet {
  image: ImageName
  alt: string
  kk: string
  /** fiche : description et repères */
  texte: string
  dl: [string, string][]
  /** carte : une ligne de résumé */
  resume: string
}

const PROJETS: Record<ProjetKey, Projet> = {
  studio33: {
    image: 'studio-33-marches-coin-nuit-pablo',
    alt: 'Pablo monte les marches du coin nuit du Studio 33, à Marseille',
    kk: 'Marseille · 33\u00A0m² · auto-rénovation',
    texte: 'Un coin nuit sur estrade, une cloison vitrée verte, des rangements partout. Le propriétaire a fait les travaux avec ses proches.',
    dl: [['Ma mission', 'Visite avant achat, conception, suivi ponctuel'], ['Honoraires', '4\u00A0500\u00A0€'], ['Travaux', '20\u00A0000\u00A0€']],
    resume: 'Visite avant achat, conception, suivi ponctuel. 4\u00A0500\u00A0€ d’honoraires, 20\u00A0000\u00A0€ de travaux.',
  },
  nuitPrat: {
    image: 'nuit-prat-marseille-chambre-3d',
    alt: 'Vue 3D de la future chambre de Nuit Prat, à Marseille 8e',
    kk: 'Marseille 8e · 27\u00A0m² · chantier en cours',
    texte: 'Un bureau généreux, un coin nuit compact et un dressing, dans un appartement confié à une entreprise.',
    dl: [['Ma mission', 'Mission complète, du relevé au suivi de chantier']],
    resume: 'Mission complète, du relevé au suivi de chantier.',
  },
  houseVt: {
    image: 'house-vt-aix-collage-ambiance',
    alt: 'Collage d’ambiance de House V.T., à Aix-en-Provence',
    kk: 'Aix-en-Provence · 7\u00A0m² · auto-rénovation',
    texte: 'Cinq scénarios en 3D pour éclaircir un coin sombre, gagner des rangements et garder l’esprit méditerranéen de la maison.',
    dl: [['Ma mission', 'Visite avec relevé, cinq scénarios en 3D'], ['Honoraires', '400\u00A0€'], ['Travaux', '1\u00A0100\u00A0€']],
    resume: 'Visite avec relevé, cinq scénarios en 3D. 400\u00A0€ d’honoraires, 1\u00A0100\u00A0€ de travaux.',
  },
  garbin: {
    image: 'le-garbin-calas-scenario-c-3d',
    alt: 'Vue 3D du dressing Le Garbin, à Calas\u00A0: une armoire en bois toute hauteur',
    kk: 'Calas · 3\u00A0m² · visite conseil',
    texte: 'Une question précise, au milieu d’une rénovation complète\u00A0: que faire d’un placard qui donne sur le couloir\u00A0?',
    dl: [['Ma mission', 'Visite, relevé, trois scénarios en 3D'], ['Honoraires', '300\u00A0€']],
    resume: 'Visite, relevé, trois scénarios en 3D. 300\u00A0€ d’honoraires.',
  },
}

const props = withDefaults(defineProps<{
  projet: ProjetKey
  /** fiche large (.selb) ou carte (.seoprj) */
  variant?: 'fiche' | 'carte'
  /** fiche : photo à droite */
  rev?: boolean
}>(), { variant: 'fiche', rev: false })
const p = computed(() => PROJETS[props.projet])
const titre = computed(() => projetData(props.projet).carte.titre)
const details = computed(() => p.value.dl.map(([terme, valeur]) => ({ terme, valeur })))
</script>

<template>
  <ProjetCarte
    v-if="variant === 'fiche'"
    :to="path(projet)"
    :image="p.image"
    :alt="p.alt"
    :kicker="p.kk"
    :titre="titre"
    :description="p.texte"
    :details="details"
    :rev="rev"
  />
  <NuxtLink v-else class="carte" :to="path(projet)"><SiteImg :name="p.image" :alt="p.alt" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 310px" /><span class="kk">{{ p.kk }}</span><span class="pt">{{ titre[0] }}<em>{{ titre[1] }}</em></span><span class="pd">{{ p.resume }}</span></NuxtLink>
</template>

<style scoped>
/* carte : les attributs width/height de l'image ne doivent pas écraser l'aspect-ratio de .seoprj img */
.carte :deep(img){height:auto}
</style>
