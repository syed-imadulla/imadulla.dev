import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  build: { copyPublicDir: !isSsrBuild },
  plugins: [
    react(),
    !isSsrBuild && VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'pwa-192x192.png', 'pwa-512x512.png', 'og-image.png'],
      manifest: {
        name: 'Syed Imadulla Portfolio',
        short_name: 'Imadulla',
        description: "Explore Syed Imadulla's portfolio, projects, skills, and web development work.",
        theme_color: '#0B1F24',
        background_color: '#0B1F24',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,svg,webp,woff2}'],
        globIgnores: ['**/node_modules/**/*', 'links/**', 'illustrations/**'],   // the Instagram link page must always be fresh
        navigateFallback: null,   // every page has its own HTML file
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            // Pages: newest version first, saved copy when offline
            urlPattern: ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/links'),
            handler: 'NetworkFirst',
            options: { cacheName: 'pages', networkTimeoutSeconds: 4 }
          },
          {
            urlPattern: /\/illustrations\/developer\/.*\.webp$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'developer-illustrations',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      }
    })
  ],
}))
