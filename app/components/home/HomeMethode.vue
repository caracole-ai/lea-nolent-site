<script setup lang="ts">
// « Comment je vous accompagne » de l'accueil : l'escalier, cinq marches qui montent, en coupe.
// Mobile : les marches descendent vers la droite (.m3m de la maquette C-Pervenche-Mobile), sans bouton dans l'en-tête.
// Styles globaux : maquette/09-formules.css (.m3), responsive/home.css.
const ETAPES = [
  { no: '01', titre: 'Analyser', texte: 'On pose le cadre\u00A0: projet, logement, budget.', livrable: 'Fiche de cadrage et travaux classés par priorité.' },
  { no: '02', titre: 'Concevoir', texte: 'La bonne solution, avant d’acheter ou de démolir.', livrable: 'Dossier de conception, à la mesure du projet.' },
  { no: '03', titre: 'Préparer', texte: 'Anticiper pour éviter les erreurs coûteuses.', livrable: 'Planning, liste d’achats, caractéristiques techniques.' },
  { no: '04', titre: 'Réaliser', texte: 'Faire, apprendre, demander de l’aide au bon moment.', livrable: 'Compte rendu après chaque visite.' },
  { no: '05', titre: 'Finaliser', texte: 'Vérifier, et être fier du résultat.', livrable: 'Bilan du projet et recommandations pour la suite.' },
] as const
</script>

<template>
  <section id="methode" class="methode">
    <div class="me-in">
      <div class="me-head">
        <h2 class="ttl me-h2"><span class="u">Comment</span> je vous accompagne dans votre auto-rénovation&nbsp;?</h2>
        <div class="me-side">
          <p class="me-p">Cinq étapes, un livrable concret à chacune.</p>
          <a class="cta me-cta only-d" href="#contact">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></a>
        </div>
      </div>
      <ol class="m3">
        <li v-for="e in ETAPES" :key="e.no">
          <span class="no" aria-hidden="true">{{ e.no }}</span>
          <h3 class="ttl">{{ e.titre }}</h3>
          <p class="pr">{{ e.texte }}</p>
          <p class="lv"><span class="lk">Livrable</span>{{ e.livrable }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* ---- desktop (maquette 1440 px) */
.methode{position:relative;background:#F4EEE6;padding:110px 32px}
.me-in{max-width:1320px;margin:0 auto;display:flex;flex-direction:column;gap:72px}
.me-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:28px 64px}
.me-h2{margin:0;max-width:760px;font-size:64px;line-height:.98}
.me-side{display:flex;flex-direction:column;align-items:flex-start;gap:18px;max-width:340px}
.me-p{margin:0}
/* la maquette 1440 px ne met pas ce bouton en flex : la flèche suit le texte après une espace */
.me-cta{display:block;padding:15px 24px;border-radius:999px;font-weight:600}

/* ---- grand écran (maquette 1920 px) */
@media (min-width:1680px){
  .me-h2{font-size:76px}
}

/* ---- mobile (maquette 390 px) */
@media (max-width:760px){
  .methode{padding:64px 20px 56px}
  .me-in{gap:30px}
  .me-head{flex-direction:column;flex-wrap:nowrap;align-items:stretch;gap:16px}
  .me-h2{max-width:none;font-size:38px;line-height:1}
  .me-side{max-width:none}
  .me-p{font-size:16px}
}
</style>
