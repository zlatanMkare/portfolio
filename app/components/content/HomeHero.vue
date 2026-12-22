<script setup lang="ts">
interface HeroAction {
  label: string
  to: string
  variant?: 'primary' | 'secondary'
}

const props = withDefaults(
  defineProps<{
    eyebrow?: string
    badge?: string
    title: string
    intro?: string
    actions?: HeroAction[]
    brands?: string[]
  }>(),
  { eyebrow: '', badge: '', intro: '', actions: () => [], brands: () => [] },
)

function isPdf(to: string) {
  return /\.pdf(\?.*)?$/i.test(to)
}
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-backdrop" aria-hidden="true" />
    <div class="container hero-inner">
      <div class="hero-top hero-reveal" style="--hero-delay: 40ms">
        <p v-if="eyebrow" class="eyebrow">
          <span class="hero-spark" aria-hidden="true">✳</span>
          <span>{{ eyebrow }}</span>
        </p>
        <p v-if="badge" class="hero-badge">
          <span class="hero-badge-dot" aria-hidden="true" />
          {{ badge }}
        </p>
      </div>

      <h1 id="hero-title" class="hero-title hero-reveal" style="--hero-delay: 120ms">
        {{ title }}
      </h1>

      <div class="hero-bottom">
        <p v-if="intro" class="hero-intro hero-reveal" style="--hero-delay: 220ms">
          {{ intro }}
        </p>

        <div v-if="actions.length" class="hero-actions hero-reveal" style="--hero-delay: 300ms">
          <AppLink
            v-for="action in actions"
            :key="action.to + action.label"
            :to="action.to"
            :variant="action.variant || 'primary'"
          >
            {{ action.label }}
            <span class="arrow" aria-hidden="true">{{ isPdf(action.to) ? '↓' : '→' }}</span>
          </AppLink>
        </div>
      </div>

      <div v-if="brands.length" class="hero-brands hero-reveal" style="--hero-delay: 380ms">
        <p class="hero-brands-label">Brands I've helped build for</p>
        <ul class="hero-brand-list">
          <li v-for="brand in brands" :key="brand">{{ brand }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-top: clamp(3rem, 7vw, 6rem);
  padding-bottom: clamp(3.5rem, 7vw, 5.5rem);
}

.hero-backdrop {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.hero-backdrop::before {
  position: absolute;
  top: -12rem;
  right: -10rem;
  width: min(42rem, 90vw);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent-soft), transparent 68%);
  content: '';
}

.hero-backdrop::after {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--line) 1px, transparent 1px);
  background-size: 84px 84px;
  content: '';
  mask-image: radial-gradient(60% 70% at 70% 30%, #000 0%, transparent 72%);
  -webkit-mask-image: radial-gradient(60% 70% at 70% 30%, #000 0%, transparent 72%);
  opacity: 0.45;
}

.hero-inner {
  position: relative;
}

.hero-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem 1.5rem;
}

.hero-spark {
  color: var(--accent-bright);
  font-size: 0.9rem;
  line-height: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.85rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-pill);
  background: var(--surface);
  color: var(--ink-soft);
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1.2;
  box-shadow: var(--shadow-soft);
}

.hero-badge-dot {
  position: relative;
  width: 0.45rem;
  height: 0.45rem;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--accent-bright);
}

.hero-badge-dot::after {
  position: absolute;
  inset: -3px;
  border: 1px solid var(--accent-bright);
  border-radius: 50%;
  content: '';
  animation: badge-pulse 2.8s ease-out infinite;
}

.hero-title {
  margin-top: clamp(2rem, 5vw, 3.5rem);
  max-width: 15.5ch;
  font-size: clamp(2.75rem, 1.5rem + 5.6vw, 5.9rem);
  font-weight: 540;
  line-height: 0.98;
  letter-spacing: -0.06em;
  text-wrap: balance;
}

.hero-bottom {
  display: grid;
  gap: 1.75rem;
  align-items: end;
  margin-top: clamp(2rem, 4vw, 2.75rem);
}

.hero-intro {
  max-width: 50ch;
  color: var(--ink-soft);
  font-size: clamp(1.05rem, 1rem + 0.4vw, 1.25rem);
  line-height: 1.62;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.hero-brands {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1.75rem;
  padding-top: clamp(2rem, 5vw, 3.25rem);
  margin-top: clamp(2.75rem, 6vw, 4.5rem);
  border-top: 1px solid var(--line);
}

.hero-brands-label {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.hero-brand-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1.5rem;
  padding: 0;
  margin: 0;
  list-style: none;
  color: var(--ink);
  font-size: clamp(0.82rem, 0.78rem + 0.25vw, 0.95rem);
  font-weight: 560;
  letter-spacing: 0.02em;
}

.hero-brand-list li {
  display: inline-flex;
  align-items: center;
  gap: 1.5rem;
}

.hero-brand-list li + li::before {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent-bright);
  content: '';
  opacity: 0.85;
}

.hero-reveal {
  animation: hero-rise 0.85s var(--ease-out) both;
  animation-delay: var(--hero-delay, 0ms);
}

@keyframes hero-rise {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes badge-pulse {
  0% {
    opacity: 0.7;
    transform: scale(0.7);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(1.8);
  }
}

@media (max-width: 719px) {
  .hero-brand-list {
    gap: 0.55rem 1.35rem;
  }

  .hero-brand-list li {
    gap: 0;
  }

  .hero-brand-list li + li::before {
    display: none;
  }
}

@media (min-width: 880px) {
  .hero-bottom {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 3rem;
  }

  .hero-actions {
    justify-content: flex-end;
    padding-bottom: 0.15rem;
  }
}
</style>
