<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    to: string
    variant?: 'primary' | 'secondary'
    size?: 'md' | 'sm'
    download?: boolean
  }>(),
  { variant: 'primary', size: 'md', download: false },
)

const isExternal = computed(
  () => /^(https?:)?\/\//.test(props.to) || props.to.startsWith('mailto:') || props.to.startsWith('tel:'),
)
const isHash = computed(() => props.to.startsWith('#'))
const isFile = computed(() => /\.(pdf|zip|png|jpe?g|svg)$/i.test(props.to))
const isProtocolLink = computed(() => props.to.startsWith('mailto:') || props.to.startsWith('tel:'))
const newTab = computed(() => isExternal.value && !isProtocolLink.value)

const classes = computed(() => ['btn', `btn-${props.variant}`, { 'btn-sm': props.size === 'sm' }])
</script>

<template>
  <NuxtLink v-if="!isExternal && !isHash && !isFile" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <a
    v-else
    :href="to"
    :class="classes"
    :download="download || isFile ? '' : undefined"
    :target="newTab ? '_blank' : undefined"
    :rel="newTab ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
</template>
