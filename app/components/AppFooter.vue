<script setup lang="ts">
import type { NavSection } from '~/utils/content'
import { site } from '~/utils/site'

defineProps<{ sections: NavSection[] }>()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <NuxtLink to="/" class="brand brand-lg">
            Job Njoroge<span class="brand-dot" aria-hidden="true">.</span>
          </NuxtLink>
          <p class="footer-tagline">
            Front-end team lead in Denmark, building fast, scalable web experiences with Vue, Nuxt and TypeScript.
          </p>
        </div>

        <div class="footer-cols">
          <div class="footer-col">
            <p class="footer-heading">Explore</p>
            <ul class="footer-list">
              <li><NuxtLink to="/#about">About</NuxtLink></li>
              <li><NuxtLink to="/#experience">Experience</NuxtLink></li>
              <li><NuxtLink to="/#work">Work</NuxtLink></li>
              <li><NuxtLink to="/cv">CV</NuxtLink></li>
            </ul>
          </div>

          <div class="footer-col">
            <p class="footer-heading">Lab</p>
            <ul class="footer-list">
              <li v-for="section in sections" :key="section.path">
                <NuxtLink :to="section.path">{{ section.eyebrow || section.title }}</NuxtLink>
              </li>
              <li v-if="!sections.length">
                <NuxtLink to="/contact">Say hello</NuxtLink>
              </li>
            </ul>
          </div>

          <div class="footer-col">
            <p class="footer-heading">Elsewhere</p>
            <ul class="footer-list">
              <li>
                <a :href="`mailto:${site.email}`">Email</a>
              </li>
              <li v-for="social in site.socials" :key="social.label">
                <a :href="social.href" target="_blank" rel="noopener noreferrer">{{ social.label }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© {{ year }} Job Njoroge. Built with Nuxt Content.</p>
        <a href="#main" class="back-top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding-block: 3.5rem 1.75rem;
  border-top: 1px solid var(--line);
  background: var(--bg-soft);
}

.footer-top {
  display: grid;
  gap: 2.5rem;
}

.footer-brand {
  max-width: 22rem;
}

.footer-tagline {
  margin-top: 1rem;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.65;
}

.footer-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
}

.footer-heading {
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.footer-list {
  display: grid;
  gap: 0.6rem;
  padding: 0;
  margin: 1rem 0 0;
  list-style: none;
}

.footer-list a {
  color: var(--muted);
  font-size: 0.92rem;
  transition: color 0.2s ease;
}

.footer-list a:hover {
  color: var(--accent);
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  padding-top: 1.5rem;
  margin-top: 3rem;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.8rem;
}

.back-top {
  color: var(--ink);
  font-weight: 500;
  transition: color 0.2s ease;
}

.back-top:hover {
  color: var(--accent);
}

@media (min-width: 720px) {
  .footer-cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .footer-top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
    gap: 4rem;
  }
}
</style>
