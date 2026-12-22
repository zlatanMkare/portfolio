<script setup lang="ts">
const colorMode = useColorMode()

function toggle() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    aria-label="Toggle color theme"
    title="Toggle color theme"
    @click="toggle"
  >
    <svg class="theme-icon theme-icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
    </svg>
    <svg class="theme-icon theme-icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20.4 14.2A8.4 8.4 0 0 1 9.8 3.6a8.5 8.5 0 1 0 10.6 10.6Z" />
    </svg>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: grid;
  width: 2.55rem;
  height: 2.55rem;
  flex: 0 0 auto;
  place-items: center;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  transition:
    transform 0.35s var(--ease-out),
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.theme-toggle:hover {
  transform: rotate(14deg);
  border-color: var(--line-strong);
  background: var(--surface);
}

.theme-icon {
  grid-area: 1 / 1;
  width: 1.05rem;
  height: 1.05rem;
  transition:
    opacity 0.25s ease,
    transform 0.4s var(--ease-out);
}

.theme-icon--moon {
  opacity: 0;
  transform: scale(0.55) rotate(-35deg);
}

:global(html.dark) .theme-icon--sun {
  opacity: 0;
  transform: scale(0.55) rotate(35deg);
}

:global(html.dark) .theme-icon--moon {
  opacity: 1;
  transform: none;
}
</style>
