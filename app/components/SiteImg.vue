<script setup lang="ts">
// Image du site : <picture> AVIF puis WebP, srcset en largeurs (w), `sizes` HTML standard
// (ex. "(max-width: 760px) 100vw, 640px"), width/height réels pris dans app/data/images.json
// (généré par `npm run images`), ce qui évite le décalage de mise en page.
// Les variantes sont produites par @nuxt/image (ipx) et générées au build statique.
// L'image principale d'une page passe `priority` : chargement immédiat, fetchpriority="high", préchargement.
import images from '~/data/images.json'

export type ImageName = keyof typeof images

const props = withDefaults(defineProps<{
  name: ImageName
  /** texte alternatif ; vide pour une image décorative */
  alt: string
  /** attribut sizes HTML standard */
  sizes?: string
  priority?: boolean
  /** classe et style posés sur la balise img (la balise picture est en display: contents) */
  imgClass?: string
  imgStyle?: string
}>(), {
  sizes: '(max-width: 760px) 100vw, 50vw',
  priority: false,
  imgClass: undefined,
  imgStyle: undefined,
})

// largeurs générées, bornées par la largeur réelle de l'image
const WIDTHS = [360, 480, 640, 800, 1080, 1280, 1600, 1920, 2400]
const FORMATS = ['avif', 'webp'] as const

const img = useImage()
const meta = computed(() => images[props.name])
const animated = computed(() => 'animated' in meta.value)
const widths = computed(() => {
  const w = WIDTHS.filter(x => x < meta.value.width)
  return [...w, meta.value.width]
})
const srcset = (format: typeof FORMATS[number]) =>
  widths.value.map(w => `${img(meta.value.src, { width: w, format })} ${w}w`).join(', ')
const sources = computed(() => FORMATS.map(format => ({ type: `image/${format}`, srcset: srcset(format) })))
// image de repli : WebP, à la largeur la plus proche de 1080 px
const fallback = computed(() => img(meta.value.src, { width: Math.min(1080, meta.value.width), format: 'webp' }))

if (import.meta.server && import.meta.prerender && !animated.value) {
  const urls = new Set<string>([fallback.value])
  for (const s of sources.value) for (const part of s.srcset.split(', ')) urls.add(part.split(' ')[0]!)
  prerenderRoutes([...urls])
}

if (props.priority && !animated.value) {
  useHead({
    link: [{
      rel: 'preload',
      as: 'image',
      type: 'image/avif',
      imagesrcset: sources.value[0]!.srcset,
      imagesizes: props.sizes,
      fetchpriority: 'high',
    }],
  })
}
</script>

<template>
  <img
    v-if="animated"
    :src="meta.src"
    :alt="props.alt"
    :width="meta.width"
    :height="meta.height"
    :class="props.imgClass"
    :style="props.imgStyle"
    :loading="props.priority ? 'eager' : 'lazy'"
    decoding="async"
  >
  <picture v-else>
    <source v-for="s in sources" :key="s.type" :type="s.type" :srcset="s.srcset" :sizes="props.sizes">
    <img
      :src="fallback"
      :alt="props.alt"
      :width="meta.width"
      :height="meta.height"
      :class="props.imgClass"
      :style="props.imgStyle"
      :loading="props.priority ? 'eager' : 'lazy'"
      :fetchpriority="props.priority ? 'high' : undefined"
      decoding="async"
    >
  </picture>
</template>
