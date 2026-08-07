import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const benefits = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
    color: '#0f3d2e',
    bg: 'linear-gradient(135deg, rgba(15,61,46,0.12), rgba(15,61,46,0.05))',
    glow: 'rgba(15,61,46,0.18)',
    title: 'High Life Cover',
    desc: 'Get maximum coverage at affordable premiums.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    color: '#c8922a',
    bg: 'linear-gradient(135deg, rgba(200,146,42,0.13), rgba(200,146,42,0.05))',
    glow: 'rgba(200,146,42,0.20)',
    title: 'Affordable Premium',
    desc: 'Low cost, high benefit protection for your family.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="9" y1="13" x2="15" y2="13"/>
        <line x1="9" y1="17" x2="12" y2="17"/>
      </svg>
    ),
    color: '#3b7dd8',
    bg: 'linear-gradient(135deg, rgba(59,125,216,0.12), rgba(59,125,216,0.04))',
    glow: 'rgba(59,125,216,0.18)',
    title: 'Tax Benefits',
    desc: 'Save tax up to ₹46,800 under Section 80C.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    color: '#c8922a',
    bg: 'linear-gradient(135deg, rgba(200,146,42,0.13), rgba(200,146,42,0.05))',
    glow: 'rgba(200,146,42,0.20)',
    title: 'Financial Security',
    desc: 'Ensure long-term financial stability.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    color: '#0f3d2e',
    bg: 'linear-gradient(135deg, rgba(15,61,46,0.12), rgba(15,61,46,0.05))',
    glow: 'rgba(15,61,46,0.18)',
    title: 'Income Replacement',
    desc: 'Replace your income for your loved ones.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    color: '#3b9e7e',
    bg: 'linear-gradient(135deg, rgba(59,158,126,0.12), rgba(59,158,126,0.04))',
    glow: 'rgba(59,158,126,0.18)',
    title: 'Family Protection',
    desc: "Secure your family's future and dreams.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    color: '#e07b39',
    bg: 'linear-gradient(135deg, rgba(224,123,57,0.12), rgba(224,123,57,0.04))',
    glow: 'rgba(224,123,57,0.18)',
    title: 'Flexible Tenure',
    desc: 'Choose policy term as per your life stage.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    color: '#f5a623',
    bg: 'linear-gradient(135deg, rgba(245,166,35,0.13), rgba(245,166,35,0.05))',
    glow: 'rgba(245,166,35,0.22)',
    title: 'Quick Settlement',
    desc: 'Fast claim process, when needed most.',
  },
]

