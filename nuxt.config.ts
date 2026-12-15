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
      title: 'Nuxt Frontend Template',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Nuxt all-around frontend template supporting SSR and CSR.' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  // Nuxt DevTools: Hanya aktif di environment development lokal
  devtools: { enabled: process.env.NODE_ENV !== 'production' },

  // Konfigurasi Nuxt Icon (Server Bundle Local untuk mencegah network hang)
  icon: {
    serverBundle: 'local'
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
      supabaseAnonKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || ''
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
    // Mode SPA / Client-Side Only (Bebas dari overhead server-rendering)
    '/admin/**': { ssr: false },
    // Mode Prerender (SSG) untuk dokumentasi statis & showcase
    '/about': { prerender: true },
    // Halaman legal TargetIn (wajib publik untuk Google Play)
    '/targetin/privacy': { prerender: true },
    '/targetin/hapus-akun': { prerender: true },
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
