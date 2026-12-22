<script setup lang="ts">
import { site } from '~/utils/site'
</script>

<template>
  <div class="cv-download">
    <a :href="site.cvPath" class="btn btn-primary" download>
      Download CV <span class="arrow" aria-hidden="true">↓</span>
    </a>
    <span class="cv-download-note">PDF · 2025</span>
  </div>
</template>

<style scoped>
.cv-download {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
}

.cv-download-note {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>
