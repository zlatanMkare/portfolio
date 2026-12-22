<script setup lang="ts">
const props = defineProps<{ page: any }>()

const sectionPath = computed(() => sectionPathFor(props.page.path))
const transitionName = computed(() => articleTransitionName(props.page.stem))

const { data: section } = await useAsyncData(`article-section:${sectionPath.value}`, () =>
  queryCollection('pages').path(sectionPath.value).first(),
)

const { data: siblings } = await useAsyncData(`article-siblings:${sectionPath.value}`, () =>
  queryCollection('pages')
    .where('path', 'LIKE', `${sectionPath.value}/%`)
    .where('layout', '=', 'article')
    .order('date', 'DESC')
    .order('path', 'ASC')
    .select('path', 'title', 'description', 'date', 'tags', 'stem')
    .all(),
)

const currentIndex = computed(() => (siblings.value ?? []).findIndex((item) => item.path === props.page.path))
const newer = computed(() => {
  const list = siblings.value ?? []
  return currentIndex.value > 0 ? list[currentIndex.value - 1] : undefined
})
const older = computed(() => {
  const list = siblings.value ?? []
  return currentIndex.value >= 0 ? list[currentIndex.value + 1] : undefined
})

const sectionLabel = computed(() => section.value?.eyebrow || 'Lab')
</script>

<template>
  <article class="article-view">
    <header class="article-header">
      <div class="container article-header-inner">
        <NuxtLink :to="sectionPath" class="article-back">
          <span aria-hidden="true">←</span> {{ sectionLabel }}
        </NuxtLink>

        <div class="article-meta">
          <span v-if="page.date" class="article-date">{{ formatDate(page.date) }}</span>
          <span v-if="page.date && page.tags?.length" class="article-meta-dot" aria-hidden="true">·</span>
          <ul v-if="page.tags?.length" class="article-tags">
            <li v-for="tag in page.tags" :key="tag">
              <span class="tag">{{ tag }}</span>
            </li>
          </ul>
        </div>

        <h1 class="article-title" :style="{ viewTransitionName: transitionName }">
          {{ page.title }}
        </h1>

        <p v-if="page.description" class="article-lead">{{ page.description }}</p>
      </div>
    </header>

    <div class="container article-layout">
      <div class="prose article-prose">
        <ContentRenderer :value="page" />
      </div>
    </div>

    <nav v-if="older || newer" class="container article-nav" aria-label="More articles">
      <NuxtLink v-if="older" :to="older.path" class="article-nav-link">
        <span class="article-nav-label"><span aria-hidden="true">←</span> Older</span>
        <span class="article-nav-title">{{ older.title }}</span>
      </NuxtLink>
      <span v-else class="article-nav-spacer" />

      <NuxtLink v-if="newer" :to="newer.path" class="article-nav-link article-nav-link--next">
        <span class="article-nav-label">Newer <span aria-hidden="true">→</span></span>
        <span class="article-nav-title">{{ newer.title }}</span>
      </NuxtLink>
    </nav>

    <div class="container article-footer">
      <NuxtLink :to="sectionPath" class="btn btn-secondary btn-sm">
        <span aria-hidden="true">←</span> All {{ sectionLabel }} articles
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.article-header {
  padding-top: clamp(2.5rem, 6vw, 4.5rem);
  padding-bottom: clamp(2.25rem, 5vw, 3.5rem);
}

.article-header-inner,
.article-layout,
.article-nav,
.article-footer {
  max-width: calc(980px + 2 * var(--gutter));
}

.article-back {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: color 0.2s ease;
}

.article-back:hover {
  color: var(--accent);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-top: 2.25rem;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.article-meta-dot {
  color: var(--line-strong);
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.article-title {
  margin-top: 1.25rem;
  max-width: 20ch;
  font-size: clamp(2.4rem, 1.6rem + 4.2vw, 5rem);
  line-height: 0.99;
  letter-spacing: -0.055em;
}

.article-lead {
  margin-top: 1.5rem;
  max-width: 56ch;
  color: var(--ink-soft);
  font-size: clamp(1.1rem, 1rem + 0.5vw, 1.35rem);
  line-height: 1.55;
}

.article-layout {
  padding-bottom: clamp(3rem, 7vw, 5rem);
}

.article-prose {
  max-width: none;
}

.article-nav {
  display: grid;
  gap: 1rem;
  padding-top: 2rem;
  padding-bottom: 2rem;
  border-top: 1px solid var(--line);
}

.article-nav-link {
  display: grid;
  gap: 0.4rem;
  padding: 1.25rem 1.35rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  transition:
    transform 0.35s var(--ease-out),
    border-color 0.25s ease;
}

.article-nav-link:hover {
  transform: translateY(-3px);
  border-color: var(--line-strong);
}

.article-nav-link--next {
  text-align: right;
}

.article-nav-label {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.article-nav-title {
  color: var(--ink);
  font-size: clamp(1.05rem, 1rem + 0.3vw, 1.25rem);
  font-weight: 520;
  letter-spacing: -0.025em;
  line-height: 1.25;
}

.article-footer {
  padding-bottom: clamp(4rem, 9vw, 7rem);
}

@media (min-width: 720px) {
  .article-nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }
}
</style>
