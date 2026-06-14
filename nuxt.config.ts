import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
export default defineNuxtConfig({
   
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css:['~/assets/fonts/css/main.css'],
  runtimeConfig:{
    baseUrl:'http://localhost:8000'
  },
  modules: ['@pinia/nuxt'],
   build: {
    transpile: ['vuetify'],
  },
  vite: {
    plugins: [
      vuetify({ autoImport: true }),
    ],
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  }
})
