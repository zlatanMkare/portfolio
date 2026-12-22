<script setup lang="ts">
interface ExperienceItem {
  period: string
  role: string
  company: string
  summary: string
  highlights: string[]
  tags?: string[]
  current?: boolean
}

interface EducationItem {
  period: string
  qualification: string
  school: string
}

withDefaults(defineProps<{ items?: ExperienceItem[]; education?: EducationItem[] }>(), {
  items: () => [],
  education: () => [],
})
</script>

<template>
  <section id="experience" class="section experience-section">
    <div class="container">
      <div class="section-head section-head--split">
        <div>
          <p class="eyebrow">
            <span class="eyebrow-index">(03)</span>
            <span>Experience</span>
          </p>
          <h2 class="section-title">
            <slot name="title" mdc-unwrap="p" />
          </h2>
        </div>
        <div class="section-intro">
          <slot name="intro" />
        </div>
      </div>

      <ol class="experience-list">
        <li
          v-for="(job, index) in items"
          :key="`${job.role}-${job.period}`"
          v-reveal="{ delay: index * 50 }"
          class="experience-item"
        >
          <div class="experience-period">
            <span>{{ job.period }}</span>
            <span v-if="job.current" class="experience-current">Current</span>
          </div>

          <div class="experience-main">
            <h3 class="experience-role">{{ job.role }}</h3>
            <p class="experience-company">
              <span class="experience-dash" aria-hidden="true">—</span>
              {{ job.company }}
            </p>
            <p class="experience-summary">{{ job.summary }}</p>

            <ul v-if="job.highlights?.length" class="experience-highlights">
              <li v-for="highlight in job.highlights" :key="highlight">{{ highlight }}</li>
            </ul>

            <ul v-if="job.tags?.length" class="tag-list experience-tags">
              <li v-for="tag in job.tags" :key="tag">
                <span class="tag">{{ tag }}</span>
              </li>
            </ul>
          </div>
        </li>
      </ol>

      <div v-if="education.length" class="education">
        <p class="eyebrow">
          <span class="eyebrow-index">Education</span>
        </p>
        <div class="education-grid">
          <div
            v-for="(item, index) in education"
            :key="item.qualification"
            v-reveal="{ delay: index * 70 }"
            class="education-item"
          >
            <p class="education-period">{{ item.period }}</p>
            <h3 class="education-qualification">{{ item.qualification }}</h3>
            <p class="education-school">{{ item.school }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience-list {
  padding: 0;
  margin: 0;
  list-style: none;
}

.experience-item {
  display: grid;
  gap: 0.85rem;
  padding-block: clamp(1.75rem, 4vw, 2.75rem);
  border-top: 1px solid var(--line-strong);
}

.experience-item:first-child {
  border-top-color: var(--ink);
}

.experience-period {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  align-items: flex-start;
  gap: 0.5rem 0.6rem;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  line-height: 1.5;
  text-transform: uppercase;
}

.experience-current {
  padding: 0.25rem 0.55rem;
  border-radius: var(--radius-pill);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 0.08em;
}

.experience-role {
  font-size: clamp(1.4rem, 1.15rem + 0.95vw, 2rem);
  line-height: 1.1;
  letter-spacing: -0.04em;
}

.experience-company {
  margin-top: 0.4rem;
  color: var(--ink-soft);
  font-size: 1rem;
  font-weight: 500;
}

.experience-dash {
  margin-right: 0.15rem;
  color: var(--accent-bright);
}

.experience-summary {
  margin-top: 1.1rem;
  max-width: 58ch;
  color: var(--ink);
  font-size: clamp(1rem, 0.96rem + 0.25vw, 1.1rem);
  line-height: 1.6;
}

.experience-highlights {
  display: grid;
  gap: 0.55rem;
  max-width: 62ch;
  padding: 0;
  margin: 1rem 0 0;
  list-style: none;
  color: var(--muted);
  font-size: 0.96rem;
  line-height: 1.65;
}

.experience-highlights li {
  position: relative;
  padding-left: 1.15rem;
}

.experience-highlights li::before {
  position: absolute;
  top: 0.68em;
  left: 0;
  width: 0.42rem;
  height: 1px;
  background: var(--accent-bright);
  content: '';
}

.experience-tags {
  margin-top: 1.25rem;
}

.education {
  margin-top: clamp(3rem, 7vw, 5rem);
}

.education-grid {
  display: grid;
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.education-item {
  padding: 1.4rem 1.5rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}

.education-period {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.education-qualification {
  margin-top: 0.7rem;
  font-size: clamp(1.1rem, 1rem + 0.35vw, 1.3rem);
  line-height: 1.25;
  letter-spacing: -0.03em;
}

.education-school {
  margin-top: 0.35rem;
  color: var(--muted);
  font-size: 0.92rem;
}

@media (min-width: 820px) {
  .experience-item {
    grid-template-columns: 190px minmax(0, 1fr);
    gap: 2.5rem;
  }

  .education-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
