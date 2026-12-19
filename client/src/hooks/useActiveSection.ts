import { useEffect, useState } from 'react'

export const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'exploring', 'contact'] as const
export type SectionId = (typeof SECTION_IDS)[number]

/**
 * Scroll-position based (not IntersectionObserver): lazy-loaded sections are not in the DOM
 * on first render, so observers attached on mount would miss them.
 */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('home')
  useEffect(() => {
    let raf = 0
    const compute = () => {
      raf = 0
      const line = window.innerHeight * 0.4
      let current: SectionId = 'home'
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(compute) }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const timers = [400, 1200, 3000].map((ms) => setTimeout(compute, ms)) // re-check once lazy sections mount
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); timers.forEach(clearTimeout); cancelAnimationFrame(raf) }
  }, [])
  return active
}
