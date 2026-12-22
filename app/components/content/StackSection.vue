<script setup lang="ts">
interface StackGroup {
  label: string
  items: string[]
}

const props = withDefaults(defineProps<{ groups?: StackGroup[] }>(), { groups: () => [] })

const allItems = computed(() => [...new Set(props.groups.flatMap((group) => group.items))])
</script>

<template>
  <section id="stack" class="section stack-section">
    <div class="container">
      <div class="section-head section-head--split">
        <div>
          <p class="eyebrow">
            <span class="eyebrow-index">(02)</span>
            <span>Stack</span>
          </p>
          <h2 class="section-title">
            <slot name="title" mdc-unwrap="p" />
          </h2>
        </div>
        <div class="section-intro">
          <slot name="intro" />
        </div>
      </div>
    </div>

    <div v-if="allItems.length" class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <div v-for="copy in 2" :key="copy" class="marquee-group">
          <template v-for="item in allItems" :key="`${copy}-${item}`">
            <span class="marquee-item">{{ item }}</span>
            <span class="marquee-dot">✳</span>
          </template>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="stack-groups">
        <div
          v-for="(group, index) in groups"
          :key="group.label"
          v-reveal="{ delay: index * 70 }"
          class="stack-group"
        >
          <p class="stack-label">{{ group.label }}</p>
          <ul class="stack-list">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack-section {
  overflow: hidden;
}

.marquee {
  margin-bottom: clamp(2.75rem, 5vw, 4.25rem);
  padding-block: 1.15rem;
  border-block: 1px solid var(--line);
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 38s linear infinite;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
}

.marquee-item {
  padding-inline: 1.1rem;
  color: var(--ink);
  font-size: clamp(1.55rem, 1.1rem + 1.7vw, 2.55rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.1;
  white-space: nowrap;
}

.marquee-dot {
  color: var(--accent-bright);
  font-size: 0.85rem;
  line-height: 1;
}

.stack-groups {
  display: grid;
  gap: 2rem;
}

.stack-group {
  padding-top: 1.2rem;
  border-top: 1px solid var(--line-strong);
}

.stack-label {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.stack-list {
  display: grid;
  gap: 0.65rem;
  padding: 0;
  margin: 1.15rem 0 0;
  list-style: none;
  color: var(--ink);
  font-size: clamp(1rem, 0.96rem + 0.2vw, 1.1rem);
  font-weight: 480;
  line-height: 1.35;
}

.stack-list li {
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
}

.stack-list li::before {
  color: var(--accent-bright);
  content: '↗';
  font-family: var(--font-mono);
  font-size: 0.78em;
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

@media (min-width: 820px) {
  .stack-groups {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
}
</style>
