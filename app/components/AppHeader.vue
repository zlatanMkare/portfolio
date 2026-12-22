<script setup lang="ts">
import type { NavSection } from '~/utils/content'
import { site } from '~/utils/site'

const props = defineProps<{ sections: NavSection[] }>()

const route = useRoute()
const mobileOpen = ref(false)
const scrolled = ref(false)
const mobileNav = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const labMenu = ref<HTMLDetailsElement | null>(null)

const labLabel = computed(() => props.sections[0]?.eyebrow || 'Lab')

function closeMenu(returnFocus = false) {
  if (!mobileOpen.value) return
  mobileOpen.value = false
  if (returnFocus) nextTick(() => menuButton.value?.focus())
}

function closeLabMenu() {
  if (labMenu.value) labMenu.value.open = false
}

function onScroll() {
  scrolled.value = window.scrollY > 10
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeLabMenu()
    closeMenu(true)
    return
  }

  if (event.key !== 'Tab' || !mobileOpen.value) return

  const nav = mobileNav.value
  const toggle = menuButton.value
  if (!nav || !toggle) return

  const focusable = [toggle, ...nav.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  const active = document.activeElement as HTMLElement | null

  if (!active || !focusable.includes(active)) {
    event.preventDefault()
    first?.focus()
  } else if (event.shiftKey && active === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first?.focus()
  }
}

watch(mobileOpen, async (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (open) {
    await nextTick()
    mobileNav.value?.querySelector<HTMLElement>('a, button')?.focus()
  }
})

watch(
  () => route.fullPath,
  () => {
    closeMenu()
    closeLabMenu()
  },
)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, 'is-open': mobileOpen }">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" aria-label="Job Njoroge — home">
        Job Njoroge<span class="brand-dot" aria-hidden="true">.</span>
      </NuxtLink>

      <nav class="desktop-nav" aria-label="Primary">
        <NuxtLink to="/#about" class="nav-link">About</NuxtLink>
        <NuxtLink to="/#experience" class="nav-link">Experience</NuxtLink>
        <NuxtLink to="/#work" class="nav-link">Work</NuxtLink>

        <details v-if="sections.length > 1" ref="labMenu" class="nav-dropdown">
          <summary class="nav-link">
            Lab
            <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
            </svg>
          </summary>
          <ul class="nav-dropdown-menu">
            <li v-for="section in sections" :key="section.path">
              <NuxtLink :to="section.path" class="nav-dropdown-link" @click="closeLabMenu">
                <span class="nav-dropdown-label">{{ section.eyebrow || 'Lab' }}</span>
                <span class="nav-dropdown-title">{{ section.title }}</span>
              </NuxtLink>
            </li>
          </ul>
        </details>
        <NuxtLink v-else-if="sections[0]" :to="sections[0].path" class="nav-link">{{ labLabel }}</NuxtLink>

        <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
      </nav>

      <div class="header-actions">
        <ThemeToggle />
        <NuxtLink to="/contact" class="btn btn-primary btn-sm header-cta">
          Let's talk <span class="arrow" aria-hidden="true">→</span>
        </NuxtLink>
        <button
          ref="menuButton"
          type="button"
          class="menu-toggle"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <span class="menu-line" />
          <span class="menu-line" />
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="menu">
        <div v-if="mobileOpen" id="mobile-nav" ref="mobileNav" class="mobile-nav">
          <nav class="container mobile-nav-inner" aria-label="Mobile">
            <ul class="mobile-links">
              <li>
                <NuxtLink to="/#about" class="mobile-link" @click="closeMenu()"><span class="mobile-index">01</span> About</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#experience" class="mobile-link" @click="closeMenu()"><span class="mobile-index">02</span> Experience</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/#work" class="mobile-link" @click="closeMenu()"><span class="mobile-index">03</span> Work</NuxtLink>
              </li>
              <li v-for="(section, index) in sections" :key="section.path">
                <NuxtLink :to="section.path" class="mobile-link" @click="closeMenu()">
                  <span class="mobile-index">0{{ index + 4 }}</span> {{ section.eyebrow || section.title }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/contact" class="mobile-link" @click="closeMenu()">
                  <span class="mobile-index">0{{ sections.length + 4 }}</span> Contact
                </NuxtLink>
              </li>
            </ul>
            <div class="mobile-actions">
              <NuxtLink to="/contact" class="btn btn-primary" @click="closeMenu()">
                Let's talk <span class="arrow" aria-hidden="true">→</span>
              </NuxtLink>
              <a :href="`mailto:${site.email}`" class="mobile-email">{{ site.email }}</a>
            </div>
          </nav>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 60;
  height: var(--header-height);
  border-bottom: 1px solid transparent;
  background: var(--bg);
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;
}

