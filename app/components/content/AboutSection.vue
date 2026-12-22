<script setup lang="ts">
interface Stat {
  value: string
  label: string
}

withDefaults(defineProps<{ stats?: Stat[] }>(), { stats: () => [] })
</script>

<template>
  <section id="about" class="section about-section">
    <div class="container">
      <div class="section-head section-head--split">
        <div>
          <p class="eyebrow">
            <span class="eyebrow-index">(01)</span>
            <span>About</span>
          </p>
          <h2 class="section-title">
            <slot name="title" mdc-unwrap="p" />
          </h2>
        </div>

        <div class="about-body">
          <slot name="body" />
        </div>
      </div>

      <div v-if="stats.length" class="stats-grid">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          v-reveal="{ delay: index * 70 }"
          class="stat"
        >
          <p class="stat-value">{{ stat.value }}</p>
          <p class="stat-label">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-body {
  max-width: 56ch;
  color: var(--ink-soft);
  font-size: clamp(1rem, 0.96rem + 0.25vw, 1.08rem);
  line-height: 1.72;
}

.about-body :deep(p + p) {
  margin-top: 1.05rem;
}

.about-body :deep(p:first-child) {
  color: var(--ink);
  font-size: clamp(1.08rem, 1rem + 0.4vw, 1.22rem);
  line-height: 1.6;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 1.25rem;
}

.stat {
  padding-top: 1.35rem;
  border-top: 1px solid var(--line-strong);
}

.stat-value {
  color: var(--ink);
  font-size: clamp(2.5rem, 1.9rem + 2.8vw, 4.4rem);
  font-weight: 520;
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.stat-label {
  margin-top: 0.75rem;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  line-height: 1.45;
  text-transform: uppercase;
  max-width: 20ch;
}

@media (min-width: 760px) {
  .stats-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0 1.5rem;
  }
}
</style>
