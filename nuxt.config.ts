// nuxt.config.ts
import { z } from 'zod'

// Validasi fail-fast environment variables
const apiBaseSchema = z.string().url().or(z.string().startsWith('/')).default('/api')
const validatedApiBase = apiBaseSchema.parse(process.env.NUXT_PUBLIC_API_BASE || '/api')

export default defineNuxtConfig({
  compatibilityDate: '2026-10-04',

  // Set NUXT_APP_BASE_URL to '/<repository>/' for GitHub project pages,
  // or '/' for a custom domain and Vercel.
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: 'SKUAD Production',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'SKUAD (SKumpulan Arek Dolan) Production: produk dari hobi anggota komunitas, dari IT, Game, sampai Explorer.' },
        { name: 'theme-color', content: '#1F2E44' },
        // ponytail: URL absolut domain sementara; ganti saat custom domain dipasang (CONTEXT.md §7E)
        { property: 'og:image', content: 'https://skuadolan.github.io/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'SKUAD Production · Dari hobi, jadi karya.' },
        { property: 'og:site_name', content: 'SKUAD Production' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        // ponytail: font dari Google Fonts (request pihak ketiga); self-host bila perlu bebas pihak ketiga
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap' }
      ]
    }
  },

  // Nuxt DevTools: Hanya aktif di environment development lokal
  devtools: { enabled: process.env.NODE_ENV !== 'production' },

  // Konfigurasi Nuxt Icon (Server Bundle Local untuk mencegah network hang)
  icon: {
    serverBundle: 'local',
    // Ikon dibundel ke klien dari @iconify-json/heroicons: situs statis tanpa request ke CDN Iconify
    // (ikon koleksi lain di /trial/** tetap dari CDN Iconify)
    clientBundle: { scan: true }
  },

  // Registrasi Modul Utama
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxt/icon',
    '@nuxtjs/color-mode'
  ],

  // Load stylesheet utama Tailwind
  css: ['~/assets/css/main.css'],

  // PostCSS config: cegah prompt interaktif tailwindcss/nesting pada Node ESM
  postcss: {
    plugins: {
      'tailwindcss/nesting': false
    }
  },

  // Konfigurasi Tailwind & Color Mode (Dark/Light mode support)
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light'
  },

  // Konfigurasi Runtime Environment (Client & Server)
  runtimeConfig: {
    // Secret keys (Hanya tersedia di sisi server)
    apiSecret: '',
    // Public keys (Tersedia di sisi client dan server)
    public: {
      apiBase: validatedApiBase,
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL || '',
      supabaseAnonKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || '',
      // Supabase TargetIn: hanya RPC publik tester_stats() untuk /product/targetin/tester (publishable key = publik)
      targetinSupabaseUrl: process.env.NUXT_PUBLIC_TARGETIN_SUPABASE_URL || '',
      targetinSupabasePublishableKey: process.env.NUXT_PUBLIC_TARGETIN_SUPABASE_PUBLISHABLE_KEY || ''
    }
  },

  // Hybrid Rendering & Route Rules (Dukungan SSR, CSR / SPA, dan SSG)
  routeRules: {
    // Global HTTP Security Headers (OWASP Hardening untuk Nitro Server Engine)
    '/**': {
      headers: {
        'X-Frame-Options': 'SAMEORIGIN',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin'
      }
    },
    // Situs utama (CONTEXT.md §7A): semua statis
    '/': { prerender: true },
    '/about': { prerender: true },
    '/product': { prerender: true },
    '/product/targetin': { prerender: true },
    '/product/targetin/tester': { prerender: true },
    // Halaman legal TargetIn (wajib publik untuk Google Play)
    '/product/targetin/privacy': { prerender: true },
    '/product/targetin/delete-account': { prerender: true },
    // Demo template (noindex, tidak ditautkan dari navigasi publik)
    '/trial/showcase': { prerender: true },
    '/trial/library': { prerender: true },
    // Mode SPA / Client-Side Only (Bebas dari overhead server-rendering)
    '/trial/admin/**': { ssr: false },
    // API proxy/cors headers dengan pembatasan method & headers eksplisit
    '/api/**': {
      cors: true,
      headers: {
        'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE',
        'Access-Control-Allow-Headers': 'Content-Type,Authorization,X-Requested-With'
      }
    }
  },

  // Konfigurasi TypeScript
  typescript: {
    strict: true,
    tsConfig: {
      compilerOptions: {
        noUncheckedIndexedAccess: true
      }
    }
  }
})
