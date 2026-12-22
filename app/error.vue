<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)

function goHome() {
  clearError({ redirect: '/' })
}

useHead({
  title: () => (isNotFound.value ? 'Page not found — Job Njoroge' : 'Something went wrong — Job Njoroge'),
})
</script>

<template>
  <div class="error-page">
    <div class="error-glow" aria-hidden="true" />
    <div class="container error-inner">
      <NuxtLink to="/" class="brand brand-lg">
        Job Njoroge<span class="brand-dot" aria-hidden="true">.</span>
      </NuxtLink>
      <p class="error-code">{{ isNotFound ? '404' : 'Error' }}</p>
      <h1 class="error-title">
        {{ isNotFound ? 'This page took a wrong turn.' : 'Something went wrong.' }}
      </h1>
      <p class="error-copy">
        {{
          isNotFound
            ? 'The page you were looking for does not exist or has moved.'
            : 'An unexpected error occurred. Try heading back home.'
        }}
      </p>
      <button type="button" class="btn btn-primary" @click="goHome">
        Back to home <span class="arrow" aria-hidden="true">→</span>
      </button>
    </div>
  </div>
</template>
