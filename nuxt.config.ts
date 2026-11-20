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
      htmlAttrs: {
        lang: 'de',
      },
    },
  },
});
