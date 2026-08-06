import { motion } from 'framer-motion'
import { ShieldCheck, Users, Calculator } from 'lucide-react'
import familyImg from '../../assets/family_hero.png'

/* ── Floating badge card ── */
type FloatCardProps = {
  icon: React.ReactNode
  title: string
  subtitle: string
  style?: React.CSSProperties
  delay?: number
  className?: string
}

const FloatCard = ({ icon, title, subtitle, style, delay = 0, className }: FloatCardProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, scale: 0.8, y: 8 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay, type: 'spring', stiffness: 200, damping: 20 }}
    style={{
      position: 'absolute',
      background: 'rgba(255,255,255,0.97)',
      borderRadius: '12px',
      padding: '9px 13px',
      display: 'flex', alignItems: 'center', gap: '10px',
      boxShadow: '0 6px 24px rgba(0,0,0,0.10)',
      border: '1px solid rgba(255,255,255,0.9)',
      backdropFilter: 'blur(12px)',
      zIndex: 20,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <div style={{
      width: 30, height: 30, borderRadius: '8px',
      background: 'linear-gradient(135deg,#0f3d2e,#1a5c42)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: '11px', fontWeight: 700, color: '#0f3d2e', lineHeight: 1.2 }}>{title}</div>
      <div style={{ fontSize: '10px', color: '#6b7c73', marginTop: '1px' }}>{subtitle}</div>
    </div>
  </motion.div>
)

/* ── Avatar group ── */
const AvatarGroup = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <div style={{ display: 'flex' }}>
      {['#4a90d9','#e67e5a','#5abd8c','#f0c040','#b57ed4'].map((c, i) => (
        <div key={i} style={{
          width: 28, height: 28, borderRadius: '50%',
          background: c, border: '2px solid white',
          marginLeft: i === 0 ? 0 : -9,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', fontWeight: 700, color: 'white',
        }}>
          {['R','S','P','A','M'][i]}
        </div>
      ))}
    </div>
    <div>
      <div style={{ fontSize: '12px', fontWeight: 700, color: '#1c2e25' }}>50,000+ Families Trust Us</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
        {[1,2,3,4,5].map(s => <span key={s} style={{ color: '#f5a623', fontSize: '11px' }}>★</span>)}
        <span style={{ fontSize: '10px', color: '#5a6b61', fontWeight: 600, marginLeft: '2px' }}>4.9/5</span>
      </div>
    </div>
  </div>
)

/* ── Trust bar ── */
const trustItems = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f3d2e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    title: 'Expert Advisors',
    sub: 'Certified Professionals',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f3d2e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Fast Claim Support',
    sub: '24×7 Assistance',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f3d2e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: 'Simple & Secure',
    sub: '100% Digital Process',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f3d2e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
      </svg>
    ),
    title: '15+ Years of Trust',
    sub: 'In Insurance Industry',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f3d2e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Privacy Protected',
    sub: 'Your Data is Safe',
  },
]

