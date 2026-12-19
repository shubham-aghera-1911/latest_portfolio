import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/gpu'

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

/**
 * Pins a section while the page scrolls vertically and slides its cards sideways,
 * tilting each card in 3D (cover-flow style) as it passes the centre of the screen.
 * Falls back to a normal swipeable row for reduced motion or screens narrower than `pinMin`.
 */
export function useHorizontalScroll(pinMin = 0) {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    const sec = section.current, tr = track.current
    if (!sec || !tr) return
    const items = Array.from(tr.children) as HTMLElement[]
    const sticky = sec.querySelector<HTMLElement>('.hs-sticky')
    let max = 0, active = false, raf = 0

    const reset = () => {
      sec.style.height = ''; tr.style.transform = ''
      items.forEach((i) => { i.style.transform = ''; i.style.opacity = '' })
      if (bar.current) bar.current.style.transform = ''
    }

    const update = () => {
      raf = 0
      if (!active) return
      const vw = window.innerWidth, vh = window.innerHeight
      const span = Math.max(1, sec.offsetHeight - vh)
      const p = clamp(-sec.getBoundingClientRect().top / span, 0, 1)
      const shift = p * max
      tr.style.transform = `translate3d(${-shift}px,0,0)`
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      for (const it of items) {
        const centre = it.offsetLeft + it.offsetWidth / 2 - shift
        const n = clamp((centre - vw / 2) / (vw * 0.55), -1.3, 1.3)
        const a = Math.abs(n)
        it.style.transform = `translateZ(${(-a * 170).toFixed(1)}px) rotateY(${(n * 28).toFixed(2)}deg) scale(${(1 - a * 0.05).toFixed(3)})`
        it.style.opacity = String((1 - Math.min(1, a) * 0.5).toFixed(3))
      }
    }
    const request = () => { if (!raf) raf = requestAnimationFrame(update) }

    const measure = () => {
      active = !prefersReducedMotion() && window.innerWidth >= pinMin
      sec.classList.toggle('hs-on', active)
      sec.classList.toggle('hs-off', !active)
      if (!active) { reset(); return }
      max = Math.max(0, tr.scrollWidth - window.innerWidth)
      sec.style.height = `${Math.round(max + window.innerHeight)}px`
      update()
    }

    // Keyboard focus on an off-screen card: scroll the page so that card slides into view.
    const onFocus = (e: FocusEvent) => {
      if (!active) return
      if (sticky) sticky.scrollLeft = 0
      const it = items.find((i) => i.contains(e.target as Node))
      if (!it) return
      const want = clamp(it.offsetLeft + it.offsetWidth / 2 - window.innerWidth / 2, 0, max)
      const span = sec.offsetHeight - window.innerHeight
      const top = sec.getBoundingClientRect().top + window.scrollY + (max ? (want / max) * span : 0)
      window.scrollTo({ top, behavior: 'auto' })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(tr)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', request, { passive: true })
    sec.addEventListener('focusin', onFocus)
    document.fonts?.ready.then(measure)
    const timers = [400, 1500].map((ms) => setTimeout(measure, ms))
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', request)
      sec.removeEventListener('focusin', onFocus)
      timers.forEach(clearTimeout)
      cancelAnimationFrame(raf)
      reset()
    }
  }, [pinMin])

  return { section, track, bar }
}
