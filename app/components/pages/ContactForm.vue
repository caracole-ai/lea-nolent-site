<script setup lang="ts">
// Formulaire « Écrivez-moi » de la page Contact (maquette Page-Contact).
// Site statique, pas de backend arrêté :
//  - NUXT_PUBLIC_CONTACT_ENDPOINT défini → POST classique vers ce service (Formspree, Netlify Forms…) ;
//  - sinon → action mailto: (fonctionne sans JavaScript, corps en text/plain) et, avec JavaScript,
//    un mailto: composé à l'envoi : sujet fixe et corps lisible qui reprend chaque champ.
//  - les champs sont partagés avec la prise de rendez-vous (useContactDraft) : ce qui est écrit ici
//    part avec le rendez-vous choisi plus bas (ContactCreneau).
// Styles : .form, .fld, .inp, .chipf, .chk dans maquette/07-pages.css ; mobile dans responsive/pages.css.
import { SITE } from '~/data/site'
import { CONTACT_LABELS, PROJECT_TYPES } from '#shared/booking/rules'

const { contactEndpoint } = useRuntimeConfig().public
const draft = useContactDraft()

const SUJET = 'Demande de rendez-vous découverte'
/** libellés des <label>, partagés avec la réservation : la même clé sert au corps du mail */
const LIBELLES = CONTACT_LABELS

function onSubmit(e: Event) {
  if (contactEndpoint) return // envoi classique vers le service
  e.preventDefault()
  const data = new FormData(e.target as HTMLFormElement)
  const val = (k: string) => String(data.get(k) ?? '').trim()
  const lignes = [
    `${LIBELLES.name} : ${val('nom')}`,
    `${LIBELLES.city} : ${val('ville')}`,
    `${LIBELLES.email} : ${val('email')}`,
    `${LIBELLES.phone} : ${val('telephone')}`,
    `${LIBELLES.project} : ${val('projet')}`,
    '',
    `${LIBELLES.message} :`,
    val('message'),
    '',
    data.get('consentement') ? 'J’accepte que mes données servent à me recontacter au sujet de mon projet.' : '',
  ]
  const corps = lignes.join('\r\n').trim()
  window.location.href = `mailto:${SITE.email.address}?subject=${encodeURIComponent(SUJET)}&body=${encodeURIComponent(corps)}`
}
</script>

<template>
  <form
    id="formulaire"
    class="form anchor form-card"
    method="post"
    :action="contactEndpoint || SITE.email.href"
    :enctype="contactEndpoint ? undefined : 'text/plain'"
    @submit="onSubmit"
  >
    <h2 class="ttl form-title">Écrivez-<span class="u">moi</span></h2>
    <div class="grid2 form-grid">
      <div class="fld"><label for="c-nom">{{ LIBELLES.name }}</label><input id="c-nom" v-model="draft.name" class="inp" type="text" name="nom" autocomplete="name" placeholder="Camille Martin"></div>
      <div class="fld"><label for="c-ville">{{ LIBELLES.city }}</label><input id="c-ville" v-model="draft.city" class="inp" type="text" name="ville" autocomplete="address-level2" placeholder="Aix-en-Provence"></div>
      <div class="fld"><label for="c-mail">{{ LIBELLES.email }} <b>*</b></label><input id="c-mail" v-model="draft.email" class="inp" type="email" name="email" autocomplete="email" required placeholder="vous@exemple.fr"></div>
      <div class="fld"><label for="c-tel">{{ LIBELLES.phone }} <b>*</b></label><input id="c-tel" v-model="draft.phone" class="inp" type="tel" name="telephone" autocomplete="tel" required placeholder="06 00 00 00 00"></div>
    </div>
    <div class="fld">
      <span id="c-type" class="lb">{{ LIBELLES.project }}</span>
      <div class="chips" role="radiogroup" aria-labelledby="c-type">
        <label v-for="p in PROJECT_TYPES" :key="p" class="chipf" :class="{ on: draft.project === p }">
          <input v-model="draft.project" class="sr-only" type="radio" name="projet" :value="p">{{ p }}
        </label>
      </div>
    </div>
    <div class="fld"><label for="c-msg">{{ LIBELLES.message }}</label><textarea id="c-msg" v-model="draft.message" class="inp" name="message" placeholder="Parlez-moi de votre logement, de vos envies, de ce que vous aimeriez faire vous-même…" /></div>
    <label class="chk"><input type="checkbox" name="consentement" value="oui"><span>J’accepte que mes données servent à me recontacter au sujet de mon projet. Elles ne sont jamais transmises à des tiers.</span></label>
    <div class="form-foot">
      <span class="form-req"><b>*</b> champs obligatoires</span>
      <button type="submit" class="cta form-submit">Envoyer le message <span class="ar" aria-hidden="true">→</span></button>
    </div>
  </form>
</template>

<style scoped>
/* styles en ligne de la maquette Page-Contact, mêmes valeurs */
.form-card{padding:52px 52px 44px;border-radius:36px;background:#FBF7F2;box-shadow:0 24px 60px rgba(74,54,46,.08)}
.form-title{margin:0 0 6px;font-size:40px;line-height:1}
.form-grid{gap:18px}
.form-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-top:6px}
.form-req{font-size:13px;opacity:.6}
.form-req b{color:#86A6EA}
.form-submit{border:0;cursor:pointer;font:inherit;padding:18px 32px;border-radius:999px;font-weight:600}
/* les puces sont des <label> : la règle .fld label (13 px) ne doit pas les atteindre */
.chipf{font-size:15px;letter-spacing:normal}
/* puce choisie au clavier : la radio est masquée, l'anneau passe sur la puce */
.chipf:has(input:focus-visible){outline:2px solid #4F6EB8;outline-offset:3px}

@media (max-width:760px){
  .form-card{padding:32px 20px 28px;border-radius:28px}
  .form-title{font-size:34px}
  .form-foot{flex-direction:column;align-items:stretch}
  .form-req{text-align:center}
  .form-submit{justify-content:center;padding:0 22px}
}
</style>
