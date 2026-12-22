import { readdirSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

function collectContentRoutes(dir: string, root = dir): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) return collectContentRoutes(full, root)
    if (!entry.name.endsWith('.md') || entry.name.startsWith('_')) return []

    const rel = relative(root, full).replaceAll('\\', '/').replace(/\.md$/, '')
    if (rel === 'index') return ['/']
    if (rel.endsWith('/index')) return [`/${rel.slice(0, -'/index'.length)}`]
    return [`/${rel}`]
  })
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-22',
  devtools: { enabled: true },

  modules: ['@nuxt/content', '@nuxtjs/color-mode'],

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'job-portfolio-theme',
  },

  content: {
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark-high-contrast',
          langs: ['js', 'ts', 'vue', 'css', 'html', 'bash', 'json', 'yaml', 'md'],
        },
      },
    },
  },

  experimental: {
    viewTransition: true,
  },

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://job-njoroge.netlify.app',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'author', content: 'Job Njoroge' },
        { name: 'theme-color', content: '#faf7f2' },
        { property: 'og:site_name', content: 'Job Njoroge' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
    },
  },

  hooks: {
    'prerender:routes'(ctx) {
      for (const route of collectContentRoutes(resolve(process.cwd(), 'content'))) {
        ctx.routes.add(route)
      }
      ctx.routes.add('/sitemap.xml')
      ctx.routes.add('/robots.txt')
    },
  },
})
