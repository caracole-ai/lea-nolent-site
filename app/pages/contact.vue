<script setup lang="ts">
// Contact — maquette Page-Contact. Pas de pré-footer : la page est déjà l'invitation.
// « Choisir un créneau » mène à la prise de rendez-vous en bas de page (#creneau, ContactCreneau,
// docs/RENDEZ-VOUS.md) ; « ou remplir le questionnaire projet » mène au formulaire ;
// l'atelier n'est pas un lien (pas de carte) et seule la ville est publiée (HANDOFF-SEO.md §3.1).
import { SITE } from '~/data/site'
import type { Crumb } from '~/composables/usePageSeo'

const crumb: Crumb[] = [{ label: 'Accueil', page: 'home' }, { label: 'Contact', page: 'contact' }]
usePageSeo('contact', { breadcrumb: crumb })
</script>

<template>
  <main id="contenu" class="p-contact">
    <section class="hero">
      <div class="fil filigrane hero-fil" aria-hidden="true" />
      <div class="blob slow hero-blob" aria-hidden="true" />
      <div class="wrap hero-grid">
        <div class="hero-text">
          <PageCrumb :items="crumb" />
          <p class="eyeb">Questions et rendez-vous</p>
          <h1 class="ttl hero-title">Un projet&nbsp;? <span class="u">Parlons-en.</span></h1>
          <p class="lead">Une question, un projet, l’envie de vous lancer&nbsp;: écrivez-moi ou réservez un rendez-vous découverte.</p>
        </div>
      </div>
    </section>

    <section class="contact">
      <div class="wrap contact-grid">
        <ContactForm />
        <div class="contact-side">
          <div class="rdv">
            <div class="rdv-halo" aria-hidden="true" />
            <span class="rdv-k">Le plus simple</span>
            <p class="ttl rdv-title">Réservez un <span class="u u--pervenche">rendez-vous découverte</span></p>
            <p class="rdv-txt">On fait le point sur votre logement, vos envies et ce que vous pouvez faire vous-même. Devis gratuit.</p>
            <a class="cta light rdv-cta" href="#creneau">Choisir un créneau <span class="ar" aria-hidden="true">→</span></a>
            <a class="lnk rdv-lnk" href="#formulaire">ou remplir le questionnaire projet</a>
          </div>
          <div class="coords">
            <a class="cline" :href="SITE.phone.href">
              <span class="cic"><AppIcon name="phone" :size="20" /></span>
              <span class="cv"><span class="cv-k">Téléphone</span><span class="cv-v">{{ SITE.phone.display }}</span></span>
            </a>
            <a class="cline" :href="SITE.email.href">
              <span class="cic"><AppIcon name="mail" :size="20" /></span>
              <span class="cv"><span class="cv-k">E-mail</span><span class="cv-v">{{ SITE.email.address }}</span></span>
            </a>
            <div class="cline cline--fixe">
              <span class="cic"><AppIcon name="pin" :size="20" /></span>
              <span class="cv"><span class="cv-k">Atelier</span><span class="cv-v">{{ SITE.address.postalCode }} {{ SITE.address.locality }}</span></span>
            </div>
            <a class="cline" :href="SITE.instagram.url">
              <span class="cic"><AppIcon name="instagram" :size="20" /></span>
              <span class="cv"><span class="cv-k">Instagram</span><span class="cv-v">@{{ SITE.instagram.handle }}</span></span>
            </a>
          </div>
          <div class="zone">
            <span class="zone-k">Zone d’intervention</span>
            <span class="chips">
              <span v-for="z in SITE.zones" :key="z" class="pill2"><AppIcon name="pin" :size="15" />{{ z }}</span>
            </span>
          </div>
        </div>
      </div>
    </section>

    <section id="creneau" class="creneau">
      <div class="wrap creneau-card">
        <div class="creneau-head">
          <span class="rdv-k">Rendez-vous découverte</span>
          <h2 class="ttl creneau-title">Choisissez votre <span class="u">créneau</span></h2>
          <p class="creneau-txt creneau-intro">Un jour, puis une heure&nbsp;: la confirmation arrive par e-mail, avec de quoi déplacer ou annuler le rendez-vous.</p>
        </div>
        <ClientOnly>
          <ContactCreneau />
          <template #fallback>
            <p class="creneau-txt">Pour réserver en ligne, activez JavaScript. Sinon, appelez-moi au <a :href="SITE.phone.href">{{ SITE.phone.display }}</a> ou écrivez-moi avec le formulaire ci-dessus.</p>
          </template>
        </ClientOnly>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* styles en ligne de la maquette Page-Contact, mêmes valeurs */
