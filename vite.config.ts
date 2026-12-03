import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg'],
    manifest: {
      name: 'Yanki Manager', short_name: 'Yanki', description: 'Gestión musical y finanzas para productores',
      theme_color: '#142b4a', background_color: '#f5f7fa', display: 'standalone', orientation: 'portrait',
      start_url: './', scope: './',
      icons: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    }
  })]
})
