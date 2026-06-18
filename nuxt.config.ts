export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxtjs/google-fonts'],
  css: [
    'primeicons/primeicons.css',
    '~/assets/css/main.css'
  ],
  googleFonts: {
    families: {
      'Space Mono': [400, 700],
      Inter: [400, 500, 600, 700]
    },
    display: 'swap'
  },
  runtimeConfig: {
    public: {
      // Открытый каталог электроники без ключа — используется как демонстрация
      // живой синхронизации каталога (см. stores/catalog.ts -> loadRemoteData)
      catalogApiBase: process.env.NUXT_PUBLIC_CATALOG_API_BASE || 'https://fakestoreapi.com'
    }
  },
  routeRules: {
    '/admin': { ssr: false },
    '/admin/**': { ssr: false }
  }
})
