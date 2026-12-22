<script setup lang="ts">
import type { ArticleSummary } from '~/utils/content'

withDefaults(defineProps<{ to?: string; linkLabel?: string }>(), {
  to: '/css-can-do-that',
  linkLabel: 'Explore the lab',
})

const articles = inject(latestArticlesKey, ref<ArticleSummary[]>([]))
</script>

<template>
  <section id="writing" class="section writing-section">
    <div class="container">
      <div class="section-head section-head--split">
        <div>
          <p class="eyebrow">
            <span class="eyebrow-index">(05)</span>
            <span>CSS Lab</span>
          </p>
          <h2 class="section-title">
            <slot name="title" mdc-unwrap="p" />
          </h2>
        </div>
        <div class="writing-aside">
          <div class="section-intro">
            <slot name="intro" />
          </div>
          <NuxtLink :to="to" class="btn btn-secondary btn-sm writing-cta">
            {{ linkLabel }} <span class="arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>

      <div v-if="articles.length" class="writing-grid">
        <ArticleCard
          v-for="(article, index) in articles"
          :key="article.path"
          v-reveal="{ delay: index * 70 }"
          :article="article"
          :index="index"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.writing-aside {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
}

.writing-grid {
  display: grid;
  gap: 1.25rem;
}

@media (min-width: 820px) {
  .writing-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
