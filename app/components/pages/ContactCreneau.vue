<script setup lang="ts">
// Prise de rendez-vous découverte, en bas de la page Contact (section #creneau de pages/contact.vue).
// Le navigateur ne parle qu'au site (API_BASE) : c'est le service booking/ qui parle à cal.com,
// relié au Google Agenda de Léa (docs/RENDEZ-VOUS.md). Aucun script ni iframe tiers.
// Trois étapes : le jour et l'heure, les informations, la confirmation. Les informations sont
// celles du formulaire « Écrivez-moi » (useContactDraft) : déjà remplies si le visiteur a commencé
// par là, et toutes transmises à Léa avec le rendez-vous (booking/notes.ts).
// Monté dans <ClientOnly> : sans JavaScript, la page affiche à la place le téléphone et le formulaire.
// Styles : .fld, .inp, .chips, .chipf, .cta de maquette/07-pages.css, le reste ci-dessous.
import {
  API_BASE, CHANNELS, CLIENT_TIMEOUT_MS, CONTACT_LABELS, DISPLAY_TIME_ZONE, FIELD_MAX, HONEYPOT_FIELD, PROJECT_TYPES,
  type Channel, type ErrorCode, type FieldError,
} from '#shared/booking/rules'
import { validateBooking, type BookingFields } from '#shared/booking/validate'
import { SITE } from '~/data/site'
import { path } from '~/data/pages'

interface Day { date: string, starts: string[] }
type Step = 'loading' | 'pick' | 'details' | 'sending' | 'done' | 'down'

const CHANNEL_LABELS: Record<Channel, { label: string, hint: string, done: string }> = {
  visio: { label: 'En visio', hint: 'Google Meet', done: 'en visio' },
  phone: { label: 'Au téléphone', hint: 'Léa vous appelle', done: 'au téléphone' },
}
const ERRORS: Record<ErrorCode, string> = {
  invalid: 'Vérifiez les champs signalés.',
  slot_taken: 'Ce créneau vient d’être pris. Choisissez-en un autre.',
  limit_email: 'Vous avez déjà un rendez-vous à venir. Pour le déplacer, suivez le lien de votre e-mail de confirmation.',
  rate: 'Trop de tentatives. Réessayez plus tard, ou appelez-moi.',
  unavailable: 'La réservation en ligne est momentanément indisponible.',
  booking_failed: 'La réservation n’a pas abouti. Appelez-moi ou écrivez-moi : je vous réponds.',
}
const FIELD_MESSAGES: Record<FieldError, string> = {
  required: 'Champ requis.',
  too_long: 'Trop long.',
  invalid: 'Valeur invalide.',
  undeliverable: 'Cette adresse ne peut pas recevoir d’e-mail. Vérifiez-la.',
}
const FIELD_INVALID: Partial<Record<BookingFields, string>> = {
  email: 'Adresse mail invalide.',
  phone: 'Numéro de téléphone invalide.',
}

const draft = useContactDraft()
const root = ref<HTMLElement | null>(null)
const focusDetails = ref<HTMLElement | null>(null)
const focusDone = ref<HTMLElement | null>(null)

const step = ref<Step>('loading')
const days = ref<Day[]>([])
const day = ref('')
const start = ref('')
const channel = ref<Channel>('visio')
const trap = ref('')
const error = ref<ErrorCode | null>(null)
const fieldErrors = ref<Partial<Record<BookingFields, FieldError>>>({})
const confirmed = ref<{ start: string, channel: Channel, email: string, phone: string } | null>(null)

const dayFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: DISPLAY_TIME_ZONE })
const timeFormat = new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', minute: '2-digit', timeZone: DISPLAY_TIME_ZONE })
const longFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: DISPLAY_TIME_ZONE })

/** Une date `YYYY-MM-DD` du fuseau d'affichage, lue à midi UTC : jamais la veille. */
const dayLabel = (date: string) => dayFormat.format(new Date(`${date}T12:00:00Z`))
const timeLabel = (iso: string) => timeFormat.format(new Date(iso)).replace(':', ' h ')
const slotLabel = (iso: string) => `${longFormat.format(new Date(iso))} à ${timeLabel(iso)}`
/** `+33612345678` → `06 12 34 56 78` ; un numéro étranger reste tel quel */
const phoneLabel = (e164: string) => /^\+33\d{9}$/.test(e164) ? `0${e164.slice(3)}`.replace(/(\d{2})(?=\d)/g, '$1 ') : e164

const starts = computed(() => days.value.find(d => d.date === day.value)?.starts ?? [])
/** le visiteur a déjà écrit dans le formulaire : on le lui dit */
const fromForm = computed(() => Boolean(draft.value.name || draft.value.email || draft.value.phone || draft.value.city || draft.value.message))