@supports (background: color-mix(in srgb, white 50%, transparent)) {
  .site-header {
    background: color-mix(in srgb, var(--bg) 82%, transparent);
    backdrop-filter: blur(16px) saturate(140%);
    -webkit-backdrop-filter: blur(16px) saturate(140%);
  }
}

.site-header.is-scrolled {
  border-bottom-color: var(--line);
}

.header-inner {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: clamp(1.1rem, 2vw, 1.9rem);
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding-block: 0.35rem;
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: color 0.2s ease;
}

.nav-link::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 1px;
  background: var(--accent-bright);
  content: '';
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s var(--ease-out);
}

.nav-link:hover,
.nav-link:focus-visible {
  color: var(--ink);
}

.nav-link:hover::after,
.nav-link:focus-visible::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav-dropdown {
  position: relative;
}

.nav-dropdown summary {
  list-style: none;
}

.nav-dropdown summary::-webkit-details-marker {
  display: none;
}

.nav-dropdown summary svg {
  transition: transform 0.25s var(--ease-out);
}

.nav-dropdown[open] summary svg {
  transform: rotate(180deg);
}

.nav-dropdown[open] summary {
  color: var(--ink);
}

.nav-dropdown-menu {
  position: absolute;
  top: calc(100% + 0.9rem);
  left: 50%;
  z-index: 70;
  display: grid;
  width: min(19rem, 80vw);
  gap: 0.25rem;
  padding: 0.5rem;
  margin: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  list-style: none;
  transform: translateX(-50%);
}

.nav-dropdown-menu::before {
  position: absolute;
  top: -0.9rem;
  right: 0;
  left: 0;
  height: 0.9rem;
  content: '';
}

.nav-dropdown-link {
  display: grid;
  gap: 0.15rem;
  padding: 0.75rem 0.85rem;
  border-radius: 12px;
  transition: background-color 0.2s ease;
}

.nav-dropdown-link:hover {
  background: var(--surface-2);
}

.nav-dropdown-label {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.nav-dropdown-title {
  color: var(--ink);
  font-size: 0.92rem;
  font-weight: 500;
  line-height: 1.3;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.header-cta {
  display: none;
}

.menu-toggle {
  display: grid;
  width: 2.55rem;
  height: 2.55rem;
  place-content: center;
  gap: 6px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition:
    border-color 0.25s ease,
    background-color 0.25s ease;
}

.menu-toggle:hover {
  border-color: var(--line-strong);
  background: var(--surface);
}

.menu-line {
  display: block;
  width: 1rem;
  height: 1.5px;
  border-radius: 2px;
  background: var(--ink);
  transition: transform 0.3s var(--ease-out);
}

.is-open .menu-line:first-child {
  transform: translateY(3.75px) rotate(45deg);
}

.is-open .menu-line:last-child {
  transform: translateY(-3.75px) rotate(-45deg);
}

.mobile-nav {
  position: fixed;
  inset: var(--header-height) 0 0;
  z-index: 55;
  overflow-y: auto;
  background: var(--bg);
  border-top: 1px solid var(--line);
}

.mobile-nav-inner {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
  padding-block: 2rem 2.5rem;
}

.mobile-links {
  display: grid;
  padding: 0;
  margin: 0;
  list-style: none;
}

.mobile-links li {
  border-bottom: 1px solid var(--line);
}

.mobile-link {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  padding-block: 1.1rem;
  color: var(--ink);
  font-size: clamp(1.65rem, 1.3rem + 2.5vw, 2.3rem);
  font-weight: 520;
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.mobile-index {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.08em;
}

.mobile-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
}

.mobile-email {
  color: var(--muted);
  font-size: 0.92rem;
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 3px;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.35s var(--ease-out);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (min-width: 680px) {
  .header-cta {
    display: inline-flex;
  }
}

@media (min-width: 960px) {
  .desktop-nav {
    display: flex;
  }

  .menu-toggle {
    display: none;
  }

  .mobile-nav {
    display: none;
  }
}
</style>
