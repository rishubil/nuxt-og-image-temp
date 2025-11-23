// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['nuxt-og-image'],
  ogImage: {
    zeroRuntime: true,
    fonts: [
      {
        name: 'NanumMyeongjo',
        path: '/og-fonts/NanumMyeongjo.woff',
        weight: 400,
      },
    ],
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },
  site: { 
    url: 'https://example.com', 
    name: 'My Awesome Website' 
  }, 
})
