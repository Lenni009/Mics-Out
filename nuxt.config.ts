// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@vueuse/nuxt', '@nuxt/icon/module'],
  css: ['@/styles/styles.css'],
  typescript: {
    typeCheck: process.env.NODE_ENV === 'production',
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  routeRules: {
    '/_db': { redirect: `https://${process.env.PROJECT_DRIZZLE_URL_PROD}` },
  },

  app: {
    head: {
      title: "Mic's Out",
      htmlAttrs: {
        lang: 'de',
      },
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-16x16.png', sizes: '16x16' },
        { rel: 'icon', type: 'image/png', href: '/favicon-32x32.png', sizes: '32x32' },
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'apple-mobile-web-app-title', content: "Mic's Out" },
        {
          name: 'description',
          content:
            "Es wird die letzte Show! Euch erwartet ein interaktiver Krimi mit einer einzigartigen Story und zielführenden Rätseln. Überführt mit uns den Täter online oder im Theater der Jungen Welt und werdet Teil von Mic's Out!",
        },
      ],
    },
  },
});
