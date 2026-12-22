<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title?: string
    hint?: string
    html: string
    css: string
    height?: number
  }>(),
  { title: 'Live demo', hint: '', height: 340 },
)

const activeTab = ref<'css' | 'html'>('css')
const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const baseCss = `
:root {
  color-scheme: light;
  --demo-bg: #f7f1e8;
  --demo-surface: #fffdf9;
  --demo-ink: #1b1612;
  --demo-muted: #6f665d;
  --demo-accent: #c2410c;
  --demo-bright: #e4572e;
  --demo-line: rgba(27, 22, 18, 0.14);
}
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; }
body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 28px;
  background: var(--demo-bg);
  color: var(--demo-ink);
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, h4, p, figure { margin: 0; }
button, input, textarea, select { font: inherit; color: inherit; }
button { cursor: pointer; }
`

const srcdoc = computed(() => {
  const safeCss = props.css.replace(/<\/style/gi, '<\\/style')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>${baseCss}${safeCss}</style>
</head>
<body>${props.html}</body>
</html>`
})

const activeCode = computed(() => (activeTab.value === 'css' ? props.css.trim() : props.html.trim()))

async function copyCode() {
  try {
    await navigator.clipboard.writeText(activeCode.value)
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 1600)
  } catch {
    // Clipboard can be unavailable in insecure contexts; the code stays selectable.
  }
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <figure class="css-demo">
    <div class="css-demo-bar">
      <span class="css-demo-dots" aria-hidden="true"><i /><i /><i /></span>
      <span class="css-demo-title">{{ title }}</span>
      <span class="css-demo-live"><span class="css-demo-live-dot" aria-hidden="true" />Live</span>
    </div>

    <div class="css-demo-body">
      <div class="css-demo-preview">
        <iframe
          :srcdoc="srcdoc"
          :title="`${title} — live preview`"
          :style="{ height: `${height}px` }"
          loading="lazy"
          sandbox=""
        />
        <p v-if="hint" class="css-demo-hint">{{ hint }}</p>
      </div>

      <div class="css-demo-code">
        <div class="css-demo-code-bar">
          <div class="css-demo-tabs" role="group" aria-label="Code language">
            <button
              type="button"
              class="css-demo-tab"
              :class="{ 'is-active': activeTab === 'html' }"
              :aria-pressed="activeTab === 'html'"
              @click="activeTab = 'html'"
            >
              HTML
            </button>
            <button
              type="button"
              class="css-demo-tab"
              :class="{ 'is-active': activeTab === 'css' }"
              :aria-pressed="activeTab === 'css'"
              @click="activeTab = 'css'"
            >
              CSS
            </button>
          </div>
          <button type="button" class="css-demo-copy" @click="copyCode">
            {{ copied ? 'Copied' : 'Copy' }}
          </button>
        </div>
        <pre class="css-demo-pre" tabindex="0"><code>{{ activeCode }}</code></pre>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.css-demo {
  margin-block: 2.25rem;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-soft);
}

.css-demo-bar {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--line);
  background: var(--surface);
}

.css-demo-dots {
  display: inline-flex;
  flex: 0 0 auto;
  gap: 0.32rem;
}

.css-demo-dots i {
  display: block;
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 50%;
  background: var(--line-strong);
}

.css-demo-dots i:first-child {
  background: var(--accent-bright);
}

.css-demo-title {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  color: var(--ink);
  font-size: 0.8rem;
  font-weight: 550;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.css-demo-live {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.35rem;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.css-demo-live-dot {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 50%;
  background: var(--accent-bright);
}

.css-demo-body {
  display: grid;
}

.css-demo-preview {
  display: flex;
  min-width: 0;
  flex-direction: column;
  background: #f7f1e8;
}

.css-demo-preview iframe {
  width: 100%;
  border: 0;
  background: #f7f1e8;
}

.css-demo-hint {
  padding: 0.6rem 0.9rem;
  border-top: 1px solid rgba(27, 22, 18, 0.1);
  background: #f1e8db;
  color: #6f665d;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.03em;
}

.css-demo-code {
  display: flex;
  min-width: 0;
  flex-direction: column;
  background: var(--code-bg);
  color: var(--code-ink);
}

.css-demo-code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.55rem 0.75rem 0.55rem 0.9rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.css-demo-tabs {
  display: inline-flex;
  gap: 0.15rem;
}

.css-demo-tab,
.css-demo-copy {
  padding: 0.35rem 0.55rem;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--code-muted);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.07em;
  line-height: 1.2;
  text-transform: uppercase;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.css-demo-tab:hover,
.css-demo-copy:hover {
  color: var(--code-ink);
  background: rgba(255, 255, 255, 0.07);
}

.css-demo-tab.is-active {
  background: rgba(255, 138, 91, 0.16);
  color: #ff9a72;
}

.css-demo-copy {
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.css-demo-pre {
  max-height: 420px;
  margin: 0;
  padding: 1rem 1.15rem 1.2rem;
  overflow: auto;
  color: var(--code-ink);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  line-height: 1.7;
  tab-size: 2;
  white-space: pre;
}

.css-demo-pre code {
  font-family: inherit;
}

@media (min-width: 900px) {
  .css-demo-body {
    grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  }

  .css-demo-code {
    border-left: 1px solid var(--line);
  }

  .css-demo-preview iframe {
    min-height: 100%;
  }
}
</style>
