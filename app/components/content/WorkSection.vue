<script setup lang="ts">
interface BrandProject {
  title: string
  category: string
  description: string
  href: string
  tags: string[]
  mark?: string
}

interface SideProject {
  title: string
  category: string
  description: string
  href: string
  tags: string[]
}

withDefaults(defineProps<{ projects?: BrandProject[]; side?: SideProject[] }>(), {
  projects: () => [],
  side: () => [],
})
</script>

<template>
  <section id="work" class="section work-section">
    <div class="container">
      <div class="section-head section-head--split">
        <div>
          <p class="eyebrow">
            <span class="eyebrow-index">(04)</span>
            <span>Selected work</span>
          </p>
          <h2 class="section-title">
            <slot name="title" mdc-unwrap="p" />
          </h2>
        </div>
        <div class="section-intro">
          <slot name="intro" />
        </div>
      </div>

      <div class="work-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.title"
          v-reveal="{ delay: index * 70 }"
          class="project-card"
        >
          <div class="project-visual" :class="`project-visual--${(index % 3) + 1}`">
            <div class="project-visual-top">
              <span class="project-category">{{ project.category }}</span>
              <span class="project-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            </div>
            <span class="project-mark" aria-hidden="true">{{ project.mark || project.title }}</span>
          </div>

          <div class="project-body">
            <div class="project-heading">
              <h3 class="project-title">{{ project.title }}</h3>
              <a
                :href="project.href"
                class="project-link"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Visit ${project.title} (opens in a new tab)`"
              >
                Visit <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p class="project-desc">{{ project.description }}</p>
            <ul v-if="project.tags?.length" class="tag-list project-tags">
              <li v-for="tag in project.tags" :key="tag">
                <span class="tag">{{ tag }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>

      <div v-if="side.length" class="side-projects">
        <p class="eyebrow">
          <span class="eyebrow-index">On the side</span>
        </p>
        <div class="side-grid">
          <article
            v-for="(item, index) in side"
            :key="item.title"
            v-reveal="{ delay: index * 70 }"
            class="side-card"
          >
            <div class="side-main">
              <p class="side-category">{{ item.category }}</p>
              <h3 class="side-title">{{ item.title }}</h3>
              <p class="side-desc">{{ item.description }}</p>
            </div>
            <div class="side-foot">
              <ul v-if="item.tags?.length" class="tag-list">
                <li v-for="tag in item.tags" :key="tag">
                  <span class="tag">{{ tag }}</span>
                </li>
              </ul>
              <a
                :href="item.href"
                class="project-link"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Visit ${item.title} (opens in a new tab)`"
              >
                Visit <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.work-grid {
  display: grid;
  gap: 1.5rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  transition:
    transform 0.4s var(--ease-out),
    border-color 0.3s ease,
    box-shadow 0.4s var(--ease-out);
}

.project-card:hover {
  transform: translateY(-5px);
  border-color: var(--line-strong);
  box-shadow: var(--shadow-card);
}

.project-visual {
  position: relative;
  display: flex;
  min-height: 230px;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.35rem;
  overflow: hidden;
  isolation: isolate;
}

.project-visual::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.16) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.16) 1px, transparent 1px);
  background-size: 44px 44px;
  content: '';
  mask-image: linear-gradient(135deg, #000, transparent 78%);
  -webkit-mask-image: linear-gradient(135deg, #000, transparent 78%);
}

.project-visual--1 {
  background:
    radial-gradient(circle at 82% 18%, rgba(255, 224, 204, 0.95), transparent 46%),
    linear-gradient(135deg, #f3dccf 0%, #e8a382 100%);
  color: #2a1911;
}

.project-visual--2 {
  background:
    radial-gradient(circle at 18% 82%, rgba(126, 96, 72, 0.6), transparent 52%),
    linear-gradient(135deg, #26201b 0%, #4a3a2e 100%);
  color: #f9f1e6;
}

.project-visual--3 {
  background:
    radial-gradient(circle at 76% 26%, rgba(255, 210, 184, 0.95), transparent 50%),
    linear-gradient(135deg, #f0d5c4 0%, #d88b67 100%);
  color: #2a1911;
}

.project-visual-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.project-category {
  display: inline-flex;
  padding: 0.35rem 0.65rem;
  border: 1px solid currentColor;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.06em;
  line-height: 1.2;
  text-transform: uppercase;
  opacity: 0.78;
}

.project-number {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  opacity: 0.7;
}

.project-mark {
  align-self: flex-start;
  font-size: clamp(3rem, 2rem + 4vw, 4.8rem);
  font-weight: 560;
  letter-spacing: -0.065em;
  line-height: 0.86;
  transition: transform 0.5s var(--ease-out);
}

.project-card:hover .project-mark {
  transform: translateY(-4px) scale(1.02);
}

.project-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.4rem 1.45rem 1.5rem;
}

.project-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.project-title {
  font-size: clamp(1.35rem, 1.2rem + 0.6vw, 1.7rem);
  line-height: 1.1;
  letter-spacing: -0.04em;
}

.project-link {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.3rem;
  color: var(--ink);
  font-size: 0.82rem;
  font-weight: 550;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.project-link span {
  color: var(--accent);
  transition: transform 0.3s var(--ease-out);
}

.project-link:hover {
  color: var(--accent);
}

.project-link:hover span {
  transform: translate(2px, -2px);
}

.project-desc {
  margin-top: 0.85rem;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.62;
}

.project-tags {
  margin-top: 1.25rem;
}

.side-projects {
  margin-top: clamp(3rem, 6vw, 4.5rem);
}

.side-grid {
  display: grid;
  gap: 1rem;
  margin-top: 1.1rem;
}

.side-card {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem 2rem;
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}

.side-main {
  max-width: 62ch;
}

.side-category {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.side-title {
  margin-top: 0.55rem;
  font-size: clamp(1.25rem, 1.1rem + 0.6vw, 1.55rem);
  line-height: 1.15;
  letter-spacing: -0.035em;
}

.side-desc {
  margin-top: 0.55rem;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.62;
}

.side-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
}

@media (min-width: 900px) {
  .work-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .project-visual {
    min-height: 260px;
  }
}
</style>
