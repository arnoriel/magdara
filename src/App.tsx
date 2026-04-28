import './index.css'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Marquee from './sections/Marquee'
import Collections from './sections/Collections'
import Craftsmanship from './sections/Craftsmanship'
import Lookbook from './sections/Lookbook'
import Testimonials from './sections/Testimonials'
import About from './sections/About'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Craftsmanship />
        <Lookbook />
        <Testimonials />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
