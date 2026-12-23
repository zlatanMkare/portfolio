import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const root = process.cwd()
const contentDir = resolve(root, 'content')
// Local builds write .output/public; Netlify's netlify-static preset writes dist.
const localOutput = resolve(root, '.output/public')
const outDir = existsSync(localOutput) ? localOutput : resolve(root, 'dist')

function collectContentRoutes(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) return collectContentRoutes(full, base)
    if (!entry.name.endsWith('.md') || entry.name.startsWith('_')) return []
    const rel = relative(base, full).replaceAll('\\', '/').replace(/\.md$/, '')
    if (rel === 'index') return ['/']
    if (rel.endsWith('/index')) return [`/${rel.slice(0, -'/index'.length)}`]
    return [`/${rel}`]
  })
}

function htmlFileFor(route) {
  return route === '/' ? join(outDir, 'index.html') : join(outDir, route.slice(1), 'index.html')
}

const failures = []
function check(condition, message) {
  if (!condition) failures.push(message)
}

const routes = collectContentRoutes(contentDir)
check(routes.length >= 10, `expected at least 10 content routes, found ${routes.length}`)

for (const route of routes) {
  const file = htmlFileFor(route)
  check(existsSync(file), `missing prerendered page for ${route} (${file})`)
}

const requiredFiles = [
  '404.html',
  '200.html',
  'sitemap.xml',
  'robots.txt',
  'og-image.png',
  '__forms.html',
  '_redirects',
  'files/Job-Gathu-Njoroge-CV.pdf',
]
for (const file of requiredFiles) {
  check(existsSync(join(outDir, file)), `missing build asset ${file}`)
}

const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://job-njoroge.netlify.app').replace(/\/$/, '')
const sitemap = readFileSync(join(outDir, 'sitemap.xml'), 'utf8')
for (const route of routes) {
  const suffix = route === '/' ? '/' : route
  check(sitemap.includes(`<loc>${siteUrl}${suffix}</loc>`), `sitemap missing ${route}`)
}

const home = readFileSync(join(outDir, 'index.html'), 'utf8')
for (const expected of ['Frontend Team Lead at BESTSELLER', 'Jack &amp; Jones', 'ONLY', 'VERO MODA', 'DotCom Capital A/S', 'Maasai']) {
  check(home.includes(expected), `home page is missing expected content: ${expected}`)
}
for (const removed of ['Shinda', 'Profilkredit', 'Lendomatic', 'Upwork', 'Startup Kyiv', 'team of 8']) {
  check(!home.includes(removed), `home page still contains removed content: ${removed}`)
}
check(home.includes('rel="canonical"'), 'home page missing canonical link')
check(home.includes('og-image.png'), 'home page missing og:image')

const articleRoutes = routes.filter((route) => route.startsWith('/css-can-do-that/'))
check(articleRoutes.length >= 6, `expected at least 6 CSS articles, found ${articleRoutes.length}`)
for (const route of articleRoutes) {
  const html = readFileSync(htmlFileFor(route), 'utf8')
  check(html.includes('class="css-demo"'), `${route} has no live demo`)
  check(html.includes('<iframe') && html.includes('srcdoc='), `${route} demo is not rendered as an iframe`)
  check(html.includes('application/ld+json'), `${route} missing BlogPosting JSON-LD`)
}

const forms = readFileSync(join(outDir, '__forms.html'), 'utf8')
check(forms.includes('name="contact"') && forms.includes('data-netlify="true"'), 'Netlify form skeleton is incomplete')
const redirects = readFileSync(join(outDir, '_redirects'), 'utf8')
check(redirects.includes('/portfolio /#work 301'), 'missing /portfolio redirect')

if (failures.length) {
  console.error(`Output check failed (${failures.length}):`)
  for (const failure of failures) console.error(` - ${failure}`)
  process.exit(1)
}

const size = statSync(join(outDir, 'index.html')).size
console.log(`Output check passed: ${routes.length} content routes prerendered, sitemap/robots/forms/redirects/assets present. Home HTML ${size} bytes.`)
