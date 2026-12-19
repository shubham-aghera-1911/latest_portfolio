import type { WebGPURenderer } from 'three/webgpu'

export type RenderMode = 'webgpu' | 'webgl2' | 'css'

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isCoarsePointer = () => window.matchMedia('(pointer: coarse)').matches
export const isSmallScreen = () => window.innerWidth < 768

/** Reads which backend Three's WebGPURenderer actually ended up using (no guessing). */
export function backendOf(renderer: WebGPURenderer): RenderMode {
  const b = (renderer as unknown as { backend?: { isWebGPUBackend?: boolean } }).backend
  return b?.isWebGPUBackend ? 'webgpu' : 'webgl2'
}

export async function createRenderer(host: HTMLElement) {
  const { WebGPURenderer } = await import('three/webgpu')
  const renderer = new WebGPURenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  await renderer.init()
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmallScreen() ? 1.5 : 2))
  const el = renderer.domElement
  el.setAttribute('aria-hidden', 'true')
  el.style.cssText = 'display:block;width:100%;height:100%'
  host.appendChild(el)
  return { renderer, mode: backendOf(renderer) }
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
