import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { navLinks } from './data/content'
import useActiveSection from './hooks/useActiveSection'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const ids = [...navLinks.map((l) => l.id), 'contact']

export default function App() {
  const active = useActiveSection(ids)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only z-[200] rounded bg-teal px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Lewati ke konten</a>
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-teal-soft" />
      <Cursor />
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Certificates />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
