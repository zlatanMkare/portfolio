<script setup lang="ts">
import type { ArticleSummary } from '~/utils/content'

const props = withDefaults(
  defineProps<{
    article: ArticleSummary
    index?: number
    featured?: boolean
    headingLevel?: 'h2' | 'h3'
  }>(),
  { featured: false, headingLevel: 'h3' },
)

const number = computed(() => (props.index === undefined ? '—' : String(props.index + 1).padStart(2, '0')))
const transitionName = computed(() => articleTransitionName(props.article.stem))
</script>

<template>
  <NuxtLink :to="article.path" class="article-card" :class="{ 'article-card--featured': featured }">
    <div class="article-card-top">
      <span class="article-number">{{ number }}</span>
      <span v-if="article.date" class="article-date">{{ formatDate(article.date) }}</span>
    </div>

    <component :is="headingLevel" class="article-title" :style="{ viewTransitionName: transitionName }">
      {{ article.title }}
    </component>

    <p v-if="article.description" class="article-desc">
      {{ article.description }}
    </p>

    <div class="article-card-footer">
      <ul v-if="article.tags?.length" class="tag-list">
        <li v-for="tag in article.tags.slice(0, 3)" :key="tag">
          <span class="tag">{{ tag }}</span>
        </li>
      </ul>
      <span class="article-arrow" aria-hidden="true">→</span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.article-card {
  display: flex;
  height: 100%;
  flex-direction: column;
  padding: clamp(1.35rem, 2.5vw, 2rem);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
  color: var(--ink);
  transition:
    transform 0.4s var(--ease-out),
    border-color 0.3s ease,
    background-color 0.3s ease,
    box-shadow 0.4s var(--ease-out);
}

.article-card:hover {
  transform: translateY(-5px);
  border-color: var(--line-strong);
  background: var(--surface);
  box-shadow: var(--shadow-card);
}

.article-card--featured {
  background: var(--surface);
}

.article-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.article-number {
  color: var(--accent);
}

.article-title {
  margin-top: 2.2rem;
  font-size: clamp(1.35rem, 1.2rem + 0.75vw, 1.85rem);
  line-height: 1.12;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.article-card--featured .article-title {
  margin-top: clamp(2.5rem, 6vw, 4.5rem);
  max-width: 18ch;
  font-size: clamp(1.9rem, 1.4rem + 2vw, 3.2rem);
  line-height: 1.02;
  letter-spacing: -0.05em;
}

.article-desc {
  margin-top: 0.9rem;
  color: var(--muted);
  font-size: 0.96rem;
  line-height: 1.6;
}

.article-card--featured .article-desc {
  max-width: 54ch;
  font-size: 1.02rem;
}

.article-card-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1.8rem;
}

.article-arrow {
  display: grid;
  width: 2.35rem;
  height: 2.35rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--ink);
  font-size: 0.95rem;
  transition:
    transform 0.35s var(--ease-out),
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.article-card:hover .article-arrow {
  transform: translateX(3px);
  border-color: var(--accent);
  background: var(--accent);
  color: var(--accent-ink);
}

@media (min-width: 760px) {
  .article-card--featured {
    grid-column: 1 / -1;
  }
}
</style>
