import { onMounted, onBeforeUnmount } from 'vue'

/**
 * Lightweight IntersectionObserver helper for subtle fade-up reveal animations.
 * Automatically reveals immediately when prefers-reduced-motion is enabled.
 */
export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  const revealAll = (elements: NodeListOf<Element>) => {
    elements.forEach((el) => el.classList.add('is-visible'))
  }

  onMounted(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!elements.length) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      revealAll(elements)
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    elements.forEach((el) => observer?.observe(el))
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })
}
