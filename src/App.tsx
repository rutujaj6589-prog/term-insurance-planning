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

      {/* ── Mobile sticky bottom CTA bar ── */}
      <div className="mobile-sticky-cta">
        <a
          href="tel:18001234567"
          style={{
            flex: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            padding: '12px 16px', borderRadius: '12px',
            background: 'white', color: '#0f3d2e',
            fontSize: '13px', fontWeight: 700,
            border: '1.5px solid rgba(15,61,46,0.18)',
            textDecoration: 'none',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0f3d2e" strokeWidth="2" strokeLinecap="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/>
          </svg>
          Call Us
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.dispatchEvent(new Event('open-consultation-modal'))
          }}
          style={{
            flex: 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            padding: '12px 16px', borderRadius: '12px',
            background: '#0f3d2e', color: 'white',
            fontSize: '13px', fontWeight: 700,
            textDecoration: 'none',
            boxShadow: '0 4px 14px rgba(15,61,46,0.35)',
          }}
        >
          Book Free Consultation
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </div>
  )
}

export default App
