import { lazy, Suspense, useRef, useState } from 'react'
import { ArrowDown, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'
import { scrollToId } from '../lib/scroll'
import { useMagnetic } from '../hooks/useMagnetic'
import type { RenderMode } from '../lib/gpu'

const UltraTextScene = lazy(() => import('./UltraTextScene'))

const label: Record<RenderMode, string> = {
  webgpu: 'Ultra Text · WebGPU',
  webgl2: 'Ultra Text · WebGL2 fallback',
  css: 'CSS fallback · 3D unavailable',
}

export default function Hero({ onReady }: { onReady: () => void }) {
  const section = useRef<HTMLElement>(null)
  const [mode, setMode] = useState<RenderMode | null>(null)
  const a = useMagnetic<HTMLButtonElement>(0.25)
  const b = useMagnetic<HTMLButtonElement>(0.25)

  return (
    <section id="home" ref={section} className="hero" aria-label="Introduction">
      <div className="hero-sticky">
        <div className="hero-atmosphere" aria-hidden="true" />
        <Suspense fallback={null}>
          <UltraTextScene scrollTarget={section} onMode={setMode} onReady={onReady} />
        </Suspense>

        {/* Real, accessible heading. Visually hidden while the 3D text is active. */}
        <div className={`hero-fallback ${mode === 'css' ? 'is-visible' : ''}`}>
          <h1 className="hero-h1">{mode === 'css' ? profile.heroWord : <span className="sr-only">{profile.name}, {profile.role}</span>}</h1>
          {mode === 'css' && <p className="hero-tag">{profile.heroTagline}</p>}
        </div>

        <div className="hero-content">
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-cta">
            <button ref={a} className="btn btn-primary" onClick={() => scrollToId('projects')} data-cursor>Explore My Work</button>
            <button ref={b} className="btn btn-ghost" onClick={() => scrollToId('contact')} data-cursor>Let&rsquo;s Connect</button>
          </div>
        </div>

        <div className="hero-meta">
          <span className="meta-item"><MapPin size={14} aria-hidden /> {profile.location}</span>
          <span className="meta-item meta-role">{profile.currentRole}</span>
          {mode && <span className="meta-item meta-backend" title="The rendering backend actually in use">{label[mode]}</span>}
        </div>
        <button className="scroll-cue" onClick={() => scrollToId('about')} aria-label="Scroll to About section">
          <span>Scroll</span><ArrowDown size={16} />
        </button>
      </div>
    </section>
  )
}
