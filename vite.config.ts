import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const base = process.env.VITE_BASE_PATH ?? (mode === 'production' ? '/preppass-th/' : '/');

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'script-defer',
        includeAssets: [
          'favicon.svg',
          'favicon-32.png',
          'apple-touch-icon.png',
          '404.html',
          'robots.txt',
          'sitemap.xml',
          'icons/icon-192.png',
          'icons/icon-512.png',
          'icons/icon-maskable-512.png',
        ],
        manifest: {
          id: base,
          name: 'PrepPass TH — เตรียมสอบ TCAS TGAT / TPAT / A-Level (12 วิชา)',
          short_name: 'PrepPass TH',
          description:
            'แอปเตรียมสอบ TCAS ครบ 12 วิชา (TGAT1-3, TPAT1 กสพท, TPAT5 และ A-Level 7 วิชา: คณิต 1, อังกฤษ, สังคม, ไทย, วิทย์ประยุกต์, เคมี, ชีววิทยา) พร้อมบทเรียน ฝึกทำแยกบท และข้อสอบจำลองออฟไลน์',
          lang: 'th',
          dir: 'ltr',
          categories: ['education', 'productivity'],
          theme_color: '#4338CA',
          background_color: '#FAF9F6',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: base,
          scope: base,
          icons: [
            {
              src: 'icons/icon-192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'icons/icon-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'icons/icon-maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
          globIgnores: ['**/assets/tgat*.js', '**/assets/tpat*.js', '**/assets/alevel-*.js'],
          navigateFallback: `${base}index.html`,
          navigateFallbackDenylist: [/^\/api/],
          runtimeCaching: [
            {
              urlPattern: /\/assets\/(tgat|tpat|alevel-)[^/]+\.js$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'exam-content-packs',
                expiration: {
                  maxEntries: 60,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    build: {
      target: 'es2022',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('dexie')) return 'dexie-vendor';
            if (id.includes('react-router')) return 'router-vendor';
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor';
            return undefined;
          },
        },
      },
    },
  };
});
