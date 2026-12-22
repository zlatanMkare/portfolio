<script setup lang="ts">
import { site } from '~/utils/site'

const form = reactive({
  name: '',
  email: '',
  message: '',
  botField: '',
})

const state = ref<'idle' | 'submitting' | 'success' | 'error'>('idle')
const errorMessage = ref('')
const submitting = computed(() => state.value === 'submitting')

async function submit() {
  if (submitting.value) return
  state.value = 'submitting'
  errorMessage.value = ''

  const body = new URLSearchParams({
    'form-name': 'contact',
    'bot-field': form.botField,
    name: form.name,
    email: form.email,
    message: form.message,
  }).toString()

  try {
    // Netlify Forms intercepts this POST; public/__forms.html registers the form at build time.
    const response = await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

    state.value = 'success'
    form.name = ''
    form.email = ''
    form.message = ''
    form.botField = ''
  } catch {
    state.value = 'error'
    errorMessage.value = `Something went wrong sending your message. Please try again, or email me directly at ${site.email}.`
  }
}

function reset() {
  state.value = 'idle'
  errorMessage.value = ''
}
</script>

<template>
  <div class="contact-layout">
    <div class="contact-form-panel">
      <div v-if="state === 'success'" class="form-success" role="status">
        <span class="form-success-icon" aria-hidden="true">✓</span>
        <p class="form-success-title">Message sent.</p>
        <p class="form-success-copy">Thanks for reaching out — I'll get back to you as soon as I can.</p>
        <button type="button" class="btn btn-secondary btn-sm" @click="reset">Send another message</button>
      </div>

      <form
        v-else
        name="contact"
        method="POST"
        action="/__forms.html"
        class="contact-form"
        @submit.prevent="submit"
      >
        <input type="hidden" name="form-name" value="contact" />

        <p class="hp" aria-hidden="true">
          <label>Don't fill this out if you're human: <input v-model="form.botField" name="bot-field" tabindex="-1" autocomplete="off" /></label>
        </p>

        <div class="field-row">
          <div class="field">
            <label for="contact-name">Name</label>
            <input
              id="contact-name"
              v-model.trim="form.name"
              name="name"
              type="text"
              autocomplete="name"
              placeholder="Your name"
              required
              :disabled="submitting"
            />
          </div>
          <div class="field">
            <label for="contact-email">Email</label>
            <input
              id="contact-email"
              v-model.trim="form.email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              required
              :disabled="submitting"
            />
          </div>
        </div>

        <div class="field">
          <label for="contact-message">Message</label>
          <textarea
            id="contact-message"
            v-model.trim="form.message"
            name="message"
            rows="6"
            placeholder="Tell me a little about what you have in mind…"
            required
            :disabled="submitting"
          />
        </div>

        <p v-if="state === 'error'" class="form-error" role="alert">
          {{ errorMessage }}
        </p>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" :disabled="submitting">
            {{ submitting ? 'Sending…' : 'Send message' }}
            <span v-if="!submitting" class="arrow" aria-hidden="true">→</span>
          </button>
          <p class="form-note">
            Prefer email? <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          </p>
        </div>
      </form>
    </div>

    <aside class="contact-aside" aria-label="Contact details">
      <div class="aside-block">
        <p class="aside-label">Email</p>
        <a :href="`mailto:${site.email}`" class="aside-link">{{ site.email }}</a>
      </div>

      <div class="aside-block">
        <p class="aside-label">Elsewhere</p>
        <ul class="aside-list">
          <li v-for="social in site.socials" :key="social.label">
            <a :href="social.href" target="_blank" rel="noopener noreferrer">
              {{ social.label }} <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>

      <div class="aside-block">
        <p class="aside-label">Based in</p>
        <p class="aside-text">{{ site.location }}</p>
      </div>

      <div class="aside-block">
        <p class="aside-label">Response</p>
        <p class="aside-text">I'll get back to you as soon as I can.</p>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.contact-layout {
  display: grid;
  gap: 2rem;
}

.contact-form-panel {
  padding: clamp(1.35rem, 3vw, 2rem);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-soft);
}

.contact-form {
  display: grid;
  gap: 1.15rem;
}

.hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.field-row {
  display: grid;
  gap: 1.15rem;
}

.field {
  display: grid;
  gap: 0.45rem;
}

.field label {
  color: var(--ink);
  font-size: 0.84rem;
  font-weight: 550;
}

.field input,
.field textarea {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: var(--bg);
  color: var(--ink);
  font-size: 0.97rem;
  line-height: 1.5;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.field textarea {
  min-height: 9.5rem;
  resize: vertical;
}

.field input::placeholder,
.field textarea::placeholder {
  color: var(--muted);
  opacity: 0.8;
}

.field input:focus,
.field textarea:focus {
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: 0 0 0 3px var(--accent-soft);
  outline: none;
}

.field input:disabled,
.field textarea:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem 1.25rem;
  margin-top: 0.25rem;
}

.form-note {
  color: var(--muted);
  font-size: 0.86rem;
}

.form-note a {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--accent-bright);
  text-underline-offset: 3px;
}

.form-note a:hover {
  color: var(--accent);
}

.form-error {
  padding: 0.85rem 1rem;
  border: 1px solid var(--accent);
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--ink);
  font-size: 0.9rem;
  line-height: 1.5;
}

.form-success {
  display: flex;
  min-height: 22rem;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.75rem;
}

.form-success-icon {
  display: grid;
  width: 2.6rem;
  height: 2.6rem;
  place-items: center;
  border-radius: 50%;
  background: var(--accent);
  color: var(--accent-ink);
  font-size: 1.1rem;
  font-weight: 600;
}

.form-success-title {
  color: var(--ink);
  font-size: clamp(1.6rem, 1.3rem + 1vw, 2.2rem);
  font-weight: 550;
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.form-success-copy {
  max-width: 42ch;
  color: var(--muted);
  font-size: 0.98rem;
  line-height: 1.6;
}

.form-success .btn {
  margin-top: 0.75rem;
}

.contact-aside {
  display: grid;
  align-content: start;
  gap: 1.5rem;
}

.aside-block {
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}

.aside-label {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.aside-link,
.aside-text {
  display: block;
  margin-top: 0.45rem;
  color: var(--ink);
  font-size: 0.97rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.aside-link {
  text-decoration: underline;
  text-decoration-color: var(--accent-bright);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.aside-link:hover {
  color: var(--accent);
}

.aside-list {
  display: grid;
  gap: 0.5rem;
  padding: 0;
  margin: 0.55rem 0 0;
  list-style: none;
}

.aside-list a {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--ink);
  font-size: 0.97rem;
  transition: color 0.2s ease;
}

.aside-list a span {
  color: var(--accent);
}

.aside-list a:hover {
  color: var(--accent);
}

@media (min-width: 600px) {
  .field-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 920px) {
  .contact-layout {
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.75fr);
    gap: clamp(2.5rem, 5vw, 4.5rem);
  }
}
</style>
