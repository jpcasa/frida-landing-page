import netlify from '@astrojs/netlify'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  adapter: netlify(),
  integrations: [react()],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    envDir: '..',
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        // Points to the main app's src/ so shared components' @/ imports resolve correctly
        '@': path.resolve(__dirname, '../src'),
        // Points to this project's own src/
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
})
