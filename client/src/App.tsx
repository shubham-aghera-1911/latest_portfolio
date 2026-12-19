import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Footer from './components/Footer'
import SectionTraveller from './components/SectionTraveller'
import { initScroll } from './lib/scroll'
import { prefersReducedMotion } from './lib/gpu'

// Below-the-fold sections are code-split.
const Skills = lazy(() => import('./components/Skills'))
const Projects = lazy(() => import('./components/Projects'))
const Timeline = lazy(() => import('./components/Timeline'))
const CurrentlyExploring = lazy(() => import('./components/CurrentlyExploring'))
const Contact = lazy(() => import('./components/Contact'))
const TechnologyCube = lazy(() => import('./components/TechnologyCube'))

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => initScroll(prefersReducedMotion()), [])
  useEffect(() => { const t = setTimeout(() => setReady(true), 6000); return () => clearTimeout(t) }, []) // never block on a slow GPU init
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Loader ready={ready} />
      <CustomCursor />
      <Navbar />
      <SectionTraveller />
      <Suspense fallback={null}><TechnologyCube /></Suspense>
      <main>
        <Hero onReady={() => setReady(true)} />
        <About />
        <Suspense fallback={null}>
          <Skills />
          <Projects />
          <Timeline />
          <CurrentlyExploring />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
