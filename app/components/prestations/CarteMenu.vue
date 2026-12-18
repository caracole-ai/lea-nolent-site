<script setup lang="ts">
// La carte des prix (« Le détail, à la carte ») : groupes, lignes pointillées, prix.
// Accueil et pages locales. Sur mobile, les intitulés courts de la maquette mobile.
// Styles : maquette/12-carte.css, responsive/base.css.
import { CARTE, type Prix } from '~/data/prestations'
import { path } from '~/data/pages'

const euros = (n: number) => `${n}\u00A0€`
const sansPrix = (p: Prix) => p.montant === undefined
</script>

<template>
  <div class="menu">
    <div v-for="g in CARTE" :key="g.titre" class="grp">
      <p class="gh"><span class="only-d">{{ g.titre }}</span><span class="only-m">{{ g.titreMobile }}</span></p>
      <NuxtLink v-for="l in g.lignes" :key="l.page" class="it" :to="path(l.page)">
        <span class="l">
          <span class="n">
            <span class="only-d">{{ l.nom[0] }} <span class="u">{{ l.nom[1] }}</span></span>
            <span class="only-m">{{ l.nomMobile[0] }} <span class="u">{{ l.nomMobile[1] }}</span></span>
          </span>
          <span class="dots" aria-hidden="true" />
          <span v-if="sansPrix(l.prix)" class="p">sur devis</span>
          <span v-else class="p"><small v-if="l.prix.des">dès</small> {{ euros(l.prix.montant!) }}<small v-if="l.prix.unite" class="unit"> / {{ l.prix.unite }}</small></span>
        </span>
        <span class="ds"><span class="only-d">{{ l.description }}</span><span class="only-m">{{ l.descriptionMobile }}</span></span>
      </NuxtLink>
    </div>
  </div>
</template>
