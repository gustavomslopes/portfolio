import { useEffect, useState } from 'react'
import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useMediaQuery'

export default function App() {
  const [loading, setLoading] = useState(true) // Loader está na tela?
  const [revealed, setRevealed] = useState(false) // cortina começou a subir?
  const reduced = useReducedMotion()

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
