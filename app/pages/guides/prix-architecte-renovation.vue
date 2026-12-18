<script setup lang="ts">
// Guide « Combien coûte un architecte pour une rénovation ? » (maquette Page-Guide-Prix-Architecte).
// En-tête, sources et JSON-LD Article : app/data/guides.ts ; date « Mis à jour le » et dateModified : PAGES.guidePrix.updated.
import { GUIDES } from '~/data/guides'
import { path } from '~/data/pages'
import { PAGES, type PageKey } from '~/data/pages'
import images from '~/data/images.json'

const guide = GUIDES.guidePrix
const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Guides', page: 'guides' }, { label: guide.titreCourt, page: 'guidePrix' }] satisfies { label: string, page: PageKey }[]
const abs = useSiteUrl()
const home = abs('/')
usePageSeo('guidePrix', {
  type: 'article',
  breadcrumb: crumb,
  image: guide.image,
  jsonld: [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': guide.titre,
    'description': PAGES.guidePrix.description,
    'inLanguage': 'fr-FR',
    'datePublished': guide.datePublished,
    'dateModified': PAGES.guidePrix.updated,
    'author': { '@id': `${home}#lea` },
    'publisher': { '@id': `${home}#entreprise` },
    'mainEntityOfPage': { '@type': 'WebPage', '@id': abs(PAGES.guidePrix.path) },
    'image': abs(images[guide.image].src),
    'citation': guide.sources.map(s => s.href),
  }],
})

const toc = [
  { id: 'modes', label: 'Comment un architecte se fait-il payer\u00A0?' },
  { id: 'exemples', label: 'Trois exemples réels' },
  { id: 'tarifs', label: 'Mes tarifs en 2026' },
  { id: 'obligatoire', label: 'Un architecte est-il obligatoire\u00A0?' },
  { id: 'economiser', label: 'Comment payer moins\u00A0?' },
]
const alire: { label: string, page: PageKey }[] = [
  { label: 'Architecte rénovation', page: 'seoRenovation' },
  { label: GUIDES.guideAuto.titre, page: 'guideAuto' },
]
</script>

<template>
  <main id="contenu" class="guide">
    <GuideHeader :crumb="crumb" eyebrow="Guide" :image="guide.image" :alt="guide.alt">
      <template #title>Combien coûte un architecte <br><span class="u">pour une rénovation</span>&nbsp;?</template>
      <GuideByline guide="guidePrix" />
    </GuideHeader>
    <GuideArticle guide="guidePrix" :toc="toc" cta="Un devis gratuit, adapté à votre projet." :alire="alire">
<div class="bref"><span class="k">En bref</span> <p>Pour une mission complète, comptez souvent 8 à 15&nbsp;% du montant des travaux. Pour un besoin ponctuel, une architecte peut intervenir à la carte&nbsp;: chez moi, dès 150&nbsp;€ la visite et 700&nbsp;€ le dossier de conception. Elle n’est obligatoire que pour un permis de construire au-delà de 150&nbsp;m².</p></div>
<h2 id="modes">Comment un architecte se fait-il payer&nbsp;?</h2>
<div class="tscroll"><table><thead><tr><th>Mode</th><th>Principe</th><th>Pour quel projet</th></tr></thead><tbody><tr><td>Pourcentage</td><td>Environ 8 à 15&nbsp;% des travaux, de la conception à la fin du chantier</td><td>Rénovation lourde confiée à des entreprises</td></tr><tr><td>Forfait</td><td>Un prix fixé à l’avance pour une mission définie</td><td>Projet bien cadré</td></tr><tr><td>À la carte</td><td>Vous payez seulement les étapes utiles</td><td>Auto-rénovation, petit budget, besoin ponctuel</td></tr></tbody></table></div><p class="note">Les honoraires d’architecte sont libres&nbsp;: ces pourcentages sont des ordres de grandeur, plus élevés sur les petits chantiers.</p>
<h2 id="exemples">Trois exemples réels</h2>
<div class="tscroll"><table><thead><tr><th>Projet</th><th>Ma mission</th><th>Honoraires</th><th>Travaux</th></tr></thead><tbody><tr><td><NuxtLink :to="path('studio33')">Studio 33</NuxtLink><br>Marseille, 33&nbsp;m²</td><td>Visite avant achat, conception, suivi ponctuel du chantier</td><td>4&nbsp;500&nbsp;€</td><td>20&nbsp;000&nbsp;€</td></tr><tr><td><NuxtLink :to="path('houseVt')">House V.T.</NuxtLink><br>Aix-en-Provence, 7&nbsp;m²</td><td>Visite avec relevé, cinq scénarios en 3D, un aller-retour</td><td>400&nbsp;€</td><td>1&nbsp;100&nbsp;€</td></tr><tr><td><NuxtLink :to="path('garbin')">Le Garbin</NuxtLink><br>Calas, 3&nbsp;m²</td><td>Visite, relevé, trois scénarios en 3D</td><td>300&nbsp;€</td><td>Non communiqué</td></tr></tbody></table></div><p>Sur un petit projet, le pourcentage ne veut pas dire grand-chose&nbsp;: c’est le temps passé qui compte, pas la surface.</p>
<h2 id="tarifs">Mes tarifs en 2026</h2>
<div class="pbcard"><CarteMenu /><div class="foot"><p>Chaque prestation se réserve seule ou se combine. Le devis est gratuit.</p></div></div>
<h2 id="obligatoire">Un architecte est-il obligatoire&nbsp;?</h2>
<p>Oui pour un permis de construire, quand la surface de plancher dépasse 150&nbsp;m². Jamais pour une déclaration préalable, ni pour des travaux intérieurs sans autorisation.</p>
<h2 id="economiser">Comment payer moins&nbsp;?</h2>
<ul><li>Arrivez avec des photos, les plans existants et un budget.</li><li>Faites vous-même ce qui est à votre portée, et gardez l’architecte pour les étapes clés.</li><li>Consultez avant d’acheter ou de commander&nbsp;: une erreur évitée coûte moins cher qu’une reprise.</li></ul>
    </GuideArticle>
    <PreFooter />
  </main>
</template>
