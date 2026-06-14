import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { fa } from 'vuetify/locale'
export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
  rtl: true,    
  locale: {
    locale: 'fa',
    messages: { fa },
  },
    theme: {
    themes: {
      light: {
        colors: {
          primary: '#14179E',
          gray:'#E9EDF1'

        },
      },
    },
  },
  })
  app.vueApp.use(vuetify)
})