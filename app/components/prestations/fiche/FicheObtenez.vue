<script setup lang="ts">
// « Ce que vous obtenez » d'une fiche : la liste des livrables et le « Bon à savoir » à gauche,
// le panneau du tarif à droite, avec le lien vers le guide des prix (HANDOFF-SEO.md §5).
import { ligneCarte, type Fiche } from '~/data/fiches'
import { path } from '~/data/pages'

const props = defineProps<{ fiche: Fiche }>()
const carte = computed(() => ligneCarte(props.fiche.page))
</script>

<template>
  <section class="ob">
    <div class="wrap ob-box">
      <div class="ob-main">
        <p class="eyeb">Ce que vous obtenez</p>
        <h2 class="ttl ob-title">Concrètement, <span class="u">vous repartez avec</span>&nbsp;:</h2>
        <ul class="ck">
          <li v-for="o in fiche.obtenu" :key="o"><AppIcon name="check" :size="22" :stroke-width="2.2" /><span>{{ o }}</span></li>
        </ul>
        <p class="ob-note"><strong>Bon à savoir&nbsp;:</strong> {{ fiche.bonASavoir }}</p>
      </div>
      <div class="ob-tarif">
        <div class="ob-glow" aria-hidden="true" />
        <span class="ob-k">Tarif</span>
        <FichePrix class="price ob-prix" :prix="carte.ligne.prix" />
        <p class="ob-p">Devis gratuit après le rendez-vous découverte. Chaque prestation se réserve seule ou se combine.</p>
        <NuxtLink class="cta light ob-cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink>
        <NuxtLink class="lnk ob-lnk" :to="path('contact')">Demandez un devis gratuit</NuxtLink>
        <NuxtLink class="ob-guide" :to="path('guidePrix')">Combien coûte un architecte pour une rénovation&nbsp;?</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ob{position:relative;padding:0 32px 110px}
.ob-box{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:0;border-radius:40px;overflow:hidden;background:#FBF7F2;box-shadow:0 24px 60px rgba(74,54,46,.08)}
.ob-main{padding:64px 64px 56px;display:flex;flex-direction:column;gap:24px}
.ob-title{margin:0;font-size:48px;line-height:1}
.ob-note{margin:8px 0 0;padding:18px 22px;border-radius:20px;background:#EADFD2;font-size:15.5px}
.ob-tarif{position:relative;background:#3A2A22;color:#F4EEE6;padding:64px 56px;display:flex;flex-direction:column;justify-content:center;gap:20px;overflow:hidden;isolation:isolate}
.ob-glow{position:absolute;z-index:-1;width:520px;height:520px;right:-200px;top:-220px;border-radius:50%;background:radial-gradient(circle,rgba(134,166,234,.28),rgba(134,166,234,0) 65%)}
.ob-k{font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.ob-prix{font-size:64px}
.ob-p{margin:0;font-size:16px;opacity:.85}
.ob-cta{align-self:flex-start;margin-top:8px;padding:17px 28px;border-radius:999px;font-weight:600}
/* le style en ligne de la maquette gardait le lien clair, survol compris */
.ob-lnk,.ob-lnk:hover{align-self:flex-start;color:#F4EEE6}
/* ajout SEO (lien vers le guide des prix), absent de la maquette : discret, sous les deux appels à l'action.
   La marge négative (sa hauteur + l'écart de 20 px) le sort du centrage vertical : le bloc du tarif
   reste placé comme dans la maquette, le lien se loge dans le padding bas (64 px) du panneau. */
.ob-guide{align-self:flex-start;margin-bottom:-42px;color:#F4EEE6;font-size:14px;line-height:22px;opacity:.75;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em;transition:opacity .25s}
.ob-guide:hover{color:#F4EEE6;opacity:1}

@media (max-width:760px){
  .ob{padding:0 20px 56px}
  .ob-box{grid-template-columns:minmax(0,1fr);border-radius:28px}
  .ob-main{padding:36px 22px 28px;gap:20px}
  .ob-title{font-size:34px}
  .ob-note{margin-top:4px;padding:16px 18px;font-size:15px}
  .ob-tarif{padding:40px 22px 30px;gap:16px}
  .ob-prix{font-size:52px}
  .ob-cta{align-self:stretch;padding:0 22px}
  /* liens secondaires : soulignement collé au texte, cible tactile agrandie à 44 px et plus */
  .ob-lnk,.ob-lnk:hover,.ob-guide{align-self:center;position:relative;text-align:center}
  .ob-lnk{margin:6px 0}
  .ob-guide{margin:4px 0 0;line-height:1.5}
  .ob-lnk::after,.ob-guide::after{content:"";position:absolute;inset:-12px -10px}
}
</style>
