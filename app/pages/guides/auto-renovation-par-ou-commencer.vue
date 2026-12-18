<script setup lang="ts">
// Guide « Auto-rénovation : par où commencer ? » (maquette Page-Guide-AutoRenovation).
// En-tête, sources et JSON-LD Article : app/data/guides.ts ; date « Mis à jour le » et dateModified : PAGES.guideAuto.updated.
import { GUIDES } from '~/data/guides'
import { path } from '~/data/pages'
import { PAGES, type PageKey } from '~/data/pages'
import images from '~/data/images.json'

const guide = GUIDES.guideAuto
const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Guides', page: 'guides' }, { label: guide.titreCourt, page: 'guideAuto' }] satisfies { label: string, page: PageKey }[]
const abs = useSiteUrl()
const home = abs('/')
usePageSeo('guideAuto', {
  type: 'article',
  breadcrumb: crumb,
  image: guide.image,
  jsonld: [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': guide.titre,
    'description': PAGES.guideAuto.description,
    'inLanguage': 'fr-FR',
    'datePublished': guide.datePublished,
    'dateModified': PAGES.guideAuto.updated,
    'author': { '@id': `${home}#lea` },
    'publisher': { '@id': `${home}#entreprise` },
    'mainEntityOfPage': { '@type': 'WebPage', '@id': abs(PAGES.guideAuto.path) },
    'image': abs(images[guide.image].src),
    'citation': guide.sources.map(s => s.href),
  }],
})

const toc = [
  { id: 'etat', label: 'Que vérifier avant de commencer\u00A0?' },
  { id: 'soi-meme', label: 'Que peut-on faire soi-même\u00A0?' },
  { id: 'ordre', label: 'Dans quel ordre faire les travaux\u00A0?' },
  { id: 'demarches', label: 'Quelles autorisations demander\u00A0?' },
  { id: 'revente', label: 'Et si je revends\u00A0?' },
  { id: 'exemple', label: 'Un exemple\u00A0: 33\u00A0m² à Marseille' },
]
const alire: { label: string, page: PageKey }[] = [
  { label: 'Architecte rénovation', page: 'seoRenovation' },
  { label: 'Architecte à Marseille', page: 'seoMarseille' },
  { label: GUIDES.guidePrix.titre, page: 'guidePrix' },
]
</script>

<template>
  <main id="contenu" class="guide">
    <GuideHeader :crumb="crumb" eyebrow="Guide" :image="guide.image" :alt="guide.alt">
      <template #title>Auto-rénovation&nbsp;: <br><span class="u">par où commencer</span>&nbsp;?</template>
      <GuideByline guide="guideAuto" />
    </GuideHeader>
    <GuideArticle guide="guideAuto" :toc="toc" cta="Vous rénovez vous-même&nbsp;? Je vous guide." :alire="alire">
<div class="bref"><span class="k">En bref</span> <p>Commencez par un état des lieux et un plan, pas par la démolition. Décidez ce que vous faites et ce que vous confiez, vérifiez les autorisations, puis suivez l’ordre des travaux. Gardez 10 à 15&nbsp;% du budget pour les imprévus.</p></div>
<h2 id="etat">Que vérifier avant de commencer&nbsp;?</h2>
<p>Structure, humidité, électricité, plomberie, isolation&nbsp;: ce qui doit être repris fixe le budget et l’ordre des travaux. Le choix de la cuisine vient après.</p>
<h2 id="soi-meme">Que peut-on faire soi-même&nbsp;?</h2>
<div class="tscroll"><table><thead><tr><th>À votre portée</th><th>À confier ou à faire vérifier</th></tr></thead><tbody><tr><td>Dépose des revêtements, cloisons non porteuses</td><td>Mur porteur, ouverture dans la structure</td></tr><tr><td>Peinture, enduits, sols, faïence</td><td>Gaz, tableau électrique</td></tr><tr><td>Cuisine, rangements, menuiseries intérieures</td><td>Toiture, façade, travaux en hauteur</td></tr></tbody></table></div>
<h2 id="ordre">Dans quel ordre faire les travaux&nbsp;?</h2>
<ol><li>Démolition et évacuation</li><li>Gros œuvre et ouvertures</li><li>Réseaux&nbsp;: électricité, plomberie, ventilation</li><li>Isolation et cloisons</li><li>Enduits et sols</li><li>Menuiseries et cuisine</li><li>Peinture et finitions</li></ol>
<h2 id="demarches">Quelles autorisations demander&nbsp;?</h2>
<ul><li><strong>En mairie</strong>&nbsp;: une déclaration préalable ou un permis pour la façade, les fenêtres, une extension ou un garage de plus de 5&nbsp;m² transformé en pièce.</li><li><strong>En copropriété</strong>&nbsp;: un vote en assemblée générale pour un mur porteur, des fenêtres ou une climatisation.</li><li><strong>Pour l’électricité</strong>&nbsp;: si l’installation est entièrement refaite, une attestation du Consuel peut être exigée avant la remise sous tension.</li></ul>
<h2 id="revente">Et si je revends&nbsp;?</h2>
<p>Pendant dix ans, vous répondez des travaux faits vous-même comme un constructeur, garantie décennale comprise. Gardez les factures, les plans et des photos de chaque étape.</p>
<h2 id="exemple">Un exemple&nbsp;: 33&nbsp;m² à Marseille</h2>
<p>Pour le <NuxtLink :to="path('studio33')">Studio 33</NuxtLink>, le propriétaire a fait les travaux avec ses proches, et appelé un maçon, un plombier, un menuisier et un électricien quand il le fallait. Budget&nbsp;: 20&nbsp;000&nbsp;€ de travaux et 4&nbsp;500&nbsp;€ pour mon accompagnement, de la visite avant achat au suivi du chantier.</p><p>Votre projet est plus simple&nbsp;? Un <NuxtLink :to="path('prestaWorkshop')">workshop</NuxtLink> ou quelques <NuxtLink :to="path('prestaChantier')">visites de chantier</NuxtLink> suffisent.</p>
    </GuideArticle>
    <PreFooter />
  </main>
</template>
