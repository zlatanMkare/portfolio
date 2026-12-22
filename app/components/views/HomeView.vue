<script setup lang="ts">
import type { ArticleSummary } from '~/utils/content'

defineProps<{ page: any }>()

const { data: articles } = await useAsyncData('home-latest-articles', () =>
  queryCollection('pages')
    .where('layout', '=', 'article')
    .order('date', 'DESC')
    .limit(3)
    .select('path', 'title', 'description', 'date', 'tags', 'stem', 'layout')
    .all(),
)

provide(
  latestArticlesKey,
  computed<ArticleSummary[]>(() => (articles.value ?? []) as ArticleSummary[]),
)
</script>

<template>
  <div class="home-view">
    <ContentRenderer :value="page" />
  </div>
</template>
