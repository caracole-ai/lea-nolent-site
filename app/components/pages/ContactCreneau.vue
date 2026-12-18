<script setup lang="ts">
// Prise de rendez-vous découverte, en bas de la page Contact (section #creneau de pages/contact.vue).
// Le navigateur ne parle qu'au site (API_BASE) : c'est le service booking/ qui parle à cal.com,
// relié au Google Agenda de Léa (docs/RENDEZ-VOUS.md). Aucun script ni iframe tiers.
// Trois étapes : le jour et l'heure, les informations, la confirmation. Les informations sont
// celles du formulaire « Écrivez-moi » (useContactDraft) : déjà remplies si le visiteur a commencé
// par là, et toutes transmises à Léa avec le rendez-vous (booking/notes.ts).
// Étape 1 : un calendrier par semaines (du premier au dernier jour libre ; lundi à vendredi, samedi
// et dimanche seulement s'ils ont un créneau), puis les heures du jour choisi, matin et après-midi.
// Maquette : canvas « Contact, choix du créneau », planche A.
// Monté dans <ClientOnly> : sans JavaScript, la page affiche à la place le téléphone et le formulaire.
// Styles : .fld, .inp, .chips, .chipf, .cta de maquette/07-pages.css, le reste ci-dessous.
import {
  API_BASE, CHANNELS, CLIENT_TIMEOUT_MS, CONTACT_LABELS, DISPLAY_TIME_ZONE, FIELD_MAX, HONEYPOT_FIELD, PROJECT_TYPES,
  type Channel, type ErrorCode, type FieldError,
} from '#shared/booking/rules'
import { validateBooking, type BookingFields } from '#shared/booking/validate'
import { SITE } from '~/data/site'
import { path } from '~/data/pages'
import type { IconName } from '~/components/AppIcon.vue'

interface Day { date: string, starts: string[] }
/** une case du calendrier ; `free` : le nombre de créneaux libres, 0 pour un jour complet */
interface Cell { date: string, num: string, month: string, label: string, free: number }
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
const STEPS = ['Le créneau', 'Vos informations', 'C’est noté']
const PERIODS = { morning: 'Matin', afternoon: 'Après-midi' }
/** l'heure de Paris où « Après-midi » commence */
const NOON = 12
/** colonnes toujours affichées : du lundi au vendredi */
const WORK_DAYS = 5
const DAY_MS = 24 * 60 * 60_000

const draft = useContactDraft()
const root = ref<HTMLElement | null>(null)
const focusDetails = ref<HTMLElement | null>(null)
const focusDone = ref<HTMLElement | null>(null)

const step = ref<Step>('loading')
const days = ref<Day[]>([])
/** la durée du rendez-vous, réglée dans cal.com et servie avec les créneaux */
const minutes = ref<number | null>(null)
const day = ref('')
const start = ref('')
const channel = ref<Channel>('visio')
const trap = ref('')
const error = ref<ErrorCode | null>(null)
const fieldErrors = ref<Partial<Record<BookingFields, FieldError>>>({})
const confirmed = ref<{ start: string, channel: Channel, email: string, phone: string } | null>(null)

const timeFormat = new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', minute: '2-digit', timeZone: DISPLAY_TIME_ZONE })
const longFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: DISPLAY_TIME_ZONE })

const numFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', timeZone: DISPLAY_TIME_ZONE })
const monthFormat = new Intl.DateTimeFormat('fr-FR', { month: 'short', timeZone: DISPLAY_TIME_ZONE })
const weekdayFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', timeZone: DISPLAY_TIME_ZONE })
const spanFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', timeZone: DISPLAY_TIME_ZONE })
const hourFormat = new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', hourCycle: 'h23', timeZone: DISPLAY_TIME_ZONE })

/** Une date `YYYY-MM-DD` du fuseau d'affichage, lue à midi UTC : jamais la veille. */
const noon = (date: string) => new Date(`${date}T12:00:00Z`)
const timeLabel = (iso: string) => timeFormat.format(new Date(iso)).replace(':', ' h ')
const slotLabel = (iso: string) => `${longFormat.format(new Date(iso))} à ${timeLabel(iso)}`
/** `+33612345678` → `06 12 34 56 78` ; un numéro étranger reste tel quel */
const phoneLabel = (e164: string) => /^\+33\d{9}$/.test(e164) ? `0${e164.slice(3)}`.replace(/(\d{2})(?=\d)/g, '$1 ') : e164

