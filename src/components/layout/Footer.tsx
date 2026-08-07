import { useState } from 'react'
import { motion } from 'framer-motion'

const footerLinks = {
  Company:  ['About Us','Our Team','Careers','News & Media','Contact Us'],
  Products: ['Term Insurance','Savings Plan','ULIP','Endowment Plan','Group Insurance'],
  Support:  ['Help Center','Claims Support','FAQs','Premium Payment','Download Forms'],
  Legal:    ['Privacy Policy','Terms & Conditions','Refund Policy','Grievance Redressal','Sitemap'],
}

const socials = [
  {
    label: 'Facebook',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  },
  {
    label: 'Instagram',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>,
  },
  {
    label: 'LinkedIn',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
  },
  {
    label: 'YouTube',
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>,
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent,  setSent]  = useState(false)

  const handleSubscribe = () => {
    if (email.trim()) { setSent(true); setEmail('') }
  }

  return (
    <footer style={{
      background: 'linear-gradient(180deg,#0f3d2e 0%,#0a2a1e 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        @media (max-width: 1100px) {
          .footer-grid { grid-template-columns: 1.5fr 1fr 1fr 1fr !important; gap: 24px !important; }
          .footer-newsletter-col { grid-column: span 4 !important; }
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
          .footer-brand-col { grid-column: span 2 !important; }
          .footer-newsletter-col { grid-column: span 2 !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
          .footer-brand-col { grid-column: span 1 !important; }
          .footer-newsletter-col { grid-column: span 1 !important; }
          .footer-bottom { flex-direction: column !important; align-items: flex-start !important; gap: 10px !important; }
        }
      `}</style>

      {/* top wave */}
      <div style={{ position:'absolute',top:0,left:0,right:0,height:'4px',background:'linear-gradient(90deg,#c8922a,#e8b84b,#c8922a)' }}/>

      {/* glow blobs */}
      <div style={{ position:'absolute',top:'-80px',right:'-80px',width:'320px',height:'320px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.08) 0%,transparent 70%)',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',bottom:'-60px',left:'-60px',width:'280px',height:'280px',borderRadius:'50%',background:'radial-gradient(circle,rgba(255,255,255,0.03) 0%,transparent 70%)',pointerEvents:'none' }}/>

      <div className="container" style={{ width:'100%', padding:'80px 0 0' }}>

        {/* ── main grid ── */}
        <div className="footer-grid" style={{
          display:'grid',
          gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr 1.5fr',
          gap:'40px',
          paddingBottom:'48px',
          borderBottom:'1px solid rgba(255,255,255,0.08)',
        }}>

          {/* brand col */}
          <div className="footer-brand-col">
            {/* logo */}
            <div style={{ display:'flex', alignItems:'center', gap:'14px', margin:'18px 0 22px' }}>
              <div style={{
                width:40, height:40, borderRadius:'10px',
                background:'white',
                display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:'0 4px 14px rgba(255,255,255,0.15)',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#135c42" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize:'16px', fontWeight:900, color:'white', lineHeight:1.2, fontFamily:'Inter, sans-serif' }}>Family First</div>
                <div style={{ fontSize:'10px', fontWeight:800, color:'rgba(255,255,255,0.7)', letterSpacing:'0.08em', textTransform:'uppercase' as const, marginTop:'1px' }}>INSURANCE</div>
              </div>
            </div>

            <p style={{ fontSize:'12.5px', color:'rgba(255,255,255,0.50)', lineHeight:1.7, maxWidth:'220px', marginBottom:'24px' }}>
              We are committed to protect your family's future with the right term insurance plan.
            </p>

            {/* social icons */}
            <div style={{ display:'flex', gap:'10px' }}>
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href="#"
                  title={s.label}
                  whileHover={{ scale:1.15, background:'#c8922a', color:'white' }}
                  whileTap={{ scale:0.95 }}
                  style={{
                    width:34, height:34, borderRadius:'50%',
                    background:'rgba(255,255,255,0.08)',
                    border:'1px solid rgba(255,255,255,0.12)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    color:'rgba(255,255,255,0.65)', textDecoration:'none',
                    transition:'background 0.2s',
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{
                fontSize:'11px', fontWeight:800, color:'white',
                letterSpacing:'1.5px', textTransform:'uppercase' as const,
                marginBottom:'18px',
              }}>
                {heading}
              </h4>
              <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:'10px' }}>
                {links.map(l => (
                  <li key={l}>
                    <motion.a
                      href="#"
                      whileHover={{ x:4, color:'#c8922a' }}
                      transition={{ duration:0.2 }}
                      style={{
                        fontSize:'12.5px', color:'rgba(255,255,255,0.50)',
                        textDecoration:'none', display:'inline-block',
                        transition:'color 0.2s',
                      }}
                    >
                      {l}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* newsletter col */}
          <div className="footer-newsletter-col">
            <h4 style={{
              fontSize:'11px', fontWeight:800, color:'white',
              letterSpacing:'1.5px', textTransform:'uppercase' as const,
              marginBottom:'18px',
            }}>
              Newsletter
            </h4>
            <p style={{ fontSize:'12.5px', color:'rgba(255,255,255,0.50)', lineHeight:1.6, marginBottom:'16px' }}>
              Stay updated with the latest news and insurance tips.
            </p>

            {sent ? (
              <motion.div
                initial={{ scale:0.9, opacity:0 }}
                animate={{ scale:1, opacity:1 }}
                style={{
                  background:'rgba(74,222,128,0.15)',
                  border:'1px solid rgba(74,222,128,0.30)',
                  borderRadius:'12px', padding:'12px 14px',
                  fontSize:'12.5px', color:'#4ade80', fontWeight:600,
                }}
              >
                ✓ Subscribed! Thank you.
              </motion.div>
            ) : (
              <div style={{ display:'flex', gap:'8px' }}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                  style={{
                    flex:1, background:'rgba(255,255,255,0.08)',
                    border:'1px solid rgba(255,255,255,0.15)',
                    borderRadius:'10px', padding:'10px 12px',
                    fontSize:'12px', color:'white', outline:'none',
                    minWidth:0,
                  }}
                />
                <motion.button
                  whileHover={{ scale:1.08, background:'#e8b84b' }}
                  whileTap={{ scale:0.95 }}
                  onClick={handleSubscribe}
                  style={{
                    width:38, height:38, borderRadius:'10px', border:'none',
                    background:'#c8922a', cursor:'pointer', flexShrink:0,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    boxShadow:'0 4px 12px rgba(200,146,42,0.35)',
                  }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </motion.button>
              </div>
            )}
          </div>

        </div>

        {/* ── bottom bar ── */}
        <div className="footer-bottom" style={{
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'20px 0', flexWrap:'wrap', gap:'12px',
        }}>
          <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)', margin:0 }}>
            © 2026 Family First Insurance. All rights reserved.
          </p>

          <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <div style={{
              width:6, height:6, borderRadius:'50%',
              background:'#4ade80',
              boxShadow:'0 0 6px #4ade80',
            }}/>
            <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)', margin:0 }}>
              IRDAI License No. 123456789
            </p>
          </div>

          {/* scroll to top */}
          <motion.button
            whileHover={{ scale:1.1, background:'#c8922a' }}
            whileTap={{ scale:0.95 }}
            onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
            style={{
              width:36, height:36, borderRadius:'50%', border:'none',
              background:'rgba(255,255,255,0.10)', cursor:'pointer',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
          </motion.button>
        </div>

      </div>
    </footer>
  )
}
