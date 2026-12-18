<script setup lang="ts">
// Mentions légales — maquette Page-MentionsLegales. Les mentions entre crochets ([à compléter]…) sont
// voulues : bloquant de mise en ligne suivi dans HANDOFF-SEO.md §1.2. Coordonnées depuis SITE ;
// adresse limitée au code postal et à la ville (HANDOFF-SEO.md §3.1).
import { SITE } from '~/data/site'
import type { Crumb } from '~/composables/usePageSeo'

const crumb: Crumb[] = [{ label: 'Accueil', page: 'home' }, { label: 'Mentions légales', page: 'mentions' }]
usePageSeo('mentions', { breadcrumb: crumb })

const SOMMAIRE = [
  { id: 'ml-editeur', label: 'Éditeur du site' },
  { id: 'ml-publication', label: 'Directrice de la publication' },
  { id: 'ml-hebergement', label: 'Hébergement' },
  { id: 'ml-propriete', label: 'Propriété intellectuelle' },
  { id: 'ml-donnees', label: 'Données personnelles' },
  { id: 'ml-cookies', label: 'Cookies' },
  { id: 'ml-credits', label: 'Crédits' },
] as const
</script>

<template>
  <main id="contenu" class="p-mentions">
    <section class="hero">
      <div class="blob slow hero-blob" aria-hidden="true" />
      <div class="wrap hero-grid">
        <div class="hero-text">
          <PageCrumb :items="crumb" />
          <p class="eyeb">Informations légales</p>
          <h1 class="ttl hero-title">Mentions <span class="u">légales</span></h1>
          <p class="lead">Les informations sur l’éditeur du site, son hébergement et l’utilisation de vos données. Les mentions surlignées <span class="todo">[à compléter]</span> restent à fournir.</p>
        </div>
      </div>
    </section>

    <section class="mentions">
      <div class="wrap legal">
        <nav class="toc" aria-label="Sommaire">
          <a v-for="s in SOMMAIRE" :key="s.id" :href="`#${s.id}`">{{ s.label }}</a>
        </nav>
        <div>
          <section id="ml-editeur"><h2>{{ SOMMAIRE[0].label }}</h2>
            <p>Le site est édité par <strong>Léa Nolent</strong>, architecte inscrite à l’Ordre des architectes de la région Provence-Alpes-Côte d’Azur sous le numéro <span class="todo">[à compléter]</span>.</p>
            <p>Adresse&nbsp;: {{ SITE.address.postalCode }} {{ SITE.address.locality }}<br>Téléphone&nbsp;: {{ SITE.phone.display }}<br>E-mail&nbsp;: {{ SITE.email.address }}</p>
            <p>Forme juridique&nbsp;: <span class="todo">[à compléter]</span> · SIRET&nbsp;: <span class="todo">[à compléter]</span> · TVA intracommunautaire&nbsp;: <span class="todo">[à compléter]</span></p>
            <p>Assurance professionnelle&nbsp;: <span class="todo">[assureur et n° de contrat]</span></p>
          </section>
          <section id="ml-publication"><h2>{{ SOMMAIRE[1].label }}</h2>
            <p>Léa Nolent.</p>
          </section>
          <section id="ml-hebergement"><h2>{{ SOMMAIRE[2].label }}</h2>
            <p>Le site est hébergé par <span class="todo">[nom de l’hébergeur]</span>, <span class="todo">[adresse]</span>, <span class="todo">[téléphone]</span>.</p>
          </section>
          <section id="ml-propriete"><h2>{{ SOMMAIRE[3].label }}</h2>
            <p>L’ensemble des contenus du site (textes, photographies, plans, vues 3D, logo) est la propriété de Léa Nolent ou de ses clients, sauf mention contraire. Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.</p>
          </section>
          <section id="ml-donnees"><h2>{{ SOMMAIRE[4].label }}</h2>
            <p>Les informations envoyées par le formulaire de contact (nom, adresse mail, téléphone, ville, message) servent uniquement à répondre à votre demande et à vous recontacter au sujet de votre projet. Elles ne sont jamais transmises à des tiers.</p>
            <p>Pour réserver un rendez-vous en ligne, ces mêmes informations et le créneau choisi passent par cal.com, le service de réservation, qui les inscrit dans l’agenda Google de Léa Nolent et vous envoie la confirmation. cal.com et Google agissent comme sous-traitants et peuvent traiter ces données hors de l’Union européenne <span class="todo">[à valider]</span>. Le site lui-même n’en garde aucune copie.</p>
            <p>Conformément au règlement général sur la protection des données (RGPD), vous pouvez accéder à vos données, les rectifier ou demander leur suppression en écrivant à {{ SITE.email.address }}. Durée de conservation&nbsp;: <span class="todo">[à préciser]</span>.</p>
          </section>
          <section id="ml-cookies"><h2>{{ SOMMAIRE[5].label }}</h2>
            <p>Le site n’utilise <span class="todo">[à confirmer]</span> que des cookies nécessaires à son fonctionnement. Si des outils de mesure d’audience sont ajoutés, un bandeau vous permettra de les accepter ou de les refuser.</p>
          </section>
          <section id="ml-credits"><h2>{{ SOMMAIRE[6].label }}</h2>
            <p>Photographies et vues 3D&nbsp;: Léa Nolent Architecture <span class="todo">[à compléter si d’autres auteurs]</span>.<br>Conception du site&nbsp;: <span class="todo">[à compléter]</span>.</p>
          </section>
          <p class="maj">Dernière mise à jour&nbsp;: <span class="todo">[date]</span></p>
        </div>
      </div>
    </section>

    <PreFooter />
  </main>
</template>

<style scoped>
/* styles en ligne de la maquette Page-MentionsLegales, mêmes valeurs */
.hero{position:relative;overflow:hidden;padding:48px 32px 104px}
.hero-blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.hero-grid{display:grid;grid-template-columns:1fr;gap:72px;align-items:center}
.hero-text{display:flex;flex-direction:column;gap:26px}
.hero-title{margin:0;font-size:76px;line-height:.98}

.mentions{position:relative;padding:0 32px 120px}
.maj{margin:0;font-size:14px;opacity:.6}

/* ===== tablette ≤ 1100 px */
@media (max-width:1100px){
  .hero-title{font-size:64px}
}

/* ===== mobile ≤ 760 px */
@media (max-width:760px){
  .hero{padding:28px 20px 48px}
  .hero-text{gap:20px}
  .hero-title{font-size:44px;line-height:1}
  .mentions{padding:0 20px 64px}
}
</style>
