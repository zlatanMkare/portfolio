import type { Ref } from 'vue'

export interface ArticleSummary {
  path: string
  title: string
  description?: string
  date?: string
  tags?: string[]
  stem?: string
  layout?: string
}

export interface NavSection {
  title: string
  path: string
  eyebrow?: string
}

export const latestArticlesKey: InjectionKey<Ref<ArticleSummary[]>> = Symbol('latest-articles')

export function articleTransitionName(stem?: string) {
  const safe = (stem || 'article')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
  return `article-title-${safe || 'article'}`
}

export function sectionPathFor(path: string) {
  const [first] = path.split('/').filter(Boolean)
  return first ? `/${first}` : '/'
}

export function formatDate(date?: string) {
  if (!date) return ''
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)
}
