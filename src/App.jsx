import { useEffect, useState } from 'react'
import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import CustomCursor from './components/effects/CustomCursor'
import ScrollProgress from './components/effects/ScrollProgress'
import Grain from './components/effects/Grain'
import { useLenis } from './hooks/useLenis'
import { useIsTouch, useReducedMotion } from './hooks/useMediaQuery'

export default function App() {
  const [loading, setLoading] = useState(true) // Loader está na tela?
  const [revealed, setRevealed] = useState(false) // cortina começou a subir?
  const reduced = useReducedMotion()
  const isTouch = useIsTouch()

  // Rolagem suave só depois do Loader
  useLenis(!loading && !reduced)

  // Trava a rolagem enquanto o Loader está na tela
  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    <>
      {loading && (
        <Loader onReveal={() => setRevealed(true)} onComplete={() => setLoading(false)} />
      )}
      {/* Efeitos globais: cursor só no PC (no toque não existe mouse) */}
      {!isTouch && <CustomCursor />}
      <ScrollProgress />
      <Grain />
      <Navbar visible={revealed} />
      <main>
        <Hero ready={revealed} />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
