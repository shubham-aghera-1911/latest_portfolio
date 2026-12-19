import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Braces } from 'lucide-react'
import { SECTION_IDS, useActiveSection } from '../hooks/useActiveSection'

/** Tiny "developer" chip that travels across the bottom edge as you change sections. */
export default function SectionTraveller() {
  const active = useActiveSection()
  const idx = SECTION_IDS.indexOf(active)
  const prev = useRef(idx)
  const dir = idx >= prev.current ? 1 : -1 // 1 = moving left→right (scrolling down)
  prev.current = idx
  const visible = idx > 0
  const pct = visible ? ((idx - 1) / (SECTION_IDS.length - 2)) * 100 : 0
  return (
    <div className="traveller-track" aria-hidden="true">
      <motion.div className="traveller" initial={false}
        animate={{ left: `${pct}%`, x: `-${pct}%`, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 90, damping: 16 }}>
        <motion.span className="traveller-icon" animate={{ scaleX: dir }} transition={{ duration: 0.3 }}><Braces size={14} /></motion.span>
        <span className="traveller-text">cd ./{active}<i className="caret" /></span>
      </motion.div>
    </div>
  )
}
