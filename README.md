# Job Njoroge — Personal Portfolio

Personal portfolio and CSS Lab for Job Njoroge. Built with Nuxt 4, Nuxt Content and a small custom CSS design system. Pages and articles live in Markdown under `content/`.

- **Stack:** Nuxt `4.7.1`, `@nuxt/content` `3.17.0`, `@nuxtjs/color-mode` `4.2.0`, Vue `3.5`, TypeScript
- **Rendering:** static site generation (`nuxt generate`) with pre-rendered HTML and client hydration
- **Hosting:** Netlify (`dist`), Node 24
- **Fonts:** self-hosted Geist and Geist Mono via Fontsource
- **Motion:** native View Transitions API + small IntersectionObserver reveal directive, no animation library

## Quick start

Requires Node 22.22+ (Node 24 LTS recommended; `.nvmrc` is included).

```bash
npm install
npm run dev        # http://localhost:3000
npm run verify     # typecheck + generate + output check
npm run preview    # serve the generated .output/public on port 3000
```

`npm run preview` serves the static build. It does not run Netlify Forms; use a Netlify deploy preview to test real submissions.

## Project structure

```text
app/
  assets/css/main.css        design tokens, base styles, prose, view transitions
  components/
    AppHeader.vue            sticky nav, mobile menu, auto-listed Lab sections
    AppFooter.vue
    ThemeToggle.vue
    AppLink.vue
    ArticleCard.vue
    content/                 MDC blocks used inside Markdown
    views/                   Home, Section, Article and Prose page layouts
  layouts/default.vue
  pages/[...slug].vue        catch-all content route
  plugins/reveal.ts          v-reveal scroll animation directive
  utils/                     site config, article helpers
content/
  index.md                   home page
  contact.md                 contact page + Netlify form
  cv.md                      CV page
  css-can-do-that/
    index.md                 CSS Lab section index
    *.md                     CSS articles
content.config.ts            Nuxt Content collection + frontmatter schema
nuxt.config.ts               modules, highlight theme, prerender routes, view transitions
server/routes/               sitemap.xml + robots.txt (prerendered)
public/
  __forms.html               Netlify Forms detection skeleton
  _redirects                 old-URL redirects
  files/                     downloadable CV PDF
  og-image.png, favicon.svg
scripts/check-output.mjs     post-build verification
netlify.toml
```

## Editing content

All pages and articles are Markdown files in `content/`. Every file is part of the `pages` collection defined in `content.config.ts`:

| Field | Values | Notes |
| --- | --- | --- |
| `title` | string | Page heading; for articles, the H1. Home uses it as the full SEO title. |
| `description` | string | Meta description and section/article lead. |
| `layout` | `home`, `page`, `section`, `article` | Defaults to `page`. |
| `eyebrow` | string | Small label above the title (used on sections and generic pages). |
| `date` | `YYYY-MM-DD` | Used to sort articles newest-first. |
| `tags` | array of strings | Shown on article cards and headers. |
| `order` | number | Optional, reserved for section ordering. |

### Home page

`content/index.md` is a sequence of MDC blocks. Edit the copy and YAML props directly:

- `::home-hero` — eyebrow, role badge, headline, intro, actions, brand strip
- `::about-section` — title/body slots + `stats`
- `::stack-section` — title/intro slots + grouped `groups` for the marquee and list
- `::experience-section` — title/intro slots + `items` and `education`
- `::work-section` — title/intro slots + `projects` and `side`
- `::writing-section` — title/intro slots; automatically shows the latest three articles from any Lab section
- `::contact-section` — title/body slots + `actions`; the email button comes from `app/utils/site.ts`

The numbered section labels (`(01)`–`(06)`) live in the components, not in the Markdown.

### Add a CSS article

Create a new Markdown file in `content/css-can-do-that/`:

```md
---
title: "My CSS trick"
description: "One clear sentence for cards and search results."
date: 2026-12-22
layout: article
tags: ["Selectors"]
---

Opening paragraph.

::css-demo
---
title: "Demo title"
hint: "Optional hint shown below the preview"
height: 340
html: |
  <div class="demo">Hello</div>
css: |
  .demo {
    padding: 1rem;
    background: var(--demo-surface);
  }
---
::

## How it works

Explain the idea.
```

No code changes are needed. The article automatically:

