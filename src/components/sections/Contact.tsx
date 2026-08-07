import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const checks = [
  '100% Secure Process',
  'No Hidden Charges',
  'Expert Guidance',
  'Best Plans for You',
]

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" ref={ref} style={{
      background: 'linear-gradient(135deg,#f5f0e6 0%,#ede4d0 50%,#f0e8d5 100%)',
      padding: '0 0 90px',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '360px',
    }}>
      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-center-col { display: none !important; }
          .contact-actions { flex-direction: column !important; align-items: stretch !important; }
          .contact-actions a { text-align: center; justify-content: center; }
          .contact-checklist { flex-direction: row !important; flex-wrap: wrap !important; }
          .contact-checklist > div { flex: 1; min-width: 140px; }
        }
        @media (max-width: 640px) {
          .contact-heading-h2 { font-size: 28px !important; }
          .contact-actions a { font-size: 13px !important; padding: 12px 20px !important; }
        }
      `}</style>

      {/* decorative blobs */}
      <div style={{ position:'absolute',top:'-60px',left:'-60px',width:'280px',height:'280px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.18) 0%,transparent 70%)',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',bottom:'-40px',left:'30%',width:'200px',height:'200px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.12) 0%,transparent 70%)',pointerEvents:'none' }}/>

      {/* leaf top-left */}
      <svg style={{ position:'absolute',left:0,top:0,opacity:0.55,pointerEvents:'none' }} width="90" height="180" viewBox="0 0 60 140" fill="none">
        <path d="M30 135C30 135 55 100 52 62C49 24 30 5 30 5C30 5 11 24 8 62C5 100 30 135 30 135Z" fill="#1a5c42"/>
        <path d="M30 135 C48 105 50 76 30 10" stroke="#0f3d2e" strokeWidth="1.2" fill="none" opacity="0.6"/>
      </svg>

      {/* leaf bottom-right */}
      <svg style={{ position:'absolute',right:0,bottom:0,opacity:0.45,pointerEvents:'none',transform:'rotate(180deg)' }} width="80" height="160" viewBox="0 0 60 140" fill="none">
        <path d="M30 135C30 135 55 100 52 62C49 24 30 5 30 5C30 5 11 24 8 62C5 100 30 135 30 135Z" fill="#1a5c42"/>
      </svg>

      <div className="container" style={{ width:'100%', padding:'72px 0 0' }}>
        
        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.55 }}
          style={{ marginBottom:'56px', textAlign:'center' }}
        >
          <motion.div
            initial={{ opacity:0, scale:0.85 }} animate={inView ? { opacity:1, scale:1 } : {}}
            transition={{ delay:0.1 }}
            style={{
              display:'inline-flex', alignItems:'center', gap:'6px',
              background:'rgba(15,61,46,0.07)', border:'1px solid rgba(15,61,46,0.12)',
              borderRadius:'999px', padding:'4px 14px', marginBottom:'14px',
              fontSize:'11px', fontWeight:700, color:'#0f3d2e',
              letterSpacing:'0.5px', textTransform:'uppercase' as const,
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#0f3d2e">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Contact Us
          </motion.div>
          <h2 style={{ fontSize:'clamp(24px,2.6vw,34px)', fontWeight:800, color:'#1c2416', letterSpacing:'-0.4px', lineHeight:1.2, margin:0 }}>
            Ready to Protect Your{' '}
            <span style={{ color:'#c8922a', position:'relative', display:'inline-block' }}>
              Family?
              <motion.svg style={{ position:'absolute',bottom:'-6px',left:0,width:'100%',height:'6px' }} viewBox="0 0 160 6" fill="none">
                <motion.path d="M2 4 Q40 1 80 4 Q120 7 158 4" stroke="#c8922a" strokeWidth="2.2" strokeLinecap="round" fill="none"
                  initial={{ pathLength:0,opacity:0 }} animate={inView ? { pathLength:1,opacity:1 } : {}}
                  transition={{ delay:0.6, duration:0.8 }}/>
              </motion.svg>
            </span>
          </h2>
        </motion.div>

        <div className="contact-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          alignItems: 'center',
          gap: '40px',
        }}>

          {/* ── LEFT: text + buttons ── */}
          <motion.div
            initial={{ opacity:0, x:-40 }}
            animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ duration:0.6, ease:'easeOut' }}
          >
            <motion.p
              initial={{ opacity:0, y:-10 }}
              animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.1 }}
              style={{
                fontSize:'11px', fontWeight:700, letterSpacing:'1.5px',
                textTransform:'uppercase' as const,
                color:'#0f3d2e', marginBottom:'12px',
                display:'flex', alignItems:'center', gap:'6px',
              }}
            >
              <span style={{ width:20, height:1, background:'#0f3d2e', display:'inline-block' }}/>
              Don't Wait for Tomorrow
            </motion.p>

            <motion.h2
              initial={{ opacity:0, y:16 }}
              animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.15, duration:0.55 }}
              style={{
                fontSize:'clamp(28px,3.2vw,42px)', fontWeight:900,
                color:'#1c2416', lineHeight:1.15, margin:'0 0 10px 0',
                letterSpacing:'-0.5px',
              }}
            >
              Secure Your Family,<br/>
              Secure Their{' '}
              <span style={{ color:'#c8922a' }}>Future.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.22 }}
              style={{ fontSize:'14px', color:'#5a6b61', marginBottom:'28px', lineHeight:1.6 }}
            >
              Take the first step towards a worry-free life.
            </motion.p>

            <motion.div
              className="contact-actions"
              initial={{ opacity:0, y:10 }}
              animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.3 }}
              style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}
            >
              <motion.a
                href="tel:18001234567"
                whileHover={{ scale:1.04, y:-2, boxShadow:'0 10px 28px rgba(15,61,46,0.30)' }}
                whileTap={{ scale:0.97 }}
                style={{
                  display:'inline-flex', alignItems:'center', gap:'8px',
                  background:'#0f3d2e', color:'white',
                  fontSize:'13.5px', fontWeight:700,
                  padding:'12px 24px', borderRadius:'999px',
                  textDecoration:'none',
                  boxShadow:'0 4px 16px rgba(15,61,46,0.25)',
                }}
              >
                Talk to an Expert →
              </motion.a>

              <motion.a
                href="tel:18001234567"
                whileHover={{ scale:1.04, y:-2 }}
                whileTap={{ scale:0.97 }}
                style={{
                  display:'inline-flex', alignItems:'center', gap:'8px',
                  background:'white', color:'#1c2416',
                  fontSize:'13.5px', fontWeight:700,
                  padding:'12px 22px', borderRadius:'999px',
                  textDecoration:'none',
                  border:'1.5px solid rgba(0,0,0,0.12)',
                  boxShadow:'0 2px 10px rgba(0,0,0,0.07)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f3d2e" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/>
                </svg>
                Request Callback
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ── CENTRE: family image placeholder with shield ── */}
          <motion.div
            className="contact-center-col"
            initial={{ opacity:0, y:30, scale:0.95 }}
            animate={inView ? { opacity:1, y:0, scale:1 } : {}}
            transition={{ delay:0.2, duration:0.65 }}
            style={{ display:'flex', justifyContent:'center', alignItems:'flex-end', position:'relative', height:'260px' }}
          >
            {/* big peach blob behind image */}
            <div style={{
              position:'absolute', bottom:0, left:'50%', transform:'translateX(-50%)',
              width:'280px', height:'200px', borderRadius:'50%',
              background:'rgba(200,146,42,0.20)',
              filter:'blur(2px)',
            }}/>

            {/* family silhouette placeholder */}
            <div style={{
              position:'relative', zIndex:2,
              width:'260px', height:'240px',
              display:'flex', alignItems:'flex-end', justifyContent:'center',
            }}>
              {/* people silhouettes */}
              <svg width="260" height="220" viewBox="0 0 260 220" fill="none">
                {/* man */}
                <ellipse cx="95" cy="55" rx="24" ry="28" fill="#2d5a3d"/>
                <rect x="68" y="82" width="54" height="90" rx="12" fill="#2d5a3d"/>
                {/* woman */}
                <ellipse cx="165" cy="58" rx="22" ry="26" fill="#c8922a"/>
                <rect x="140" y="83" width="50" height="86" rx="12" fill="#c8922a"/>
                {/* child */}
                <ellipse cx="130" cy="110" rx="16" ry="18" fill="#4a7c5c"/>
                <rect x="114" y="127" width="32" height="50" rx="8" fill="#4a7c5c"/>
              </svg>

              {/* shield badge */}
              <motion.div
                initial={{ scale:0, rotate:-15 }}
                animate={inView ? { scale:1, rotate:0 } : {}}
                transition={{ delay:0.55, type:'spring', stiffness:220, damping:16 }}
                style={{
                  position:'absolute', bottom:'30px', left:'50%', transform:'translateX(-50%)',
                  width:64, height:64, borderRadius:'50%',
                  background:'#0f3d2e',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  boxShadow:'0 8px 24px rgba(15,61,46,0.40)',
                  border:'4px solid white',
                  zIndex:10,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* ── RIGHT: checklist ── */}
          <motion.div
            className="contact-checklist"
            initial={{ opacity:0, x:40 }}
            animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ delay:0.25, duration:0.6 }}
            style={{ display:'flex', flexDirection:'column', gap:'16px' }}
          >
            {checks.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity:0, x:20 }}
                animate={inView ? { opacity:1, x:0 } : {}}
                transition={{ delay:0.35 + i * 0.08 }}
                style={{ display:'flex', alignItems:'center', gap:'12px' }}
              >
                <div style={{
                  width:32, height:32, borderRadius:'50%', flexShrink:0,
                  background:'#0f3d2e',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  boxShadow:'0 4px 12px rgba(15,61,46,0.25)',
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span style={{ fontSize:'14px', fontWeight:600, color:'#1c2416' }}>{item}</span>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
