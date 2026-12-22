<script setup lang="ts">
import ArticleView from '~/components/views/ArticleView.vue'
import HomeView from '~/components/views/HomeView.vue'
import ProseView from '~/components/views/ProseView.vue'
import SectionView from '~/components/views/SectionView.vue'
import { site } from '~/utils/site'

const route = useRoute()
const config = useRuntimeConfig()
const siteUrl = String(config.public.siteUrl || 'https://job-njoroge.netlify.app').replace(/\/$/, '')

const path = computed(() => {
  const trimmed = route.path.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
})

const { data: page } = await useAsyncData(
  () => `page:${path.value}`,
  () => queryCollection('pages').path(path.value).first(),
  { watch: [path] },
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const views = {
  home: HomeView,
  section: SectionView,
  article: ArticleView,
  page: ProseView,
}

const view = computed(() => views[page.value?.layout as keyof typeof views] ?? ProseView)

const seoTitle = computed(() => {
  const current = page.value
  if (!current) return site.name
  return current.layout === 'home' ? current.title || site.name : `${current.title} — ${site.name}`
})

const canonicalUrl = computed(() => `${siteUrl}${path.value === '/' ? '/' : path.value}`)

useSeoMeta({
  title: () => seoTitle.value,
  description: () => page.value?.description ?? '',
  ogTitle: () => seoTitle.value,
  ogDescription: () => page.value?.description ?? '',
  ogType: () => (page.value?.layout === 'article' ? 'article' : 'website'),
  ogUrl: () => canonicalUrl.value,
  ogImage: () => `${siteUrl}/og-image.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: () => seoTitle.value,
  twitterDescription: () => page.value?.description ?? '',
})

useHead({
  link: [{ rel: 'canonical', href: () => canonicalUrl.value }],
})

useHead(() => {
  if (page.value?.layout !== 'article') return {}
  return {
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: page.value.title,
          description: page.value.description,
          datePublished: page.value.date,
          author: { '@type': 'Person', name: site.name, url: siteUrl },
          mainEntityOfPage: canonicalUrl.value,
        }),
      },
    ],
  }
})
</script>

<template>
  <component :is="view" v-if="page" :key="page.path" :page="page" />
</template>