const freeLabel = (count: number) => count > 1 ? `${count} créneaux libres` : `${count} créneau libre`
/** l'heure de Paris d'un créneau, de 0 à 23 */
const parisHour = (iso: string) => Number(hourFormat.formatToParts(new Date(iso)).find(part => part.type === 'hour')?.value)

const starts = computed(() => days.value.find(d => d.date === day.value)?.starts ?? [])
/** les heures du jour choisi, en deux groupes ; un groupe vide n'est pas affiché */
const periods = computed(() => [
  { label: PERIODS.morning, starts: starts.value.filter(s => parisHour(s) < NOON) },
  { label: PERIODS.afternoon, starts: starts.value.filter(s => parisHour(s) >= NOON) },
].filter(period => period.starts.length))

/** Le calendrier : des semaines entières, du lundi du premier jour libre à la semaine du dernier. */
const calendar = computed(() => {
  const free = new Map(days.value.map(d => [d.date, d.starts.length]))
  const first = days.value[0]?.date
  const last = days.value.at(-1)?.date
  if (!first || !last) return { columns: WORK_DAYS, heads: [] as string[], cells: [] as Cell[] }
  /** 0 pour lundi, 6 pour dimanche */
  const weekday = (date: string) => (noon(date).getUTCDay() + 6) % 7
  const monday = (date: string) => noon(date).getTime() - weekday(date) * DAY_MS
  const columns = Math.max(WORK_DAYS, ...days.value.map(d => weekday(d.date) + 1))
  const cells: Cell[] = []
  for (let week = monday(first); week <= monday(last); week += 7 * DAY_MS) {
    for (let i = 0; i < columns; i++) {
      const at = new Date(week + i * DAY_MS)
      const date = at.toISOString().slice(0, 10)
      cells.push({ date, num: numFormat.format(at), month: monthFormat.format(at), label: longFormat.format(at), free: free.get(date) ?? 0 })
    }
  }
  return { columns, heads: cells.slice(0, columns).map(cell => weekdayFormat.format(noon(cell.date))), cells }
})
const period = computed(() => {
  const first = days.value[0]?.date
  const last = days.value.at(-1)?.date
  return first && last ? `du ${spanFormat.format(noon(first))} au ${spanFormat.format(noon(last))}` : ''
})
const firstFree = computed(() => days.value[0] ? longFormat.format(noon(days.value[0].date)) : '')
const dayLong = computed(() => day.value ? longFormat.format(noon(day.value)) : '')

/** 0, 1 ou 2 : l'étape en cours dans `STEPS` */
const stepIndex = computed(() => step.value === 'done' ? 2 : step.value === 'details' || step.value === 'sending' ? 1 : 0)
/** les repères et les étapes ne s'affichent que s'il y a quelque chose à réserver */
const showBar = computed(() => stepIndex.value > 0 || (step.value === 'pick' && days.value.length > 0))
const facts = computed<{ icon: IconName, text: string }[]>(() => [
  ...(minutes.value ? [{ icon: 'clock' as const, text: `${minutes.value} minutes` }] : []),
  { icon: 'video', text: CHANNELS.map((c, i) => i ? CHANNEL_LABELS[c].label.replace(/^./, letter => letter.toLowerCase()) : CHANNEL_LABELS[c].label).join(' ou ') },
  { icon: 'mail', text: 'Confirmation par e-mail' },
])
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
    const data = (await response.json()) as { days: Day[], minutes?: number }
    days.value = data.days
    minutes.value = data.minutes ?? null
    if (!days.value.some(d => d.date === day.value)) day.value = days.value[0]?.date ?? ''
    start.value = ''
    step.value = 'pick'
    return true
  } catch {
    step.value = 'down'
    return false
  }
}