/** ce que la région aria-live annonce */
const status = computed(() => {
  if (step.value === 'loading') return 'Chargement des créneaux…'
  if (step.value === 'sending') return 'Réservation en cours…'
  if (error.value) return ERRORS[error.value]
  return ''
})

function fieldMessage(key: BookingFields): string {
  const code = fieldErrors.value[key]
  if (!code) return ''
  return (code === 'invalid' && FIELD_INVALID[key]) || FIELD_MESSAGES[code]
}

/** `true` si les créneaux sont arrivés ; sinon l'étape passe à `down` */
async function loadSlots(): Promise<boolean> {
  step.value = 'loading'
  try {
    const response = await fetch(`${API_BASE}/slots`, { signal: AbortSignal.timeout(CLIENT_TIMEOUT_MS) })
    if (!response.ok) throw new Error(String(response.status))
    const data = (await response.json()) as { days: Day[] }
    days.value = data.days
    if (!days.value.some(d => d.date === day.value)) day.value = days.value[0]?.date ?? ''
    start.value = ''
    step.value = 'pick'
    return true
  } catch {
    step.value = 'down'
    return false
  }
}

async function choose(iso: string) {
  start.value = iso
  error.value = null
  step.value = 'details'
  await nextTick()
  focusDetails.value?.focus()
}

function payload() {
  return {
    ...draft.value,
    channel: channel.value,
    start: start.value,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    [HONEYPOT_FIELD]: trap.value,
  }
}

async function submit() {
  error.value = null
  const body = payload()
  const checked = validateBooking(body)
  if (!checked.ok) {
    fieldErrors.value = checked.fields
    error.value = 'invalid'
    return
  }
  fieldErrors.value = {}
  step.value = 'sending'
  try {
    const response = await fetch(`${API_BASE}/book`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(CLIENT_TIMEOUT_MS),
    })
    const data = await response.json().catch(() => ({}))
    if (response.status === 201) {
      confirmed.value = data
      step.value = 'done'
      await nextTick()
      focusDone.value?.focus()
      return
    }
    if (response.status === 400 && data.fields) {
      fieldErrors.value = data.fields
      error.value = 'invalid'
      step.value = 'details'
      return
    }
    if (response.status === 409) {
      if (await loadSlots()) error.value = 'slot_taken'
      return
    }
    step.value = 'details'
    error.value = response.status === 429 && (data.error === 'limit_email' || data.error === 'rate') ? data.error : 'booking_failed'
  } catch {
    step.value = 'details'
    error.value = 'booking_failed'
  }
}

