import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname)
  useEffect(() => {
    const handler = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])
  return pathname
}

export default function App() {
  const pathname = usePathname()

  if (pathname === '/privacy') return <Privacy />
  if (pathname === '/terms') return <Terms />

  return (
    <div className="min-h-screen" style={{ background: '#17191D' }}>
      <Nav />
      <main>
        <Hero />
        <About />
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
        <Projects />
        <Skills />
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
        <Certifications />
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
