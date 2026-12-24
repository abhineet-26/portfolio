import { useLayoutEffect } from 'react'

export function useSectionAnimations() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const headings = [...document.querySelectorAll<HTMLElement>('.section-heading, .hero-stage')]
    const items = [...document.querySelectorAll<HTMLElement>([
      '.project-feature',
      '.skills-grid > li',
      '.leadership-row',
      '.certificate-item',
      '.experience-entry',
      '.about-copy',
      '.about-layout > img',
      '.contact-content > div',
      '.contact-list > li',
      '.hero-caption',
      '.hero-links',
    ].join(', '))]
    const elements = [...headings, ...items]
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('has-entered')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' })

    const revealOnFocus = (event: FocusEvent) => {
      const target = event.currentTarget as HTMLElement
      target.classList.add('has-entered')
      observer.unobserve(target)
    }
    const start = () => {
      elements.forEach((element, index) => {
        element.classList.add(headings.includes(element) ? 'motion-heading' : 'motion-item')
        element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 95}ms`)
        if (media.matches) {
          element.classList.add('has-entered')
        } else if (!element.classList.contains('has-entered')) {
          observer.observe(element)
        }
        element.addEventListener('focusin', revealOnFocus)
      })
    }
    const onPreferenceChange = () => {
      if (media.matches) {
        observer.disconnect()
        elements.forEach((element) => element.classList.add('has-entered'))
      }
    }
    start()
    media.addEventListener('change', onPreferenceChange)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', onPreferenceChange)
      elements.forEach((element) => {
        element.removeEventListener('focusin', revealOnFocus)
        element.classList.remove('motion-heading', 'motion-item', 'has-entered')
        element.style.removeProperty('--reveal-delay')
      })
    }
  }, [])
}
