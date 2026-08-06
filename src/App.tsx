import './index.css'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import WhyEssential from './components/sections/WhyEssential'
import CompareCalc from './components/sections/CompareCalc'
import LifeStages from './components/sections/LifeStages'
import Testimonials from './components/sections/Testimonials'
import FAQ from './components/sections/FAQ'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

import ConsultationModal from './components/ConsultationModal'

function App() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', overflowX: 'hidden' }}>
      <Navbar />
      <main>
        <Hero />
        <WhyEssential />
        <CompareCalc />
        <LifeStages />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ConsultationModal />
    </div>
  )
}

export default App
