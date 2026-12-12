import { navLinks } from './data/navigation'
import useActiveSection from './hooks/useActiveSection'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

// The list of section ids never changes, so it lives outside the component
const sectionIds = navLinks.map((link) => link.id)

export default function App() {
  const active = useActiveSection(sectionIds)

  return (
    <>
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