.hero{position:relative;overflow:hidden;padding:48px 32px 104px}
.hero-fil{background-image:url(/images/bg/studio-mezzanine-verriere.webp);width:720px;height:720px;right:-160px;top:-200px}
.hero-blob{position:absolute;z-index:-1;width:520px;height:440px;left:-200px;bottom:-260px;background:#DDB7B1;opacity:.45}
.hero-grid{display:grid;grid-template-columns:1fr;gap:72px;align-items:center}
.hero-text{display:flex;flex-direction:column;gap:26px}
.hero-title{margin:0;font-size:76px;line-height:.98}

.contact{position:relative;padding:0 32px 120px}
.contact-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:32px;align-items:start}
.contact-side{display:flex;flex-direction:column;gap:24px}

.rdv{position:relative;overflow:hidden;isolation:isolate;padding:44px 40px;border-radius:36px;background:#3A2A22;color:#F4EEE6;display:flex;flex-direction:column;gap:18px}
.rdv-halo{position:absolute;z-index:-1;width:420px;height:420px;right:-160px;top:-180px;border-radius:50%;background:radial-gradient(circle,rgba(134,166,234,.3),rgba(134,166,234,0) 65%)}
.rdv-k{font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#86A6EA}
.rdv-title{margin:0;font-size:34px;line-height:1.05}
.rdv-txt{margin:0;font-size:16px;opacity:.85}
.rdv-cta{align-self:flex-start;padding:16px 26px;border-radius:999px;font-weight:600}
/* la maquette fixe la couleur en ligne : elle ne change pas au survol */
.rdv-lnk,.rdv-lnk:hover{align-self:flex-start;color:#F4EEE6}

.coords{padding:32px 36px;border-radius:36px;background:#F4EEE6;display:flex;flex-direction:column}
.coords > .cline:first-child{border-top:0;padding-top:0}
.cv{display:flex;flex-direction:column;line-height:1.3}
.cv-k{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.6}
.cv-v{font-size:19px;font-weight:500}
/* l'atelier n'est pas un lien : même ligne, sans effet de survol */
.cline--fixe:hover{padding-left:4px}
.cline--fixe:hover .cic{background:#FBF7F2}

.zone{padding:28px 36px;border-radius:36px;border:1.5px dashed rgba(74,54,46,.3);display:flex;flex-direction:column;gap:14px}
.zone-k{font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:700}

/* prise de rendez-vous : même carte que le formulaire (ContactForm) */
.creneau{position:relative;padding:0 32px 120px}
/* border-box : la carte s'aligne sur la grille du formulaire, au-dessus */
.creneau-card{box-sizing:border-box;display:flex;flex-direction:column;gap:16px;padding:52px 52px 48px;border-radius:36px;background:#FBF7F2;box-shadow:0 24px 60px rgba(74,54,46,.08)}
.creneau-head{display:flex;flex-direction:column;gap:12px}
.creneau .rdv-k{color:#4F6EB8}
.creneau-title{margin:0;font-size:40px;line-height:1}
.creneau-txt{margin:0;font-size:16px;opacity:.8}
.creneau-intro{max-width:640px}

/* ===== tablette ≤ 1100 px */
@media (max-width:1100px){
  .hero-title{font-size:64px}
  .contact-grid{grid-template-columns:minmax(0,1fr)}
}

/* ===== mobile ≤ 760 px */
@media (max-width:760px){
  .hero{padding:28px 20px 48px}
  .hero-fil{width:420px;height:420px;right:-180px;top:-140px}
  .hero-text{gap:20px}
  .hero-title{font-size:44px;line-height:1}

  .contact{padding:0 20px 64px}
  .contact-side{gap:20px}
  .rdv{padding:32px 24px;border-radius:28px;gap:16px}
  .rdv-title{font-size:30px}
  .rdv-cta{align-self:stretch;justify-content:center;padding:0 22px}
  /* cible tactile de 44 px sans déplacer le soulignement */
  .rdv-lnk,.rdv-lnk:hover{position:relative;align-self:center;margin:10px 0}
  .rdv-lnk::after{content:"";position:absolute;inset:-10px 0}
  .coords{padding:24px 20px;border-radius:28px}
  .cv-v{font-size:17px;overflow-wrap:anywhere}
  .zone{padding:24px 20px;border-radius:28px}
  .creneau{padding:0 20px 64px}
  .creneau-card{padding:32px 20px 28px;border-radius:28px;gap:16px}
  .creneau-title{font-size:34px}
}
</style>