/** les créneaux se chargent quand la section approche de l'écran, une fois */
onMounted(() => {
  if (!root.value) return
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return
    observer.disconnect()
    void loadSlots()
  }, { rootMargin: '50% 0px' })
  observer.observe(root.value)
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <div ref="root" class="cr">
    <p class="sr-only" aria-live="polite">{{ status }}</p>

    <p v-if="step === 'loading'" class="cr-note" aria-hidden="true">Chargement des créneaux…</p>

    <div v-else-if="step === 'down'" class="cr-note">
      <p>La réservation en ligne est momentanément indisponible.</p>
      <p>Appelez-moi au <a class="cr-lnk" :href="SITE.phone.href">{{ SITE.phone.display }}</a>, ou <a class="cr-lnk" href="#formulaire">écrivez-moi avec le formulaire</a>&nbsp;: je vous propose un créneau.</p>
    </div>

    <!-- 1. le jour, puis l'heure -->
    <template v-else-if="step === 'pick'">
      <p v-if="!days.length" class="cr-note">Aucun créneau libre pour le moment. Appelez-moi au <a class="cr-lnk" :href="SITE.phone.href">{{ SITE.phone.display }}</a> ou <a class="cr-lnk" href="#formulaire">écrivez-moi</a>.</p>
      <template v-else>
        <fieldset class="cr-set">
          <legend class="lb cr-legend">Le jour</legend>
          <div class="chips">
            <label v-for="d in days" :key="d.date" class="chipf cr-chip" :class="{ on: day === d.date }">
              <input v-model="day" class="sr-only" type="radio" name="cr-jour" :value="d.date">{{ dayLabel(d.date) }}
            </label>
          </div>
        </fieldset>
        <fieldset class="cr-set">
          <legend class="lb cr-legend">L’heure <span class="cr-tz">heure de Paris</span></legend>
          <div class="chips">
            <label v-for="s in starts" :key="s" class="chipf cr-chip" :class="{ on: start === s }">
              <input class="sr-only" type="radio" name="cr-heure" :value="s" :checked="start === s" @change="choose(s)">{{ timeLabel(s) }}
            </label>
          </div>
        </fieldset>
        <p v-if="error" class="cr-error">{{ ERRORS[error] }}</p>
      </template>
    </template>

    <!-- 2. les informations, reprises du formulaire -->
    <form v-else-if="step === 'details' || step === 'sending'" class="cr-form" novalidate @submit.prevent="submit">
      <div class="cr-recap">
        <p ref="focusDetails" class="cr-slot" tabindex="-1"><AppIcon name="calendar" :size="20" /><span>{{ slotLabel(start) }}</span></p>
        <button type="button" class="cr-back" @click="step = 'pick'">Changer de créneau</button>
      </div>

      <fieldset class="cr-set">
        <legend class="lb cr-legend">Le rendez-vous</legend>
        <div class="chips">
          <label v-for="c in CHANNELS" :key="c" class="chipf cr-chip" :class="{ on: channel === c }">
            <input v-model="channel" class="sr-only" type="radio" name="cr-mode" :value="c">{{ CHANNEL_LABELS[c].label }}<span class="cr-hint">{{ CHANNEL_LABELS[c].hint }}</span>
          </label>
        </div>
      </fieldset>

      <p v-if="fromForm" class="cr-from">Les informations de votre message sont reprises&nbsp;: vérifiez-les.</p>

      <div class="grid2 cr-grid">
        <div class="fld">
          <label for="cr-nom">{{ CONTACT_LABELS.name }} <b>*</b></label>
          <input id="cr-nom" v-model="draft.name" class="inp" type="text" autocomplete="name" :maxlength="FIELD_MAX.name" :aria-invalid="Boolean(fieldErrors.name)" aria-describedby="cr-nom-err" placeholder="Camille Martin">
          <span id="cr-nom-err" class="cr-err">{{ fieldMessage('name') }}</span>
        </div>
        <div class="fld">
          <label for="cr-ville">{{ CONTACT_LABELS.city }}</label>
          <input id="cr-ville" v-model="draft.city" class="inp" type="text" autocomplete="address-level2" :maxlength="FIELD_MAX.city" placeholder="Aix-en-Provence">
          <span class="cr-err">{{ fieldMessage('city') }}</span>
        </div>
        <div class="fld">
          <label for="cr-mail">{{ CONTACT_LABELS.email }} <b>*</b></label>
          <input id="cr-mail" v-model="draft.email" class="inp" type="email" autocomplete="email" :maxlength="FIELD_MAX.email" :aria-invalid="Boolean(fieldErrors.email)" aria-describedby="cr-mail-err" placeholder="vous@exemple.fr">
          <span id="cr-mail-err" class="cr-err">{{ fieldMessage('email') }}</span>
        </div>
        <div class="fld">
          <label for="cr-tel">{{ CONTACT_LABELS.phone }} <b>*</b></label>
          <input id="cr-tel" v-model="draft.phone" class="inp" type="tel" autocomplete="tel" :maxlength="FIELD_MAX.phone" :aria-invalid="Boolean(fieldErrors.phone)" aria-describedby="cr-tel-err" placeholder="06 00 00 00 00">
          <span id="cr-tel-err" class="cr-err">{{ fieldMessage('phone') }}</span>
        </div>
      </div>

      <div class="fld">
        <span id="cr-type" class="lb">{{ CONTACT_LABELS.project }}</span>
        <div class="chips" role="radiogroup" aria-labelledby="cr-type">
          <label v-for="p in PROJECT_TYPES" :key="p" class="chipf cr-chip" :class="{ on: draft.project === p }">
            <input v-model="draft.project" class="sr-only" type="radio" name="cr-projet" :value="p">{{ p }}
          </label>
        </div>
      </div>

      <div class="fld">
        <label for="cr-msg">{{ CONTACT_LABELS.message }}</label>
        <textarea id="cr-msg" v-model="draft.message" class="inp cr-msg" :maxlength="FIELD_MAX.message" placeholder="Parlez-moi de votre logement, de vos envies, de ce que vous aimeriez faire vous-même…" />
        <span class="cr-err">{{ fieldMessage('message') }}</span>
      </div>

      <!-- le pot de miel : hors écran, hors tabulation, ignoré des lecteurs d'écran -->
      <div class="cr-trap" aria-hidden="true">
        <label for="cr-site">Ne pas remplir ce champ</label>
        <input id="cr-site" v-model="trap" type="text" tabindex="-1" autocomplete="off">
      </div>

      <p v-if="error" class="cr-error">{{ ERRORS[error] }}</p>

      <div class="cr-foot">
        <button type="submit" class="cta cr-submit" :disabled="step === 'sending'">
          {{ step === 'sending' ? 'Réservation en cours…' : 'Réserver ce créneau' }} <span class="ar" aria-hidden="true">→</span>
        </button>
        <p class="cr-legal">Vos informations sont transmises à Léa par cal.com, le service de réservation, qui vous envoie la confirmation. <NuxtLink class="cr-lnk" :to="path('mentions')">Vos données</NuxtLink></p>
      </div>
    </form>

    <!-- 3. c'est noté -->
    <div v-else-if="step === 'done' && confirmed" class="cr-done">
      <p ref="focusDone" class="ttl cr-done-title" tabindex="-1">C’est <span class="u">noté</span>.</p>
      <p class="cr-done-when">{{ slotLabel(confirmed.start) }}, {{ CHANNEL_LABELS[confirmed.channel].done }}.</p>
      <p>La confirmation part à <b>{{ confirmed.email }}</b>, avec {{ confirmed.channel === 'visio' ? 'le lien Google Meet et ' : '' }}de quoi déplacer ou annuler le rendez-vous.</p>
      <p v-if="confirmed.channel === 'phone'">Léa vous appelle au {{ phoneLabel(confirmed.phone) }}.</p>
      <p>Vos informations lui sont parvenues avec le rendez-vous.</p>
    </div>
  </div>