const Hero = () => {
  return (
    <>
      <style>{`
        html, body { overflow: auto; height: auto; }
        .hero-visual .hero-float-grid {
          display: none;
        }
        .hero-visual .hero-float-desktop {
          display: block;
        }
        @media (max-width: 1024px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .hero-grid > div:first-child { padding-right: 0 !important; }
          .hero-visual {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: flex-start !important;
            position: relative !important;
            width: 100% !important;
            height: auto !important;
            min-height: auto !important;
            padding: 32px 0 !important;
          }
          .hero-visual > div:not(.hero-image-container):not(.hero-float-grid):not(.hero-float-desktop),
          .hero-visual > svg,
          .hero-visual .hero-image-badge {
            display: none !important;
          }
          .hero-image-container {
            position: relative !important;
            width: min(92vw, 420px) !important;
            max-width: 420px !important;
            height: auto !important;
            left: 50% !important;
            top: 0 !important;
            transform: translateX(-50%) !important;
          }
          .hero-image-container img { height: auto !important; }
          .hero-visual .hero-float-grid {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 14px !important;
            width: min(92vw, 760px) !important;
            max-width: 760px !important;
            margin: 20px auto 0 !important;
          }
          .hero-visual .hero-float-desktop {
            display: none !important;
          }
          .hero-visual .hero-bg-shape {
            display: none !important;
          }
          .hero-visual .hero-float-grid .hero-float-card {
            position: static !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            transform: none !important;
            top: auto !important;
            left: auto !important;
            right: auto !important;
          }
          .hero-visual .hero-float-grid .hero-float-card > div {
            white-space: normal !important;
          }
        }
        @media (max-width: 640px) {
          .hero-grid { gap: 24px !important; }
        }
      `}</style>

      {/*
        ══════════════════════════════════════════
          FULL PAGE WRAPPER — everything in 100vh
        ══════════════════════════════════════════
      */}
      <div id="home" style={{
        minHeight: 'calc(100vh - 72px)',
        display: 'flex',
        flexDirection: 'column',
        background: '#f5f0e7',
        paddingTop: '72px',
        position: 'relative',
      }}>

        {/* ── HERO CONTENT (flex: 1 to fill space) ── */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div className="container" style={{ width: '100%' }}>
            <div className="hero-grid" style={{
              display: 'grid',
              gridTemplateColumns: '48% 52%',
              alignItems: 'center',
              gap: '0',
            }}>

              {/* ══════════ LEFT COLUMN ══════════ */}
              <div style={{ paddingRight: '24px' }}>

                {/* Trust badge */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    background: 'rgba(15,61,46,0.08)', border: '1px solid rgba(15,61,46,0.15)',
                    borderRadius: '999px', padding: '5px 14px', margin: '12px 0 18px',
                  }}
                >
                  <Users size={13} color="#0f3d2e" />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f3d2e' }}>
                    Trusted by 50,000+ Families
                  </span>
                </motion.div>

                {/* H1 */}
                <motion.h1
                  initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.55 }}
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(32px, 3.8vw, 52px)',
                    fontWeight: 900, lineHeight: 1.08,
                    color: '#1c2416',
                    marginBottom: '14px',
                  }}
                >
                  A Promise Today,<br />
                  <span style={{ color: '#0f3d2e' }}>Security Forever.</span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.55 }}
                  style={{
                    fontSize: '14px', color: '#5a6b61', lineHeight: 1.65,
                    maxWidth: '420px', marginBottom: '24px',
                  }}
                >
                  Term Insurance that protects your family's tomorrow<br />
                  with high coverage, low premiums and complete peace of mind.
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.26, duration: 0.5 }}
                  style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '28px' }}
                >
                  <motion.a
                    href="#"
                    onClick={(e: React.MouseEvent) => {
                      e.preventDefault()
                      window.dispatchEvent(new Event('open-consultation-modal'))
                    }}
                    whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '7px',
                      padding: '11px 24px', borderRadius: '999px',
                      background: '#0f3d2e', color: 'white',
                      fontSize: '14px', fontWeight: 700,
                      boxShadow: '0 6px 18px rgba(15,61,46,0.35)',
                      textDecoration: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Book Free Consultation
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </motion.a>

                  <motion.a
                    href="#calculator" whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '7px',
                      padding: '11px 22px', borderRadius: '999px',
                      background: 'white', color: '#0f3d2e',
                      fontSize: '14px', fontWeight: 700,
                      border: '1.5px solid rgba(15,61,46,0.18)',
                      boxShadow: '0 3px 10px rgba(15,61,46,0.08)',
                      textDecoration: 'none',
                    }}
                  >
                    <Calculator size={14} />
                    Calculate Premium
                  </motion.a>
                </motion.div>

                {/* Avatar group */}
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                >
                  <AvatarGroup />
                </motion.div>
              </div>

              {/* ══════════ RIGHT COLUMN ══════════ */}
              <div className="hero-visual" style={{ position: 'relative', height: '480px' }}>


                {/* Peach / tan circle — top-left */}
                <div className="hero-bg-shape" style={{
                  position: 'absolute',
                  top: '12%', left: '15%',
                  width: '120px', height: '120px',
                  borderRadius: '50%',
                  background: 'rgba(200,169,110,0.55)',
                  zIndex: 2,
                }} />

                {/* Smaller peach circle */}
                <div className="hero-bg-shape" style={{
                  position: 'absolute',
                  top: '25%', left: '5%',
                  width: '70px', height: '70px',
                  borderRadius: '50%',
                  background: 'rgba(200,169,110,0.35)',
                  zIndex: 2,
                }} />

                {/* Leaf botanical — far right */}
                <svg
                  className="hero-bg-shape"
                  style={{ position: 'absolute', right: '-15px', top: '25%', zIndex: 3, opacity: 0.85 }}
                  width="100" height="200" viewBox="0 0 80 160" fill="none"
                >
                  <path d="M40 150 C40 150 70 110 65 70 C60 30 40 10 40 10 C40 10 20 30 15 70 C10 110 40 150 40 150Z" fill="#1a5c42" opacity="0.9"/>
                  <path d="M40 150 C40 150 65 115 62 78 C59 42 40 20 40 20" stroke="#0f3d2e" strokeWidth="1.5" fill="none" opacity="0.6"/>
                </svg>

                {/* Family image — perfectly matched to green circle size and centered */}
                <div className="hero-image-container" style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '420px', height: '420px',
                  zIndex: 8,
                }}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.65 }}
                    style={{
                      width: '100%', height: '100%',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      background: '#0f3d2e',
                    }}
                  >
                    <img
                      src={familyImg}
                      alt="Happy Indian Family"
                      style={{
                        width: '100%', height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center center',
                        display: 'block',
                      }}
                    />
                  </motion.div>
                </div>

                <div className="hero-float-desktop">
                  {/* ── TOP-LEFT: High Coverage ── */}
                  <FloatCard
                    icon={<ShieldCheck size={14} color="white" />}
                    title="High Coverage"
                    subtitle="Upto ₹5 Crore"
                    style={{ top: '8%', left: '5%' }}
                    delay={0.5}
                  />

                  {/* ── TOP-RIGHT: Claim Settlement ── */}
                  <FloatCard
                    icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
                    title="Claim Settlement"
                    subtitle="98% Success Ratio"
                    style={{ top: '8%', right: '5%' }}
                    delay={0.62}
                  />

                  {/* ── BOTTOM-LEFT: IRDAI Approved ── */}
                  <FloatCard
                    icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
                    title="IRDAI Approved"
                    subtitle="Secure & Safe"
                    style={{ top: '50%', left: '2%', transform: 'translateY(-50%)' }}
                    delay={0.75}
                  />

                  {/* ── BOTTOM-RIGHT: Trusted by ── */}
                  <FloatCard
                    icon={<Users size={14} color="white" />}
                    title="Trusted by"
                    subtitle="50,000+ Families"
                    style={{ top: '50%', right: '2%', transform: 'translateY(-50%)' }}
                    delay={0.88}
                  />
                </div>

                <div className="hero-float-grid" style={{ position: 'relative', width: '100%', maxWidth: '760px', marginTop: '24px' }}>
                  <FloatCard
                    className="hero-float-card"
                    icon={<ShieldCheck size={14} color="white" />}
                    title="High Coverage"
                    subtitle="Upto ₹5 Crore"
                    style={{ position: 'static', width: '100%', whiteSpace: 'normal' }}
                    delay={0.5}
                  />
                  <FloatCard
                    className="hero-float-card"
                    icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
                    title="Claim Settlement"
                    subtitle="98% Success Ratio"
                    style={{ position: 'static', width: '100%', whiteSpace: 'normal' }}
                    delay={0.62}
                  />
                  <FloatCard
                    className="hero-float-card"
                    icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
                    title="IRDAI Approved"
                    subtitle="Secure & Safe"
                    style={{ position: 'static', width: '100%', whiteSpace: 'normal' }}
                    delay={0.75}
                  />
                  <FloatCard
                    className="hero-float-card"
                    icon={<Users size={14} color="white" />}
                    title="Trusted by"
                    subtitle="50,000+ Families"
                    style={{ position: 'static', width: '100%', whiteSpace: 'normal' }}
                    delay={0.88}
                  />
                </div>

                {/* ── Shield badge — sits exactly on bottom edge of circular image, half-out ── */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.05, type: 'spring', stiffness: 220 }}
                  style={{
                    position: 'absolute',
                    /* image is 420px tall, centered at top:50% of 480px container = top:30px
                       image bottom edge = 30px + 420px = 450px from top of column
                       badge is 68px tall, so top = 450px - 34px = 416px (half overlap) */
                    top: '416px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 68, height: 68, borderRadius: '50%',
                    background: '#0f3d2e',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 8px 28px rgba(15,61,46,0.50)',
                    zIndex: 30,
                    border: '4px solid white',
                  }}
                >
                  <ShieldCheck size={30} color="white" strokeWidth={2} />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* ── TRUST BAR — Floating Pill Card ── */}
        <div style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '92%',
          maxWidth: '1200px',
          background: 'white',
          borderRadius: '20px',
          padding: '14px 28px',
          boxShadow: '0 12px 40px rgba(0,0,0,0.07)',
          zIndex: 20,
          border: '1px solid rgba(0,0,0,0.05)',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            {trustItems.map((item, i) => (
              <motion.div
                key={i}
                className={i === 0 ? 'hero-trust-item hero-trust-item-expert' : 'hero-trust-item'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.07 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '11px',
                  flex: 1,
                  paddingLeft: i === 0 ? 0 : '20px',
                  paddingRight: i === trustItems.length - 1 ? 0 : '20px',
                  borderRight: i < trustItems.length - 1 ? '1px solid #eaece9' : 'none',
                }}
              >
                {/* Icon circle — peach/tan tint */}
                <div style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'rgba(218,168,111,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#1c2e25', lineHeight: 1.25 }}>{item.title}</div>
                  <div style={{ fontSize: '11px', color: '#6b7c73', fontWeight: 500, marginTop: '2px' }}>{item.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </>
  )
}

export default Hero
