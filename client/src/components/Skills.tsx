import { useRef } from 'react'
import { Code2, Database, Layout, Server, Sparkles, Wrench } from 'lucide-react'
import { skillGroups } from '../data/portfolio'
import { isCoarsePointer, prefersReducedMotion } from '../lib/gpu'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

const icons = { code: Code2, layout: Layout, server: Server, database: Database, wrench: Wrench, sparkles: Sparkles }

function Group({ g }: { g: (typeof skillGroups)[number] }) {
  const ref = useRef<HTMLElement>(null)
  const Icon = icons[g.icon]
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || isCoarsePointer() || prefersReducedMotion()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 8}deg`); el.style.setProperty('--rx', `${-y * 8}deg`)
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`); el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const leave = () => { ref.current?.style.setProperty('--ry', '0deg'); ref.current?.style.setProperty('--rx', '0deg') }
  return (
    <article ref={ref} className="skill-group" onPointerMove={move} onPointerLeave={leave}>
      <div className="skill-icon"><Icon size={20} aria-hidden /></div>
      <h3>{g.title}</h3>
      <p className="skill-blurb">{g.blurb}</p>
      <ul>{g.items.map((s) => <li key={s} tabIndex={0}>{s}</li>)}</ul>
    </article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead id="skills" title="My toolkit." />
        <div className="skills-grid">{skillGroups.map((g, i) => <Reveal key={g.id} delay={(i % 3) * 0.07}><Group g={g} /></Reveal>)}</div>
      </div>
    </section>
  )
}
