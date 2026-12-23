const { API_URL, BLOG_ID } = process.env

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Keep Nuxt 2-style top-level pages/, layouts/, plugins/, components/.
  srcDir: '.',
  dir: {
    public: 'public',
  },
  ssr: true,
  app: {
    head: {
      title: process.env.npm_package_name || '',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: process.env.npm_package_description || '',
          key: 'description',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
  css: [],
  telemetry: false,
  modules: ['@nuxt/eslint', '@nuxtjs/stylelint-module'],
  runtimeConfig: {
    public: {
      apiUrl: API_URL || '',
      blogId: BLOG_ID || '',
    },
  },
})
