<script setup lang="ts">
defineProps<{ page: any }>()
</script>

<template>
  <div class="prose-page">
    <header class="prose-hero">
      <div class="container prose-hero-inner">
        <p class="eyebrow">
          <span class="eyebrow-index">{{ page.eyebrow || 'Page' }}</span>
        </p>
        <h1 class="prose-title">{{ page.title }}</h1>
        <p v-if="page.description" class="prose-lead">{{ page.description }}</p>
      </div>
    </header>

    <div class="container prose-body">
      <div class="prose">
        <ContentRenderer :value="page" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.prose-hero {
  padding-top: clamp(3.5rem, 8vw, 6rem);
  padding-bottom: clamp(2.25rem, 5vw, 3.5rem);
}

.prose-hero-inner,
.prose-body {
  max-width: calc(1040px + 2 * var(--gutter));
}

.prose-title {
  margin-top: 1.5rem;
  max-width: 16ch;
  font-size: clamp(2.6rem, 1.7rem + 5vw, 5.8rem);
  line-height: 0.97;
  letter-spacing: -0.06em;
}

.prose-lead {
  margin-top: 1.6rem;
  max-width: 54ch;
  color: var(--ink-soft);
  font-size: clamp(1.08rem, 1rem + 0.45vw, 1.3rem);
  line-height: 1.6;
}

.prose-body {
  padding-bottom: clamp(4rem, 9vw, 7rem);
}
</style>
