import { useRef } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import { isCoarsePointer, prefersReducedMotion } from '../lib/gpu'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

const statusLabel = { completed: 'Completed', 'in-development': 'In development', concept: 'Concept', unspecified: '' }

function LinkBtn({ href, label, icon, kind }: { href: string; label: string; icon: React.ReactNode; kind: string }) {
  if (!href) return <span className="link-btn is-disabled" aria-disabled="true" title={`${kind} link coming soon`}>{icon}{label} <em>soon</em></span>
  return <a className="link-btn" href={href} target="_blank" rel="noopener noreferrer" data-cursor>{icon}{label}</a>
}

function Art({ p }: { p: Project }) {
  const initials = p.name.split(/[\s—]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('')
  if (p.thumbnail) return <img src={p.thumbnail} alt={`${p.name} preview`} loading="lazy" decoding="async" />
  return (
    <div className="art" style={{ ['--accent' as string]: p.accent }} role="img" aria-label={`${p.name} preview placeholder`}>
      <span className="art-grid" /><span className="art-orb" /><b>{initials}</b><small>Preview coming soon</small>
    </div>
  )
}

function Card({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || isCoarsePointer() || prefersReducedMotion()) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`)
    el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 7}deg`)
  }
  const leave = () => { ref.current?.style.setProperty('--ry', '0deg'); ref.current?.style.setProperty('--rx', '0deg') }
  return (
    <Reveal>
      <article className={`project ${index % 2 ? 'is-flip' : ''}`}>
        <div ref={ref} className="project-media" onPointerMove={move} onPointerLeave={leave} data-cursor><Art p={p} /></div>
        <div className="project-body">
          <div className="project-meta">
            <span className="index">{String(index + 1).padStart(2, '0')}</span>
            {p.status !== 'unspecified' && <span className={`status status-${p.status}`}>{statusLabel[p.status]}</span>}
          </div>
          <h3>{p.name}</h3>
          <p className="project-tagline">{p.tagline}</p>
          <p>{p.description}</p>
          {p.statusNote && <p className="note">{p.statusNote}</p>}
          {p.technologies.length > 0
            ? <ul className="tags" aria-label="Technologies">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
            : <p className="note">Tech stack to be added.</p>}
          <div className="project-links">
            <LinkBtn href={p.githubUrl} label="GitHub" kind="GitHub" icon={<Github size={16} aria-hidden />} />
            <LinkBtn href={p.liveUrl} label="Live demo" kind="Live demo" icon={<ArrowUpRight size={16} aria-hidden />} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead id="projects" title="Selected work." />
        <div className="projects">{projects.filter((p) => p.featured).map((p, i) => <Card key={p.id} p={p} index={i} />)}</div>
      </div>
    </section>
  )
}
