import Lenis from 'lenis'

let lenis: Lenis | null = null

export function initScroll(reduced: boolean) {
  if (reduced) return () => {}
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
  let raf = 0
  const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop) }
  raf = requestAnimationFrame(loop)
  return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.3 })
  else el.scrollIntoView({ behavior: 'auto' })
  history.replaceState(null, '', `#${id}`)
}
export const scrollToTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo(0, 0))
