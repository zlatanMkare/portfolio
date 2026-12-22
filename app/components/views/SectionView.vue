<script setup lang="ts">
import type { ArticleSummary } from '~/utils/content'

const props = defineProps<{ page: any }>()

const { data: articles } = await useAsyncData(`section-articles:${props.page.path}`, () =>
  queryCollection('pages')
    .where('path', 'LIKE', `${props.page.path}/%`)
    .where('layout', '=', 'article')
    .order('date', 'DESC')
    .order('path', 'ASC')
    .select('path', 'title', 'description', 'date', 'tags', 'stem', 'layout')
    .all(),
)

const list = computed<ArticleSummary[]>(() => (articles.value ?? []) as ArticleSummary[])
const count = computed(() => String(list.value.length).padStart(2, '0'))
</script>

<template>
  <div class="section-view">
    <header class="section-hero">
      <div class="container">
        <p class="eyebrow">
          <span class="eyebrow-index">{{ page.eyebrow || 'Lab' }}</span>
          <span aria-hidden="true">·</span>
          <span>{{ count }} experiments</span>
        </p>
        <h1 class="section-hero-title">{{ page.title }}</h1>
        <p v-if="page.description" class="section-hero-lead">{{ page.description }}</p>
      </div>
    </header>

    <section class="section-articles" aria-label="Articles">
      <div class="container">
        <div v-if="list.length" class="article-grid">
          <ArticleCard
            v-for="(article, index) in list"
            :key="article.path"
            v-reveal="{ delay: (index % 3) * 70 }"
            :article="article"
            :index="index"
            :featured="index === 0"
            heading-level="h2"
          />
        </div>
        <p v-else class="empty-state">No articles here yet. Check back soon.</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.section-hero {
  padding-top: clamp(3.5rem, 8vw, 6.5rem);
  padding-bottom: clamp(2.75rem, 6vw, 4.5rem);
}

.section-hero-title {
  margin-top: 1.5rem;
  max-width: 13ch;
  font-size: clamp(3rem, 1.8rem + 6.5vw, 6.8rem);
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.section-hero-lead {
  margin-top: 1.75rem;
  max-width: 56ch;
  color: var(--ink-soft);
  font-size: clamp(1.08rem, 1rem + 0.45vw, 1.3rem);
  line-height: 1.6;
}

.section-articles {
  padding-bottom: var(--section-space);
}

.article-grid {
  display: grid;
  gap: 1.25rem;
}

.empty-state {
  padding: 3rem 0;
  color: var(--muted);
}

@media (min-width: 760px) {
  .article-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
