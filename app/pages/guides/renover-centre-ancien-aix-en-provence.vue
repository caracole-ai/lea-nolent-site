<script setup lang="ts">
// Guide « Rénover dans le centre ancien d’Aix-en-Provence » (maquette Page-Guide-Aix-CentreAncien).
// En-tête, sources et JSON-LD Article : app/data/guides.ts ; date « Mis à jour le » et dateModified : PAGES.guideAix.updated.
import { GUIDES } from '~/data/guides'
import { path } from '~/data/pages'
import { PAGES, type PageKey } from '~/data/pages'
import images from '~/data/images.json'

const guide = GUIDES.guideAix
const crumb = [{ label: 'Accueil', page: 'home' }, { label: 'Guides', page: 'guides' }, { label: guide.titreCourt, page: 'guideAix' }] satisfies { label: string, page: PageKey }[]
const abs = useSiteUrl()
const home = abs('/')
usePageSeo('guideAix', {
  type: 'article',
  breadcrumb: crumb,
  image: guide.image,
  jsonld: [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': guide.titre,
    'description': PAGES.guideAix.description,
    'inLanguage': 'fr-FR',
    'datePublished': guide.datePublished,
    'dateModified': PAGES.guideAix.updated,
    'author': { '@id': `${home}#lea` },
    'publisher': { '@id': `${home}#entreprise` },
    'mainEntityOfPage': { '@type': 'WebPage', '@id': abs(PAGES.guideAix.path) },
    'image': abs(images[guide.image].src),
    'citation': guide.sources.map(s => s.href),
  }],
})

const toc = [
  { id: 'travaux', label: 'Quels travaux demandent une autorisation\u00A0?' },
  { id: 'fenetres', label: 'Quelles fenêtres sont acceptées\u00A0?' },
  { id: 'demarches', label: 'Quelles démarches, dans quel ordre\u00A0?' },
  { id: 'refus', label: 'Et si l’Architecte des Bâtiments de France refuse\u00A0?' },
  { id: 'erreurs', label: 'Quelles erreurs éviter\u00A0?' },
  { id: 'aide', label: 'Comment je vous aide' },
]
const alire: { label: string, page: PageKey }[] = [
  { label: 'Architecte à Aix-en-Provence', page: 'seoAix' },
  { label: GUIDES.guidePrix.titre, page: 'guidePrix' },
]
</script>

<template>
  <main id="contenu" class="guide">
    <GuideHeader :crumb="crumb" eyebrow="Guide" :image="guide.image" :alt="guide.alt">
      <template #title>Rénover dans le centre ancien <br><span class="u">d’Aix-en-Provence</span></template>
      <GuideByline guide="guideAix" />
    </GuideHeader>
    <GuideArticle guide="guideAix" :toc="toc" cta="Un projet dans le centre ancien&nbsp;? Parlons-en." :alire="alire">
<div class="bref"><span class="k">En bref</span> <p>Le centre historique d’Aix est un site patrimonial remarquable. Changer une fenêtre, un volet ou une teinte de façade demande une déclaration préalable et l’accord de l’Architecte des Bâtiments de France. Comptez deux mois une fois le dossier complet. Les fenêtres en PVC y sont proscrites.</p></div>
<h2 id="travaux">Quels travaux demandent une autorisation&nbsp;?</h2>
<ul><li><strong>Fenêtres et volets</strong>&nbsp;: tout remplacement.</li><li><strong>Façade</strong>&nbsp;: ravalement, changement de teinte.</li><li><strong>Toiture</strong>&nbsp;: tuiles, fenêtre de toit, terrasse.</li><li><strong>Équipements visibles</strong>&nbsp;: climatisation, antenne, conduit.</li><li><strong>Intérieur</strong>&nbsp;: les éléments protégés par le plan de sauvegarde, comme un escalier, une cheminée ou un décor ancien. Vérifiez avant de démolir.</li></ul><p>Une cuisine, une salle de bains ou des peintures n’en demandent pas en général, si rien n’est protégé et si la façade ne change pas.</p>
<h2 id="fenetres">Quelles fenêtres sont acceptées&nbsp;?</h2>
<p>Le plan de sauvegarde demande de conserver et de restaurer les menuiseries anciennes d’origine. Il proscrit le PVC et les coffres de volets roulants apparents.</p><p>S’il faut remplacer, le bois est le matériau le plus adapté au bâti ancien&nbsp;: il permet de reprendre les proportions, les profils et le découpage des vitrages. Des joints neufs, un survitrage ou une double fenêtre intérieure suffisent parfois à améliorer le confort.</p>
<h2 id="demarches">Quelles démarches, dans quel ordre&nbsp;?</h2>
<ol><li>Consultez les règles de votre adresse sur le <a href="https://www.geoportail-urbanisme.gouv.fr/" rel="noopener">Géoportail de l’urbanisme</a> ou au service urbanisme de la mairie.</li><li>En copropriété, faites voter les travaux extérieurs en assemblée générale.</li><li>Préparez le projet&nbsp;: relevé, matériaux, teintes, photos.</li><li>Déposez la déclaration préalable en mairie, qui consulte l’Architecte des Bâtiments de France.</li><li>Attendez l’accord&nbsp;: deux mois pour une déclaration préalable, trois pour le permis de construire d’une maison.</li><li>Affichez l’autorisation sur place, puis lancez les travaux.</li></ol>
<h2 id="refus">Et si l’Architecte des Bâtiments de France refuse&nbsp;?</h2>
<p>Son accord s’impose à la mairie. Il peut être assorti de prescriptions&nbsp;: un matériau, une teinte, un dessin. En cas de refus, vous avez deux mois pour saisir le préfet de région. Le plus simple reste de concevoir un projet compatible dès le départ.</p>
<h2 id="erreurs">Quelles erreurs éviter&nbsp;?</h2>
<ul><li>Commander les menuiseries avant d’avoir l’accord.</li><li>Commencer sans autorisation&nbsp;: la mairie peut constater l’infraction et engager une procédure.</li><li>Prévoir un chantier immédiat. Entre le dossier, l’accord et la fabrication des menuiseries, comptez plusieurs mois.</li></ul>
<h2 id="aide">Comment je vous aide</h2>
<p>Je vérifie la faisabilité, je conçois le projet et je <NuxtLink :to="path('prestaDepots')">dépose le dossier</NuxtLink> à votre place, sur devis. Vous hésitez à acheter dans le centre&nbsp;? La <NuxtLink :to="path('prestaVisite')">visite avant achat</NuxtLink> commence à 150&nbsp;€.</p>
    </GuideArticle>
    <PreFooter />
  </main>
</template>
