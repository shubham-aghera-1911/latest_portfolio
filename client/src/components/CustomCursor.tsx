import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { isCoarsePointer, prefersReducedMotion } from '../lib/gpu'

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isCoarsePointer() || prefersReducedMotion()) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' }), ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY) }
    const over = (e: PointerEvent) => {
      const hot = (e.target as Element).closest('a,button,[data-cursor],input,textarea')
      ring.current?.classList.toggle('is-hot', !!hot)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    return () => { document.documentElement.classList.remove('has-cursor'); window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over) }
  }, [])

  return (<><div ref={ring} className="cursor-ring" aria-hidden /><div ref={dot} className="cursor-dot" aria-hidden /></>)
}
