import { queryCollection } from '@nuxt/content/server'

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (char) => {
    const map: Record<string, string> = { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }
    return map[char] ?? char
  })
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || 'https://job-njoroge.netlify.app').replace(/\/$/, '')
  const pages = await queryCollection(event, 'pages').select('path', 'layout').all()

  const urls = pages
    .filter((page) => page.path)
    .map((page) => {
      const loc = `${siteUrl}${page.path === '/' ? '/' : page.path}`
      const priority = page.layout === 'home' ? '1.0' : page.layout === 'article' ? '0.7' : '0.8'
      const changefreq = page.layout === 'article' ? 'monthly' : 'yearly'
      return `<url><loc>${escapeXml(loc)}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
    })
    .join('')

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`
})
