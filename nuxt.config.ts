export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  experimental: {
    appManifest: false
  },
  modules: ['@pinia/nuxt', '@nuxt/image', '@nuxtjs/google-fonts'],
  css: ['~/assets/css/main.css'],
  image: {
    format: ['webp', 'png'],
    quality: 82
  },
  googleFonts: {
    families: {
      Inter: [400, 500, 600, 700, 800]
    },
    display: 'swap',
    prefetch: false,
    preconnect: false,
    preload: true,
    download: true
  },
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Atlas Pro - Catálogo de profissionais',
      meta: [
        {
          name: 'description',
          content:
            'Catálogo responsivo de profissionais autônomos com busca, filtros, ordenação e perfis detalhados.'
        }
      ]
    }
  },
  typescript: {
    strict: true
  }
})
