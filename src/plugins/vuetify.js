import '@fontsource/outfit/400.css'
import '@fontsource/outfit/500.css'
import '@fontsource/outfit/600.css'
import '@fontsource/permanent-marker/400.css'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

export const vuetify = createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: 'sanctuary',
    themes: {
      sanctuary: {
        dark: true,
        colors: {
          background: '#0B0A09',
          surface: '#161412',
          'surface-bright': '#221F1B',
          'surface-light': '#2C2823',
          'surface-variant': '#3A342C',
          'on-surface-variant': '#C9C0B2',
          primary: '#F4F0E8',
          'on-primary': '#141210',
          secondary: '#B7A99A',
          'on-secondary': '#141210',
          error: '#E07A68',
          info: '#C9C0B2',
          success: '#D7CBB8',
          warning: '#D4B483',
        },
      },
    },
  },
})
