import { nonemptyStringSchema } from './shared/schemas/nonemptyString.ts';
import { z } from 'zod';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@vue.ts/complex-types/nuxt', '@vueuse/nuxt', '@nuxt/icon/module'],
  css: ['@/styles/styles.css'],
  complexTypes: {
    tsconfigPath: '.nuxt/tsconfig.app.json',
  },

  typescript: {
    typeCheck: process.env.NODE_ENV === 'production',
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  icon: {
    clientBundle: {
      scan: true,
    },
  },

  routeRules: {
    '/_db': { redirect: `https://${process.env.PROJECT_DRIZZLE_URL_PROD}` },
  },
  prerender: {
    routes: ['/', '/info', '/story', '/about', '/imprint', '/privacy'],
  },

  nitroLegacy: false,
  future: {
    compatibilityVersion: 5,
  },

  vite: {
    build: {
      cssCodeSplit: false,
    },
  },

  app: {
    head: {
      title: "Mic's Out",
      htmlAttrs: {
        lang: 'de',
      },
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'apple-mobile-web-app-title', content: "Mic's Out" },
        { property: 'og:title', content: "Mic's Out" },
        { property: 'og:image', content: `https://${process.env.PROJECT_URL_PROD}/web-app-manifest-512x512.png` },
        { property: 'og:image:width', content: '512' },
        { property: 'og:image:height', content: '512' },
        {
          property: 'og:description',
          content:
            "Es wird die letzte Show! Euch erwartet ein interaktiver Krimi mit einer einzigartigen Story und zielführenden Rätseln. Überführt mit uns den Täter online oder im Theater der Jungen Welt und werdet Teil von Mic's Out!",
        },

        {
          name: 'description',
          content:
            "Es wird die letzte Show! Euch erwartet ein interaktiver Krimi mit einer einzigartigen Story und zielführenden Rätseln. Überführt mit uns den Täter online oder im Theater der Jungen Welt und werdet Teil von Mic's Out!",
        },
      ],
    },
  },

  runtimeConfig: {
    apiKey: nonemptyStringSchema,
    basicAuthPassword: nonemptyStringSchema,
    defaultRefreshInterval: 2000, // interval in which the voting page refreshes its data
    db: {
      fileName: z.url(),
      migrationsFolder: nonemptyStringSchema,
    },
  },
});
