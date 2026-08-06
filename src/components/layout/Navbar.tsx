import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { name: 'Home',         href: '#home'         },
  { name: 'Benefits',     href: '#benefits'     },
  { name: 'Calculator',   href: '#calculator'   },
  { name: 'Life Stages',  href: '#life-stages'  },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ',          href: '#faq'          },
  { name: 'Contact',      href: '#contact'      },
]

const Navbar = () => {
  const [scrolled, setScrolled]         = useState(false)
  const [activeLink, setActiveLink]     = useState('#home')
  const [hoveredLink, setHoveredLink]   = useState<string | null>(null)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      
      const sections = navLinks.map(link => link.href.substring(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveLink(`#${section}`)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 50,
          transition: 'all 0.3s ease',
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: scrolled ? '0 4px 24px rgba(15,61,46,0.1)' : '0 1px 0 rgba(15,61,46,0.06)',
          borderBottom: '1px solid rgba(15,61,46,0.07)',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>

          {/* ── Logo ── */}
          <motion.a href="#home" whileHover={{ scale: 1.03 }} style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0, textDecoration: 'none' }}>
            {/* Shield Icon */}
            <div style={{
              width: 40, height: 40,
              background: '#135c42',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(15,61,46,0.2)',
            }}>
              <svg width="20" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: '18px', color: '#135c42', letterSpacing: '-0.02em' }}>
                Family First
              </div>
              <div style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.08em', color: '#2a785b', textTransform: 'uppercase', marginTop: '1px' }}>
                INSURANCE
              </div>
            </div>
          </motion.a>

          {/* ── Desktop Nav ── */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="desktop-nav">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                onClick={() => setActiveLink(link.href)}
                style={{
                  position: 'relative', padding: '8px 14px',
                  fontSize: '14px', fontWeight: 600,
                  color: activeLink === link.href ? '#0f3d2e' : hoveredLink === link.name ? '#0f3d2e' : '#3d5247',
                  borderRadius: '8px',
                  transition: 'all 0.2s ease',
                }}
              >
                {link.name}
                {activeLink === link.href && (
                  <motion.div
                    layoutId="active-underline"
                    style={{
                      position: 'absolute', bottom: 2, left: '50%',
                      transform: 'translateX(-50%)',
                      height: '2px', width: '20px',
                      background: '#0f3d2e', borderRadius: '999px',
                    }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* ── Right Side ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
            {/* Phone */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="desktop-nav">
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(15,61,46,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Phone size={16} color="#0f3d2e" />
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f3d2e' }}>1800 123 4567</div>
                <div style={{ fontSize: '10px', color: '#5a6b61' }}>24×7 Support</div>
              </div>
            </div>

            {/* CTA Button */}
            <motion.a
              href="#"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault()
                window.dispatchEvent(new Event('open-consultation-modal'))
              }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '10px 22px', borderRadius: '999px',
                background: '#0f3d2e', color: 'white',
                fontSize: '14px', fontWeight: 700,
                boxShadow: '0 4px 16px rgba(15,61,46,0.35)',
                cursor: 'pointer',
                transition: 'box-shadow 0.2s',
                textDecoration: 'none',
              }}
              className="desktop-nav"
            >
              Book Free Consultation
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.a>

            {/* Mobile hamburger */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsMobileOpen(v => !v)}
              style={{
                padding: '8px', borderRadius: '10px', border: '1px solid rgba(15,61,46,0.15)',
                background: 'white', cursor: 'pointer', display: 'none',
              }}
              className="mobile-menu-btn"
            >
              {isMobileOpen ? <X size={22} color="#0f3d2e" /> : <Menu size={22} color="#0f3d2e" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 100, backdropFilter: 'blur(4px)' }}
          >
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'absolute', top: 0, right: 0, height: '100%', width: '280px', background: 'white', padding: '24px', overflowY: 'auto' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <a href="#home" onClick={() => setIsMobileOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                  <div style={{
                    width: 40, height: 40,
                    background: '#135c42',
                    borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(15,61,46,0.2)',
                  }}>
                    <svg width="20" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <div style={{ lineHeight: 1.1 }}>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: '18px', color: '#135c42', letterSpacing: '-0.02em' }}>
                      Family First
                    </div>
                    <div style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.08em', color: '#2a785b', textTransform: 'uppercase', marginTop: '1px' }}>
                      INSURANCE
                    </div>
                  </div>
                </a>
                <button onClick={() => setIsMobileOpen(false)} style={{ background: '#f0f0f0', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer' }}>
                  <X size={20} color="#0f3d2e" />
                </button>
              </div>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navLinks.map(link => (
                  <a key={link.name} href={link.href} onClick={() => setIsMobileOpen(false)}
                    style={{ padding: '12px 16px', borderRadius: '12px', fontWeight: 600, color: '#0f3d2e', fontSize: '15px', transition: 'background 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#e8f5ef')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
              <a href="#" onClick={(e: React.MouseEvent) => {
                e.preventDefault()
                setIsMobileOpen(false)
                window.dispatchEvent(new Event('open-consultation-modal'))
              }} style={{
                display: 'block', marginTop: '24px', textAlign: 'center',
                padding: '14px', borderRadius: '12px', background: '#0f3d2e',
                color: 'white', fontWeight: 700, fontSize: '15px', textDecoration: 'none',
              }}>
                Book Free Consultation →
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1024px) { .desktop-nav { display: none !important; } .mobile-menu-btn { display: flex !important; } }
        @media (min-width: 1025px) { .mobile-menu-btn { display: none !important; } }
      `}</style>
    </>
  )
}

export default Navbar
