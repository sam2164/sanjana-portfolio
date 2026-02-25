import Navbar from "../components/ui/Navbar"
import Hero from "../components/ui/Hero"
import About from "../components/ui/about"
import Education from "../components/ui/Education"
import Projects from "../components/ui/Projects"
import Skills from "../components/ui/Skills"
import Contact from "../components/ui/contact"
import Footer from "../components/ui/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  )
}