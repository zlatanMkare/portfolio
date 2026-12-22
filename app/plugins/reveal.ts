import type { ObjectDirective } from 'vue'

type RevealValue = number | { delay?: number } | undefined

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

const revealDirective: ObjectDirective<HTMLElement, RevealValue> = {
  getSSRProps() {
    return {}
  },
  mounted(el, binding) {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Elements already on screen are left alone so there is no flash on hydration.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return

    const delay = typeof binding.value === 'number' ? binding.value : binding.value?.delay
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    el.dataset.reveal = 'pending'
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          el.dataset.reveal = 'visible'
          observer.disconnect()
          observers.delete(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    observer.observe(el)
    observers.set(el, observer)
  },
  unmounted(el) {
    observers.get(el)?.disconnect()
    observers.delete(el)
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', revealDirective)
})
