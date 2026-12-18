<template>
  <!-- Conteneur commun des maquettes : chaque page est un <main> dont les <section> portent le grain -->
  <div id="top" class="grainy">
    <a class="skip" href="#contenu">Aller au contenu</a>
    <SiteHeader />
    <slot />
    <SiteFooter />
    <MobileActionBar />
  </div>
</template>
