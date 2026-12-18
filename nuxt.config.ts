import { fileURLToPath } from 'node:url'
import { SERVICE_PORT } from './booking/config'
import { API_BASE } from './shared/booking/rules'
import { PAGES, PAGES_HORS_LIGNE } from './app/data/pages'

// Site de Léa Nolent Architecture — Nuxt 4, généré en statique (`npm run generate`).
// Tout le contenu est dans le HTML servi : rien n'attend le JavaScript (HANDOFF-SEO.md §4).

// Adresse publique du site, sans / final. Obligatoire pour un build de production :
// elle sert aux balises canoniques, à Open Graph, au JSON-LD, au sitemap et à robots.txt.
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL

export default defineNuxtConfig({
  compatibilityDate: '2026-12-17',
  devtools: { enabled: false },
  modules: ['@nuxt/image'],
  css: ['~/assets/css/main.css'],
  // le nom du fichier est le nom du composant, quel que soit son dossier
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'theme-color', content: '#EADFD2' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        // monogramme « LN » de l'avatar Instagram de la maquette, rendu en Fraunces
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icon-512.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        // les deux fichiers de police du premier écran (HANDOFF-SEO.md §4)
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/fraunces-normal-latin.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/instrument-sans-normal-latin.woff2', crossorigin: '' },
      ],
    },
  },

  runtimeConfig: {
    public: {
      // en développement seulement, l'adresse locale tient lieu d'adresse publique
      siteUrl: siteUrl ?? (process.env.NODE_ENV !== 'production' ? 'http://localhost:3000' : ''),
      // Formulaire de contact : adresse d'un service d'envoi (Formspree, Netlify Forms…) qui reçoit
      // le POST. Vide : le formulaire ouvre la messagerie de l'internaute (mailto:), choix documenté
      // dans le README tant que l'hébergeur n'est pas choisi. NUXT_PUBLIC_CONTACT_ENDPOINT
      contactEndpoint: '',
    },
  },

  // URL avec / final partout (HANDOFF-SEO.md §2)
  experimental: {
    defaults: {
      nuxtLink: { trailingSlash: 'append' },
    },
  },

  nitro: {
    // En développement, la prise de rendez-vous parle au service booking/ (`npm run booking:dev`) ;
    // en production, c'est nginx qui le relaie sur la même origine (deploy/nginx.conf).
    devProxy: {
      [API_BASE]: { target: `http://127.0.0.1:${SERVICE_PORT}${API_BASE}`, changeOrigin: true },
    },
    // seo/robots.txt et seo/llms.txt (handoff) servis par server/routes, domaine remplacé
    serverAssets: [{ baseName: 'seo', dir: fileURLToPath(new URL('./seo', import.meta.url)) }],
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ['/', '/sitemap.xml', '/robots.txt', '/llms.txt'],
    },
  },

  // Toutes les tailles des maquettes (px) passent en rem au build : le site entier suit la taille de
  // la police racine, réglée dans app/assets/css/layout.css (réduction sur les écrans desktop < 1440 px).
  // Les filets de 1 px restent en px ; les media queries ne sont pas touchées.
  postcss: {
    plugins: {
      'postcss-pxtorem': {
        rootValue: 16,
        propList: ['*'],
        minPixelValue: 2,
        mediaQuery: false,
      },
    },
  },

  image: {
    quality: 72,
    format: ['avif', 'webp'],
    screens: { xs: 390, sm: 640, md: 768, lg: 1024, xl: 1440, xxl: 1920 },
  },

  hooks: {
    // Les pages hors ligne du registre (app/data/pages.ts) n'ont pas de route : elles répondent 404.
    'pages:extend'(pages) {
      for (const key of PAGES_HORS_LIGNE) {
        const i = pages.findIndex(p => `${p.path}/` === PAGES[key].path)
        if (i !== -1) pages.splice(i, 1)
      }
    },
    // contrôle au build du serveur seulement (generate, build) : `nuxt prepare` et le typecheck
    // n'en ont pas besoin, et ne déclenchent pas ce hook
    'nitro:build:before'() {
      if (!siteUrl && process.env.NODE_ENV === 'production') {
        throw new Error('NUXT_PUBLIC_SITE_URL manquant (ex. https://www.domaine.fr) : requis pour générer le site.')
      }
    },
  },

  typescript: {
    strict: true,
  },
})
