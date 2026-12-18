<script setup lang="ts">
// Pré-footer « 3A · L'invitation », validé pour toutes les pages intérieures.
// L'accueil et la page Contact n'en ont pas : l'accueil finit déjà sur « Un projet ? Parlons-en. ».
// Styles : app/assets/css/maquette/08-prefooter.css (desktop), responsive/base.css (mobile, grand écran).
import { SITE } from '~/data/site'
import { path } from '~/data/pages'
</script>

<template>
  <section class="pf3a">
    <div class="pf3acard">
      <span class="orn tl" aria-hidden="true">✦</span><span class="orn tr" aria-hidden="true">✦</span><span class="orn bl" aria-hidden="true">✦</span><span class="orn br" aria-hidden="true">✦</span>
      <figure class="pf3apor">
        <div class="halo" aria-hidden="true" />
        <div class="ph">
          <SiteImg name="lea-nolent-portrait" alt="Portrait de Léa Nolent, architecte" sizes="(max-width: 760px) 240px, 330px" />
        </div>
        <svg class="ring" viewBox="0 0 440 440" aria-hidden="true"><defs><path id="pf3ac" d="M220,220 m-188,0 a188,188 0 1,1 376,0 a188,188 0 1,1 -376,0" /></defs><circle class="dash" cx="220" cy="220" r="170" /><text><textPath href="#pf3ac" textLength="1175" lengthAdjust="spacing">Léa Nolent ✦ architecte ✦ rendez-vous découverte ✦ devis gratuit ✦ </textPath></text></svg>
        <div class="pf3aseal" aria-hidden="true"><small>Devis</small><i>gratuit</i></div>
      </figure>
      <div class="pf3atx">
        <p class="kick"><span aria-hidden="true">✦</span>On se rencontre&nbsp;?</p>
        <h2 class="ttl">Un projet&nbsp;? <span class="u">Parlons-en.</span></h2>
        <p class="lead">Un premier rendez-vous découverte pour faire le point <br>sur votre logement, vos envies et ce que vous pouvez faire vous-même.</p>
        <p class="pf3arule" aria-hidden="true">✦</p>
        <p class="pf3asig"><span>À très vite,</span><b>Léa<svg viewBox="0 0 150 26" aria-hidden="true"><path d="M4 16 C 30 4, 52 24, 78 13 S 124 6, 146 14" /></svg></b></p>
        <p class="pf3aplace">{{ SITE.zones.join(' · ') }}</p>
        <div class="ctas">
          <NuxtLink class="cta" :to="path('contact')">Réservez un rdv découverte <span class="ar" aria-hidden="true">→</span></NuxtLink>
          <NuxtLink class="lnk" :to="path('contact')">Demandez un devis gratuit</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