- appears on `/css-can-do-that`, newest first (the newest is featured)
- gets its own route at `/css-can-do-that/<filename>`
- appears in the home page CSS Lab teaser when it is among the latest three
- gets previous/next links within its section
- is added to `sitemap.xml` and the prerender route list at build time
- gets a shared title View Transition from the article card to the article header

The `::css-demo` block is rendered once as an isolated `srcdoc` iframe preview (no scripts allowed) and as HTML/CSS tabs with a copy button. Use the `--demo-*` custom properties in demo CSS: `--demo-bg`, `--demo-surface`, `--demo-ink`, `--demo-muted`, `--demo-accent`, `--demo-bright`, `--demo-line`.

### Add a JavaScript Lab section

Sections are discovered from Markdown files with `layout: section`, and their articles are found by URL prefix. To add `/js-can-do-that`:

```text
content/js-can-do-that/index.md      layout: section, eyebrow: "JS Lab", title + description
content/js-can-do-that/my-trick.md   layout: article, date + tags + body
```

That is enough for the index, article pages, sitemap, prerendering and nav/footer links. The header shows a **Lab** dropdown automatically once more than one section exists, and the footer lists every section. For interactive JS demos, embed a small Vue component in the Markdown via MDC (`::my-demo`) and place it in `app/components/content/`; article code fences are highlighted with Shiki.

### Other pages and global links

- `content/contact.md` — intro copy; the form and contact details are rendered by `::contact-form`
- `content/cv.md` — CV page; `::cv-download` adds the PDF button at the top and bottom
- `app/utils/site.ts` — name, email, CV file path, location and social links used across the site
- `app/assets/css/main.css` — palette, typography, spacing, buttons, prose styles and motion

## Contact form (Netlify Forms)

The form posts URL-encoded data to `/__forms.html` and shows an inline success or error state.

- `public/__forms.html` is a hidden copy of the form that Netlify scans at deploy time. Its form name (`contact`) and field names (`name`, `email`, `message`, `bot-field`) must stay in sync with `app/components/content/ContactForm.vue`.
- In the Netlify dashboard, enable **Forms → Form detection** and add an email notification for the `contact` form.
- Locally the POST will fail and the form shows the email fallback. That is expected; real submissions only work on Netlify.

## Deployment

`netlify.toml` contains the build settings:

- **Build command:** `npm run generate`
- **Publish directory:** `dist` — when Nuxt detects Netlify it uses the `netlify-static` preset and writes the static site to `dist/`. Locally `nuxt generate` writes `.output/public/` and exposes the same folder through a `dist` symlink.
- **Node:** `24`
- Security headers, long-lived caching for `/_nuxt/*`, and redirects for old URLs (`/portfolio` and `/projects` → `/#work`, `/resume` → `/cv`)

Optional environment variable:

```bash
NUXT_PUBLIC_SITE_URL=https://your-domain.com
```

It is used for canonical URLs, Open Graph URLs, `sitemap.xml` and `robots.txt`. The default is `https://job-njoroge.netlify.app`. If you attach a custom domain, set this variable in Netlify and redeploy.

The build hook in `nuxt.config.ts` scans `content/**/*.md` and registers every route with Nitro's prerenderer, so new articles cannot be missed by link crawling. `npm run check` verifies that every content route, the sitemap, robots, form skeleton, redirects, CV PDF and OG image were generated.

## Content source

The site copy is based on Job's 2025 CV and the confirmed edits:

- Frontend Team Lead and Frontend Developer at **BESTSELLER**, and Frontend Developer at **DotCom Capital A/S**
- Selected work: **Jack & Jones**, **ONLY** and **VERO MODA**
- Side project: **Maasai**
- Older roles (freelance/Upwork, Startup Kyiv) and the Lendomatic name from the old site are intentionally not used
- The phone number is not published on the site

## Design notes

- Warm palette: off-white `#faf7f2` / warm black `#12100e`, ink pills, orange accents (`#c2410c` for accessible text and `#e4572e` for decorative highlights in light mode; dark mode uses `#ff8a5b`)
- Geist for display/body, Geist Mono for labels and code
- Light/dark mode uses `@nuxtjs/color-mode` with system default, persisted preference and no flash
- View Transitions are enabled with `experimental.viewTransition: true`; `.site-header`, `.site-footer` and `.site-main` have named transitions and article titles share a generated `view-transition-name`
- All motion respects `prefers-reduced-motion`
