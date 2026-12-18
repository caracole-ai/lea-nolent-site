<script setup lang="ts">
// « Pour travailler ensemble : 2 formules, selon vos besoins » — accueil, Qui suis-je, pages locales.
// Desktop : une barre pleine largeur en deux moitiés, une fourche descend vers les pastilles 1 et 2 ;
// chaque formule tient dans un cadre, du bord du layout jusqu'au « ou » central.
// Mobile : les deux moitiés empilées, un trait vertical, une pastille en tête de chaque formule,
// le rond « ou » à la jonction (maquette C-Pervenche-Mobile).
// Styles : maquette/09-formules.css, responsive/base.css.
const props = withDefaults(defineProps<{
  /** cible des « Découvrir » : la section prestations de la page (accueil) ou la page Prestations */
  to?: string
}>(), {
  to: '#prestations',
})
const isAnchor = computed(() => props.to.startsWith('#'))
const NuxtLink = resolveComponent('NuxtLink')
const FORMULES = [
  {
    kicker: 'Vous faites, je vous guide',
    titre: ['Mettre la main', 'à la patte'],
    texte: 'Vous réalisez vous-même les travaux à votre portée, je vous accompagne à chaque étape.',
  },
  {
    kicker: 'Je m’occupe de l’essentiel',
    titre: ['Clé', 'en main'],
    texte: 'Je conçois votre projet et je suis les entreprises sur le chantier, jusqu’à la remise des clés.',
  },
] as const
</script>

<template>
  <section id="formules" aria-labelledby="formules-titre">
    <div class="fhead">
      <p class="fkick">Pour travailler ensemble</p>
      <h2 id="formules-titre" class="ttl"><span class="n2">2</span> <span class="ft2"><span>formules,</span> <span class="u u--fonce">selon vos besoins</span></span></h2>
      <div class="fork" aria-hidden="true"><i class="st" /><i class="br" /><i class="lg a" /><i class="lg b" /><i class="dm" /><span class="mk a">1</span><span class="mk b">2</span></div>
      <span class="stem" aria-hidden="true" />
    </div>
    <div class="fsplit">
      <component
        :is="isAnchor ? 'a' : NuxtLink"
        v-for="(f, i) in FORMULES"
        :key="f.kicker"
        class="fhalf"
        :class="i === 0 ? 'fa' : 'fb'"
        v-bind="isAnchor ? { href: props.to } : { to: props.to }"
      >
        <span v-if="i === 1" class="ou-m" aria-hidden="true"><span>ou</span></span>
        <span class="mk-m" aria-hidden="true">{{ i + 1 }}</span>
        <span class="fno">{{ f.kicker }}</span>
        <span class="ttl ft">{{ f.titre[0] }} <span class="u">{{ f.titre[1] }}</span></span>
        <span class="fd">{{ f.texte }}</span>
        <span class="fgo">Découvrir <i aria-hidden="true" /></span>
      </component>
      <span class="ou" aria-hidden="true"><span>ou</span></span>
    </div>
  </section>
</template>

<style scoped>
/* éléments propres au mobile, masqués au-dessus de 760 px */
.stem,.mk-m,.ou-m{display:none}
</style>
