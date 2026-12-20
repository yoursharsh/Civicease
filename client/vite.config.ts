import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const CATALOG_CATEGORY_IDS = [
  'identity',
  'meeseva',
  'ts-welfare',
  'central-welfare',
  'students',
  'transport',
  'health',
  'utilities-msme',
] as const;

const CATALOG_CHUNK_ASSET_RE =
  /^assets\/catalog-(identity|meeseva|ts-welfare|central-welfare|students|transport|health|utilities-msme)-[^/]+\.js$/;

function catalogManifestPlugin() {
  let basePrefix = '/';
  return {
    name: 'civicease-catalog-manifest',
    configResolved(resolved: { base: string }) {
      basePrefix = resolved.base.endsWith('/') ? resolved.base : `${resolved.base}/`;
    },
    transformIndexHtml: {
      order: 'post' as const,
      handler(_html: string, ctx: { bundle?: Record<string, unknown> }) {
        if (!ctx.bundle) return [];
        const matchedByCategory = new Map<string, string>();
        for (const fileName of Object.keys(ctx.bundle)) {
          const match = CATALOG_CHUNK_ASSET_RE.exec(fileName);
          if (match) {
            matchedByCategory.set(match[1], `${basePrefix}${fileName}`);
          }
        }
        if (matchedByCategory.size !== CATALOG_CATEGORY_IDS.length) {
          const missing = CATALOG_CATEGORY_IDS.filter((cat) => !matchedByCategory.has(cat));
          throw new Error(
            `[civicease-catalog-manifest] Expected ${CATALOG_CATEGORY_IDS.length} catalog chunks, found ${matchedByCategory.size}. Missing: ${missing.join(', ')}`,
          );
        }
        const orderedUrls = CATALOG_CATEGORY_IDS.map((cat) => matchedByCategory.get(cat)!);
        return [
          {
            tag: 'meta',
            attrs: {
              name: 'civicease-catalog-manifest',
              content: orderedUrls.join(','),
            },
            injectTo: 'head' as const,
          },
        ];
      },
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    catalogManifestPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'pwa-icon.svg'],
      manifest: {
        name: 'CivicEase — Government Services Made Simple',
        short_name: 'CivicEase',
        description:
          'Bilingual (English & Telugu) interactive preparation workspace for Indian & Telangana government services.',
        theme_color: '#faf7f0',
        background_color: '#faf7f0',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/pwa-icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        globIgnores: ['**/catalog-*.js'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/catalog-.*\.js$/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'civicease-catalog-chunks',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /\/api\/v1\/services/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'civicease-services-api',
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 7,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'civicease-google-fonts',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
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
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          const chunkMatch = /\/data\/catalog\/chunks\/([^/]+)\.ts$/.exec(normalized);
          if (chunkMatch) {
            return `catalog-${chunkMatch[1]}`;
          }
          return undefined;
        },
      },
    },
  },
  worker: {
    format: 'es',
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./src/test/setup.ts'],
  },
});