/* ── Single benefit card ── */
const BenefitCard = ({ b, i }: { b: typeof benefits[0]; i: number }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover="hover"
      style={{ position: 'relative' }}
    >
      {/* Glow on hover */}
      <motion.div
        variants={{ hover: { opacity: 1, scale: 1.08 } }}
        initial={{ opacity: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        style={{
          position: 'absolute', inset: '-2px',
          borderRadius: '20px',
          background: `radial-gradient(ellipse at 50% 0%, ${b.glow} 0%, transparent 70%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <motion.div
        variants={{
          hover: {
            y: -7,
            boxShadow: `0 20px 48px ${b.glow}, 0 4px 16px rgba(0,0,0,0.07)`,
            borderColor: `${b.color}28`,
          },
        }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="benefit-card"
        style={{
          position: 'relative', zIndex: 1,
          background: 'white',
          borderRadius: '20px',
          padding: '28px 16px 22px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',       /* ← center */
          textAlign: 'center',        /* ← center */
          gap: '12px',
          boxShadow: '0 2px 14px rgba(0,0,0,0.06)',
          border: '1.5px solid rgba(0,0,0,0.05)',
          cursor: 'default',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        {/* Subtle top color strip */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
          background: `linear-gradient(90deg, transparent, ${b.color}, transparent)`,
          borderRadius: '20px 20px 0 0',
          opacity: 0.5,
        }} />

        {/* Icon wrapper with spin-in animation */}
        <motion.div
          variants={{ hover: { rotate: [0, -8, 8, 0], scale: 1.12 } }}
          transition={{ duration: 0.45 }}
          className="benefit-icon"
          style={{
            width: 58, height: 58,
            borderRadius: '50%',
            background: b.bg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            color: b.color,
            boxShadow: `0 4px 16px ${b.glow}`,
          }}
        >
          {b.icon}
        </motion.div>

        {/* Title */}
        <motion.div
          variants={{ hover: { color: b.color } }}
          transition={{ duration: 0.2 }}
          className="benefit-title"
          style={{
            fontSize: '13px',
            fontWeight: 700,
            color: '#1c2e25',
            lineHeight: 1.3,
          }}
        >
          {b.title}
        </motion.div>

        {/* Desc */}
        <div className="benefit-desc" style={{
          fontSize: '11.5px',
          color: '#7a8c82',
          lineHeight: 1.6,
          fontWeight: 400,
        }}>
          {b.desc}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Section ── */
const WhyEssential = () => {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-40px' })

  return (
    <section id="benefits" style={{
      background: 'linear-gradient(180deg, #faf8f4 0%, #f0ede4 100%)',
      padding: '72px 0 64px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        @media (max-width: 1200px) {
          .why-essential-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
        @media (max-width: 900px) {
          .why-essential-grid { grid-template-columns: repeat(4, 1fr) !important; gap: 12px !important; }
          .benefit-card { padding: 22px 12px 18px !important; }
        }
        @media (max-width: 640px) {
          .why-essential-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
          .benefit-card { padding: 20px 10px 16px !important; }
          .benefit-icon { width: 48px !important; height: 48px !important; }
          .benefit-title { font-size: 12px !important; }
          .benefit-desc { font-size: 11px !important; }
        }
        @media (max-width: 375px) {
          .why-essential-grid { grid-template-columns: 1fr 1fr !important; gap: 10px !important; }
        }
      `}</style>

      {/* Background decorative circles */}
      <div style={{
        position: 'absolute', top: '-80px', left: '-80px',
        width: '320px', height: '320px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,146,42,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-60px', right: '-60px',
        width: '280px', height: '280px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(15,61,46,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Leaf — top right */}
      <svg
        style={{ position: 'absolute', right: 8, top: 0, opacity: 0.13, pointerEvents: 'none' }}
        width="110" height="190" viewBox="0 0 70 150" fill="none"
      >
        <path d="M35 145C35 145 62 108 58 68C54 28 35 6 35 6C35 6 16 28 12 68C8 108 35 145 35 145Z" fill="#1a5c42"/>
        <path d="M35 145 C55 112 56 82 35 14" stroke="#0f3d2e" strokeWidth="1.2" fill="none"/>
      </svg>

      <div className="container" style={{ width: '100%' }}>

        {/* ── Heading ── */}
        <div ref={headRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ textAlign: 'center', marginBottom: '44px' }}
          >
            {/* Pill label above heading */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={headInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1, duration: 0.4 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: 'rgba(15,61,46,0.07)',
                border: '1px solid rgba(15,61,46,0.12)',
                borderRadius: '999px', padding: '4px 14px',
                fontSize: '11px', fontWeight: 700, color: '#0f3d2e',
                letterSpacing: '0.5px', textTransform: 'uppercase',
                marginBottom: '14px',
              }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="#0f3d2e">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              Key Benefits
            </motion.div>

            <h2 style={{
              fontSize: 'clamp(24px, 2.6vw, 34px)',
              fontWeight: 800,
              color: '#1c2416',
              letterSpacing: '-0.4px',
              lineHeight: 1.2,
              margin: 0,
            }}>
              Why Term Insurance is{' '}
              <span style={{
                color: '#c8922a',
                position: 'relative',
                display: 'inline-block',
              }}>
                Essential?
                {/* underline squiggle */}
                <motion.svg
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={headInView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
                  style={{ position: 'absolute', bottom: '-6px', left: 0, width: '100%', height: '6px' }}
                  viewBox="0 0 120 6" fill="none"
                >
                  <motion.path
                    d="M2 4 Q30 1 60 4 Q90 7 118 4"
                    stroke="#c8922a" strokeWidth="2.2" strokeLinecap="round" fill="none"
                    initial={{ pathLength: 0 }}
                    animate={headInView ? { pathLength: 1 } : {}}
                    transition={{ delay: 0.5, duration: 0.7 }}
                  />
                </motion.svg>
              </span>
            </h2>
          </motion.div>
        </div>

        {/* ── Cards grid ── */}
        <div className="why-essential-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '14px',
          alignItems: 'stretch',
        }}>
          {benefits.map((b, i) => (
            <BenefitCard key={b.title} b={b} i={i} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyEssential
