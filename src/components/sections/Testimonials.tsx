import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ALL = [
  { quote: 'Claim process was smooth and hassle-free. Truly a trustworthy company.',                      name: 'Ankit Sharma',   city: 'Bangalore', rating: 5, initials: 'AS', color: '#3b7dd8' },
  { quote: 'Excellent support and guidance from the team. Highly recommend GuardianLife Term Insurance.', name: 'Priya Mehta',    city: 'Pune',      rating: 5, initials: 'PM', color: '#e07b9a' },
  { quote: 'Affordable premium with high coverage. Perfect for every responsible family.',                name: 'Rahul Verma',    city: 'Mumbai',    rating: 5, initials: 'RV', color: '#c8922a' },
  { quote: 'The onboarding was completely digital and took less than 10 minutes. Highly impressed!',      name: 'Sneha Kulkarni', city: 'Hyderabad', rating: 5, initials: 'SK', color: '#3b9e7e' },
  { quote: 'Got the best coverage at a very low premium. Customer support was exceptional throughout.',   name: 'Vikram Nair',    city: 'Chennai',   rating: 5, initials: 'VN', color: '#0f3d2e' },
  { quote: 'Peace of mind knowing my family is protected. GuardianLife made the process simple.',         name: 'Meera Joshi',    city: 'Delhi',     rating: 4, initials: 'MJ', color: '#7b5dd8' },
  { quote: 'Fast settlement, transparent process. I renewed my policy without any hesitation.',           name: 'Deepak Shetty',  city: 'Kolkata',   rating: 5, initials: 'DS', color: '#d85d3b' },
  { quote: "Best decision I made for my family's future. The advisors were very knowledgeable.",          name: 'Kavita Rao',     city: 'Ahmedabad', rating: 5, initials: 'KR', color: '#3b9e7e' },
  { quote: 'Excellent product with great support. Claim settlement ratio is truly outstanding.',          name: 'Arjun Patel',    city: 'Surat',     rating: 5, initials: 'AP', color: '#c8922a' },
]

const N = ALL.length

/* get 3 indices starting from `start` */
const getThree = (start: number) => [0, 1, 2].map(i => (start + i) % N)

const Stars = ({ n }: { n: number }) => (
  <div style={{ display: 'flex', gap: '3px' }}>
    {[1,2,3,4,5].map(i => (
      <svg key={i} width="13" height="13" viewBox="0 0 24 24"
        fill={i <= n ? '#f5a623' : '#e0e0e0'} stroke="none">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </div>
)

const Card = ({ t }: { t: typeof ALL[0] }) => (
  <div style={{
    background: 'white',
    borderRadius: '20px',
    padding: '26px 22px',
    boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
    border: '1.5px solid rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    position: 'relative',
    overflow: 'hidden',
    height: '100%',
  }}>
    {/* top color strip */}
    <div style={{ position:'absolute', top:0, left:0, right:0, height:'3px', background:`linear-gradient(90deg,transparent,${t.color},transparent)`, opacity:0.65 }}/>
    {/* quote mark */}
    <div style={{ fontSize:'52px', lineHeight:1, color:t.color, opacity:0.12, fontFamily:'Georgia,serif', marginBottom:'-12px', userSelect:'none' }}>"</div>
    {/* quote text */}
    <p style={{ fontSize:'13.5px', color:'#3a4c42', lineHeight:1.78, fontWeight:400, margin:0, flex:1 }}>{t.quote}</p>
    {/* divider */}
    <div style={{ height:'1px', background:'rgba(0,0,0,0.07)' }}/>
    {/* avatar row */}
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
        <div style={{
          width:40, height:40, borderRadius:'50%', flexShrink:0,
          background:`linear-gradient(135deg,${t.color}cc,${t.color}55)`,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'13px', fontWeight:800, color:'white',
          boxShadow:`0 4px 12px ${t.color}44`,
        }}>{t.initials}</div>
        <div>
          <div style={{ fontSize:'13px', fontWeight:700, color:'#1c2e25' }}>{t.name}</div>
          <div style={{ fontSize:'11px', color:'#8a9a90', marginTop:'1px' }}>{t.city}</div>
        </div>
      </div>
      <Stars n={t.rating}/>
    </div>
  </div>
)

export default function Testimonials() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const [start,  setStart]  = useState(0)
  const [paused, setPaused] = useState(false)

  /* 3 currently visible indices */
  const visible = getThree(start)

  /* advance by 1 */
  const next = () => setStart(s => (s + 1) % N)
  const prev = () => setStart(s => (s - 1 + N) % N)

  /* auto-play */
  useEffect(() => {
    if (paused) return
    const id = setInterval(next, 3000)
    return () => clearInterval(id)
  }, [paused, start])

  return (
    <section id="testimonials" ref={ref} style={{
      background: 'linear-gradient(180deg,#faf8f4 0%,#f0ede4 100%)',
      padding: '72px 0 68px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        /* ── 2 cards on tablet ── */
        @media (max-width: 900px) {
          .testimonials-slider { grid-template-columns: repeat(4, calc(50% - 8px)) !important; }
        }
        /* ── 1 card on mobile ── */
        @media (max-width: 640px) {
          .testimonials-slider { grid-template-columns: repeat(4, calc(100%)) !important; gap: 0 !important; }
          .testimonials-arrow { width: 36px !important; height: 36px !important; }
        }
        @media (max-width: 480px) {
          .testimonials-arrow { width: 32px !important; height: 32px !important; }
        }
      `}</style>
      <div style={{ position:'absolute',top:'-60px',left:'-60px',width:'280px',height:'280px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.07) 0%,transparent 70%)',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',bottom:'-60px',right:'-60px',width:'280px',height:'280px',borderRadius:'50%',background:'radial-gradient(circle,rgba(15,61,46,0.06) 0%,transparent 70%)',pointerEvents:'none' }}/>

      <div className="container" style={{ width:'100%' }}>

        {/* heading */}
        <motion.div
          initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.55 }}
          style={{ marginBottom:'44px', textAlign:'center' }}
        >
          <motion.div
            initial={{ opacity:0, scale:0.85 }} animate={inView ? { opacity:1, scale:1 } : {}}
            transition={{ delay:0.1 }}
            style={{
              display:'inline-flex', alignItems:'center', gap:'6px',
              background:'rgba(15,61,46,0.07)', border:'1px solid rgba(15,61,46,0.12)',
              borderRadius:'999px', padding:'4px 14px', marginBottom:'12px',
              fontSize:'11px', fontWeight:700, color:'#0f3d2e',
              letterSpacing:'0.5px', textTransform:'uppercase' as const,
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#0f3d2e">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Testimonials
          </motion.div>

          <h2 style={{ fontSize:'clamp(22px,2.4vw,32px)', fontWeight:800, color:'#1c2416', letterSpacing:'-0.3px', lineHeight:1.2, margin:0 }}>
            What Our{' '}
            <span style={{ color:'#c8922a', position:'relative', display:'inline-block' }}>
              Customers Say
              <motion.svg style={{ position:'absolute',bottom:'-6px',left:0,width:'100%',height:'6px' }} viewBox="0 0 160 6" fill="none">
                <motion.path d="M2 4 Q40 1 80 4 Q120 7 158 4" stroke="#c8922a" strokeWidth="2.2" strokeLinecap="round" fill="none"
                  initial={{ pathLength:0,opacity:0 }} animate={inView ? { pathLength:1,opacity:1 } : {}}
                  transition={{ delay:0.6, duration:0.8 }}/>
              </motion.svg>
            </span>
          </h2>
        </motion.div>

        {/* carousel row */}
        <div
          className="testimonials-row"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ display:'flex', alignItems:'center', gap:'16px' }}
        >
          {/* prev arrow */}
          <motion.button
            className="testimonials-arrow"
            whileHover={{ scale:1.1, boxShadow:'0 6px 20px rgba(0,0,0,0.13)' }}
            whileTap={{ scale:0.95 }}
            onClick={prev}
            style={{
              width:44, height:44, borderRadius:'50%',
              border:'1.5px solid rgba(0,0,0,0.09)',
              background:'white', cursor:'pointer', flexShrink:0,
              display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 2px 10px rgba(0,0,0,0.07)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c2e25" strokeWidth="2.2" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </motion.button>

          {/* 3 cards — clip window */}
          <div style={{ flex:1, overflow:'hidden' }}>
            {/* sliding strip — holds 4 cards: visible 3 + 1 incoming on right */}
            <motion.div
              className="testimonials-slider"
              key={start}
              initial={{ x: '33.333%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, calc(33.333% - 12px))',
                gap: '16px',
              }}
            >
              {/* show prev card (exits left) + 3 current cards */}
              {[
                (start - 1 + N) % N,
                ...visible,
              ].map((idx, pos) => (
                <Card key={`${start}-${pos}-${idx}`} t={ALL[idx]} />
              ))}
            </motion.div>
          </div>

          {/* next arrow */}
          <motion.button
            className="testimonials-arrow"
            whileHover={{ scale:1.1, boxShadow:'0 6px 20px rgba(0,0,0,0.13)' }}
            whileTap={{ scale:0.95 }}
            onClick={next}
            style={{
              width:44, height:44, borderRadius:'50%',
              border:'1.5px solid rgba(0,0,0,0.09)',
              background:'white', cursor:'pointer', flexShrink:0,
              display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 2px 10px rgba(0,0,0,0.07)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1c2e25" strokeWidth="2.2" strokeLinecap="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </motion.button>
        </div>

      </div>
    </section>
  )
}
