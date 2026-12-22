<script setup lang="ts">
import { site } from '~/utils/site'

interface ContactAction {
  label: string
  to: string
  variant?: 'primary' | 'secondary'
}

withDefaults(defineProps<{ actions?: ContactAction[] }>(), { actions: () => [] })
</script>

<template>
  <section id="contact" class="section contact-section">
    <div class="container">
      <div v-reveal class="contact-panel">
        <div class="contact-grid" aria-hidden="true" />
        <div class="contact-glow" aria-hidden="true" />

        <div class="contact-content">
          <p class="eyebrow">
            <span class="eyebrow-index">(06)</span>
            <span>Contact</span>
          </p>

          <h2 class="contact-title">
            <slot name="title" mdc-unwrap="p" />
          </h2>

          <div class="contact-body">
            <slot name="body" />
          </div>

          <div class="contact-actions">
            <AppLink
              v-for="action in actions"
              :key="action.to + action.label"
              :to="action.to"
              :variant="action.variant || 'primary'"
            >
              {{ action.label }} <span class="arrow" aria-hidden="true">→</span>
            </AppLink>
            <a :href="`mailto:${site.email}`" class="contact-email">{{ site.email }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-panel {
  --ink: #f7f2ea;
  --ink-soft: #e3d9cd;
  --muted: #b8ada1;
  --line: rgba(247, 242, 234, 0.16);
  --line-strong: rgba(247, 242, 234, 0.3);
  --accent: #ff8a5b;
  --accent-bright: #ff8a5b;
  --accent-ink: #1a0f09;
  --on-ink: #181411;
  --surface: #221e1a;
  position: relative;
  overflow: hidden;
  padding: clamp(2rem, 6vw, 5rem);
  border-radius: clamp(24px, 4vw, 40px);
  background: #181411;
  color: var(--ink);
  isolation: isolate;
}

:global(html.dark) .contact-panel {
  border: 1px solid var(--line);
  background: #1b1714;
}

.contact-grid {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image:
    linear-gradient(to right, rgba(247, 242, 234, 0.07) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(247, 242, 234, 0.07) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: linear-gradient(120deg, transparent 20%, #000 100%);
  -webkit-mask-image: linear-gradient(120deg, transparent 20%, #000 100%);
}

.contact-glow {
  position: absolute;
  top: -14rem;
  right: -10rem;
  z-index: -1;
  width: 38rem;
  max-width: 90%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 138, 91, 0.42), transparent 66%);
  pointer-events: none;
}

.contact-content {
  position: relative;
  max-width: 44rem;
}

.contact-title {
  margin-top: 1.35rem;
  color: var(--ink);
  font-size: clamp(2.2rem, 1.4rem + 4.4vw, 4.8rem);
  line-height: 0.98;
  letter-spacing: -0.055em;
  text-wrap: balance;
}

.contact-body {
  margin-top: 1.5rem;
  max-width: 50ch;
  color: var(--ink-soft);
  font-size: clamp(1rem, 0.96rem + 0.3vw, 1.14rem);
  line-height: 1.65;
}

.contact-body :deep(p + p) {
  margin-top: 0.85rem;
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1.5rem;
  margin-top: 2.1rem;
}

.contact-email {
  color: var(--ink);
  font-size: 0.95rem;
  text-decoration: underline;
  text-decoration-color: var(--accent-bright);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.contact-email:hover {
  color: var(--accent);
}
</style>
