<script setup lang="ts">
import type { NavSection } from '~/utils/content'

const { data: sections } = await useAsyncData('lab-sections', () =>
  queryCollection('pages')
    .where('layout', '=', 'section')
    .select('title', 'path', 'eyebrow')
    .order('path', 'ASC')
    .all(),
)

const navSections = computed<NavSection[]>(() =>
  (sections.value ?? []).map((section) => ({
    title: section.title || 'Lab',
    path: section.path || '/',
    eyebrow: section.eyebrow || undefined,
  })),
)
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main">Skip to content</a>
    <AppHeader :sections="navSections" />
    <main id="main" class="site-main" tabindex="-1">
      <slot />
    </main>
    <AppFooter :sections="navSections" />
  </div>
</template>