</template>

<style scoped>
.cr{display:flex;flex-direction:column;gap:26px}
.cr-note{display:flex;flex-direction:column;gap:6px;margin:0;font-size:17px}
.cr-note p{margin:0}
.cr-lnk{font-weight:600;border-bottom:1.5px solid currentColor}
.cr-set{margin:0;padding:0;border:0;min-width:0;display:flex;flex-direction:column;gap:12px}
.cr-legend{padding:0;margin-bottom:12px}
.cr-tz{margin-left:8px;font-weight:500;letter-spacing:normal;opacity:.6}
/* les puces sont des <label> : la règle .fld label (13 px) ne doit pas les atteindre */
.cr-chip{font-size:15px;letter-spacing:normal;gap:8px}
.cr-chip:has(input:focus-visible){outline:2px solid #4F6EB8;outline-offset:3px}
.cr-hint{font-weight:500;opacity:.65}
.cr-form{display:flex;flex-direction:column;gap:22px}
.cr-recap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;padding:18px 24px;border-radius:18px;background:#EADFD2}
.cr-slot{display:flex;align-items:center;gap:12px;margin:0;font-family:'Fraunces',Georgia,serif;font-size:24px;line-height:1.2}
.cr-slot span:first-letter{text-transform:uppercase}
.cr-slot:focus{outline:none}
.cr-slot:focus-visible{outline:2px solid #4F6EB8;outline-offset:4px}
.cr-back{padding:0;border:0;background:none;font:inherit;font-size:15px;font-weight:600;color:#4A362E;border-bottom:1.5px solid currentColor;cursor:pointer}
.cr-from{margin:0;font-size:15px;opacity:.75}
.cr-grid{gap:18px}
.cr-err{min-height:0;font-size:13px;font-weight:600;color:#B4453A}
.cr-err:empty{display:none}
.cr-msg{min-height:120px}
.cr-trap{position:absolute;left:-100vw;width:1px;height:1px;overflow:hidden}
.cr-error{margin:0;padding:14px 18px;border-radius:14px;background:rgba(180,69,58,.08);color:#8E3128;font-weight:600}
.cr-foot{display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px}
.cr-submit{border:0;cursor:pointer;font:inherit;padding:18px 32px;border-radius:999px;font-weight:600}
.cr-submit:disabled{opacity:.7;cursor:progress}
.cr-legal{flex:1 1 280px;margin:0;font-size:13px;opacity:.7}
.cr-done{display:flex;flex-direction:column;gap:10px;font-size:17px}
.cr-done p{margin:0}
.cr-done-title{font-size:48px;line-height:1}
.cr-done-title:focus{outline:none}
.cr-done-when{font-family:'Fraunces',Georgia,serif;font-size:26px}
.cr-done-when:first-letter{text-transform:uppercase}

@media (max-width:760px){
  .cr{gap:22px}
  .cr-recap{padding:16px 18px}
  .cr-slot{font-size:20px}
  .cr-foot{flex-direction:column;align-items:stretch}
  .cr-submit{justify-content:center;padding:0 22px;min-height:54px}
  .cr-done-title{font-size:38px}
  .cr-done-when{font-size:22px}
}
</style>
