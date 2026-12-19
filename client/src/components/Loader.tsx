import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

export default function Loader({ ready }: { ready: boolean }) {
  const [minDone, setMinDone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMinDone(true), 1100); return () => clearTimeout(t) }, [])
  const done = ready && minDone
  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="loader" role="status" aria-label="Loading" exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
          <div className="loader-mark">{profile.monogram}</div>
          <div className="loader-bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: ready ? 1 : 0.7 }} transition={{ duration: ready ? 0.4 : 2.2, ease: 'easeOut' }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