function pickDay(date: string) {
  day.value = date
  start.value = ''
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

    <div v-if="showBar" class="cr-bar">
      <ul class="cr-facts">
        <li v-for="fact in facts" :key="fact.text" class="pill2"><AppIcon :name="fact.icon" :size="15" :stroke-width="1.9" />{{ fact.text }}</li>
      </ul>
      <ol class="cr-steps" aria-label="Étapes de la réservation">
        <li v-for="(label, i) in STEPS" :key="label" class="cr-step" :class="{ on: i === stepIndex, ok: i < stepIndex }" :aria-current="i === stepIndex ? 'step' : undefined">
          <span class="cr-num"><AppIcon v-if="i < stepIndex" name="check" :size="13" :stroke-width="3" /><template v-else>{{ i + 1 }}</template></span>
          <span class="cr-lbl">{{ label }}</span>
        </li>
      </ol>
    </div>

    <p v-if="step === 'loading'" class="cr-note" aria-hidden="true">Chargement des créneaux…</p>

    <div v-else-if="step === 'down'" class="cr-note">
      <p>La réservation en ligne est momentanément indisponible.</p>
      <p>Appelez-moi au <a class="cr-lnk" :href="SITE.phone.href">{{ SITE.phone.display }}</a>, ou <a class="cr-lnk" href="#formulaire">écrivez-moi avec le formulaire</a>&nbsp;: je vous propose un créneau.</p>
    </div>

    <!-- 1. le jour, puis l'heure -->
    <template v-else-if="step === 'pick'">
      <p v-if="!days.length" class="cr-note">Aucun créneau libre pour le moment. Appelez-moi au <a class="cr-lnk" :href="SITE.phone.href">{{ SITE.phone.display }}</a> ou <a class="cr-lnk" href="#formulaire">écrivez-moi</a>.</p>
      <template v-else>
        <p v-if="error" class="cr-error">{{ ERRORS[error] }}</p>
        <div class="cr-pick">
          <div class="cr-col" role="group" aria-labelledby="cr-jour">
            <p id="cr-jour" class="cr-lb">Le jour <span>{{ period }}</span></p>
            <div class="cr-cal" :style="{ '--cr-cols': calendar.columns }">
              <span v-for="head in calendar.heads" :key="head" class="cr-cal-h" aria-hidden="true">{{ head }}</span>
              <template v-for="cell in calendar.cells" :key="cell.date">
                <button v-if="cell.free" type="button" class="cr-day" :class="{ on: day === cell.date }" :aria-pressed="day === cell.date" :aria-label="`${cell.label}, ${freeLabel(cell.free)}`" @click="pickDay(cell.date)"><b>{{ cell.num }}</b><i>{{ cell.month }}</i></button>
                <span v-else class="cr-day off"><b>{{ cell.num }}</b><i>{{ cell.month }}</i><span class="sr-only">, complet</span></span>
              </template>
            </div>
            <p class="cr-first">Premier créneau libre&nbsp;: {{ firstFree }}.<template v-if="calendar.cells.some(cell => !cell.free)"> Les jours en pointillé sont complets.</template></p>
          </div>
          <div class="cr-hours" role="group" aria-labelledby="cr-heure">
            <div>
              <p id="cr-heure" class="cr-lb">L’heure <span>heure de Paris</span></p>
              <p class="ttl cr-hours-day">{{ dayLong }}</p>
              <p class="cr-hours-count">{{ freeLabel(starts.length) }}</p>
            </div>
            <div v-for="group in periods" :key="group.label" class="cr-period">
              <span class="cr-period-k">{{ group.label }}</span>
              <div class="cr-hr-list">
                <button v-for="s in group.starts" :key="s" type="button" class="chipf cr-hr" :class="{ on: start === s }" :aria-pressed="start === s" @click="choose(s)">{{ timeLabel(s) }}</button>
              </div>
            </div>
          </div>
        </div>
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
/* repères (durée, mode, confirmation) à gauche, étapes à droite : sous le texte d'introduction */
.cr-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 48px;margin-bottom:10px}
.cr-facts,.cr-steps{display:flex;margin:0;padding:0;list-style:none}
.cr-facts{flex-wrap:wrap;gap:8px}
.cr-facts .pill2{background:#EADFD2}
.cr-facts .pill2 svg{color:#4F6EB8}
.cr-steps{align-items:center;gap:10px;font-size:14px;font-weight:600}
.cr-step{display:flex;align-items:center;gap:10px;opacity:.72}
.cr-step.on,.cr-step.ok{opacity:1}
.cr-step + .cr-step::before{content:"";width:24px;height:1px;background:rgba(74,54,46,.3)}
.cr-num{display:flex;align-items:center;justify-content:center;flex:none;box-sizing:border-box;width:28px;height:28px;border-radius:50%;border:1.5px solid rgba(74,54,46,.4);font-size:13px}
.cr-step.on .cr-num{background:#4A362E;border-color:#4A362E;color:#F4EEE6}
.cr-step.ok .cr-num{background:#86A6EA;border-color:#86A6EA;color:#21150F}
/* 1. le calendrier à gauche, les heures du jour choisi à droite */
.cr-pick{display:grid;grid-template-columns:minmax(0,13fr) minmax(0,16fr);gap:56px;align-items:start}
.cr-col{display:flex;flex-direction:column;gap:16px;min-width:0}
/* mêmes valeurs que les libellés de champ (.fld .lb) */
.cr-lb{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;margin:0;font-size:13px;letter-spacing:.06em;font-weight:600}
.cr-lb span{font-weight:500;letter-spacing:normal;opacity:.75}
.cr-cal{display:grid;grid-template-columns:repeat(var(--cr-cols),minmax(0,1fr));gap:10px}
.cr-cal-h{padding-bottom:2px;text-align:center;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}
.cr-day{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;box-sizing:border-box;height:76px;margin:0;padding:0;border-radius:18px;border:1.5px solid transparent;background:#EADFD2;color:#4A362E;font:inherit;cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.cr-day b{font-family:'Fraunces',Georgia,serif;font-weight:420;font-size:28px;line-height:1;letter-spacing:-.02em}
.cr-day i{font-style:normal;font-size:11px;line-height:1;letter-spacing:.12em;text-transform:uppercase;font-weight:700;opacity:.75}
.cr-day:hover{border-color:#4A362E}
.cr-day:focus-visible,.cr-hr:focus-visible{outline:2px solid #4F6EB8;outline-offset:3px}
.cr-day.on{background:#4A362E;border-color:#4A362E;color:#F4EEE6}
.cr-day.off{background:none;border:1.5px dashed rgba(74,54,46,.2);color:rgba(74,54,46,.5);cursor:default}
.cr-first{margin:0;font-size:14px;opacity:.8}
.cr-hours{display:flex;flex-direction:column;gap:22px;min-width:0;padding:28px 32px 32px;border-radius:28px;background:#F4EEE6}
.cr-hours-day{margin:10px 0 0;font-size:32px;line-height:1.05}
.cr-hours-day:first-letter{text-transform:uppercase}
.cr-hours-count{margin:6px 0 0;font-size:15px;opacity:.8}
.cr-period{display:flex;flex-direction:column;gap:10px}
.cr-period-k{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;opacity:.72}
.cr-hr-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}
.cr-hr{justify-content:center;box-sizing:border-box;min-height:46px;padding:10px 8px;background:#FBF7F2;color:#4A362E;font:inherit;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}
.cr-hr:hover,.cr-hr.on{background:#4A362E;border-color:#4A362E;color:#F4EEE6}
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
  .cr-bar{gap:20px}
  .cr-steps{gap:8px;font-size:13px}
  .cr-step:not(.on) .cr-lbl{display:none}
  .cr-step + .cr-step::before{width:16px}
  .cr-pick{grid-template-columns:minmax(0,1fr);gap:28px}
  .cr-cal{gap:6px}
  .cr-day{height:64px;border-radius:16px}
  .cr-day b{font-size:24px}
  .cr-hours{padding:22px 16px 24px;border-radius:22px;gap:18px}
  .cr-hours-day{font-size:28px}
  .cr-hr-list{grid-template-columns:repeat(3,minmax(0,1fr))}
  /* le site est affiché à 75 % : 60 px ici donnent une cible de 45 px au doigt */
  .cr-hr{min-height:60px}
  .cr-recap{padding:16px 18px}
  .cr-slot{font-size:20px}
  .cr-foot{flex-direction:column;align-items:stretch}
  .cr-submit{justify-content:center;padding:0 22px;min-height:54px}
  .cr-done-title{font-size:38px}
  .cr-done-when{font-size:22px}
}
</style>
