import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/* ─── data ─── */
const features = [
  { label: 'High Life Cover',          term: true,  savings: false, ulip: false, endow: false },
  { label: 'Affordable Premium',       term: true,  savings: false, ulip: false, endow: false },
  { label: 'Pure Protection',          term: true,  savings: false, ulip: true,  endow: false },
  { label: 'Tax Benefits',             term: true,  savings: false, ulip: false, endow: false },
  { label: 'Liquidity',                term: false, savings: true,  ulip: true,  endow: true  },
  { label: 'Best for Family Security', term: true,  savings: false, ulip: false, endow: true  },
]

const GreenCheck = () => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
    <div style={{ width:22,height:22,borderRadius:'50%',background:'rgba(74,222,128,0.18)',display:'flex',alignItems:'center',justifyContent:'center' }}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    </div>
  </div>
)
const RedCross = () => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
    <div style={{ width:22,height:22,borderRadius:'50%',background:'rgba(248,113,113,0.15)',display:'flex',alignItems:'center',justifyContent:'center' }}>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="3" strokeLinecap="round">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </div>
  </div>
)

function usePremium() {
  const [age,     setAge]     = useState(30)
  const [income,  setIncome]  = useState(1000000)
  const [gender,  setGender]  = useState('Male')
  const [smoking, setSmoking] = useState('Non-Smoker')
  const [cover,   setCover]   = useState(10000000)

  const base      = cover * 0.0000682
  const ageAdj    = age > 50 ? 1.6 : age > 40 ? 1.3 : age > 30 ? 1.1 : 1
  const smokeAdj  = smoking === 'Smoker' ? 1.45 : 1
  const genderAdj = gender === 'Female' ? 0.92 : 1
  const monthly   = Math.round(base * ageAdj * smokeAdj * genderAdj)
  const yearly    = monthly * 12
  const perDay    = Math.round(yearly / 365)

  return { age,setAge, income,setIncome, gender,setGender,
           smoking,setSmoking, cover,setCover, monthly,yearly,perDay }
}

const FormRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{
    display:'flex', alignItems:'center', justifyContent:'space-between',
    padding:'10px 13px', background:'#f7f9f6',
    borderRadius:'10px', border:'1px solid #e4ebe2',
  }}>
    <span style={{ fontSize:'12.5px', color:'#5a6b61', fontWeight:500 }}>{label}</span>
    {children}
  </div>
)

const Sel = ({ value, onChange, opts }: {
  value: string|number
  onChange: (v:string) => void
  opts: { l:string; v:string|number }[]
}) => (
  <select value={value} onChange={e => onChange(e.target.value)} style={{
    background:'transparent', border:'none', outline:'none',
    fontSize:'12.5px', fontWeight:700, color:'#0f3d2e', cursor:'pointer',
  }}>
    {opts.map(o => <option key={String(o.v)} value={o.v}>{o.l}</option>)}
  </select>
)

/* ════════ MAIN ════════ */
export default function CompareCalc() {
  /* ── inline styles for mobile ── */
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const calc   = usePremium()

  return (
    <section id="calculator" ref={ref} style={{
      background:'linear-gradient(180deg,#f5f0e7 0%,#ede8de 100%)',
      padding:'72px 0 68px', position:'relative', overflow:'hidden',
    }}>
      <style>{`
        @media (max-width: 900px) {
          .compare-card-inner { grid-template-columns: 1fr !important; }
          .compare-result { width: 100% !important; border-radius: 0 0 24px 24px !important; }
          .compare-table th { font-size: 9px !important; padding: 6px 4px !important; }
          .compare-table td { font-size: 10.5px !important; }
        }
        @media (max-width: 640px) {
          .compare-grid { grid-template-columns: 1fr !important; }
          .compare-table th { white-space: normal !important; word-break: break-word !important; }
        }
        @media (max-width: 480px) {
          .compare-form-title { font-size: 15px !important; }
        }
      `}</style>
      <div style={{ position:'absolute',top:'-80px',right:'-80px',width:'300px',height:'300px',borderRadius:'50%',background:'radial-gradient(circle,rgba(15,61,46,0.06) 0%,transparent 70%)',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',bottom:'-60px',left:'-60px',width:'260px',height:'260px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.07) 0%,transparent 70%)',pointerEvents:'none' }}/>

      <div className="container" style={{ width:'100%' }}>

        {/* heading */}
        <motion.div
          initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.55 }}
          style={{ textAlign:'center', marginBottom:'48px' }}
        >
          <div style={{
            display:'inline-flex', alignItems:'center', gap:'6px',
            background:'rgba(15,61,46,0.07)', border:'1px solid rgba(15,61,46,0.12)',
            borderRadius:'999px', padding:'4px 14px', marginBottom:'14px',
            fontSize:'11px', fontWeight:700, color:'#0f3d2e',
            letterSpacing:'0.5px', textTransform:'uppercase' as const,
          }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#0f3d2e">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Compare &amp; Calculate
          </div>
          <h2 style={{ fontSize:'clamp(24px,2.6vw,34px)', fontWeight:800, color:'#1c2416', letterSpacing:'-0.4px', lineHeight:1.2, margin:0 }}>
            Smart Plans,{' '}
            <span style={{ color:'#c8922a', position:'relative', display:'inline-block' }}>
              Smarter Choices
              <motion.svg
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
                style={{ position: 'absolute', bottom: '-6px', left: 0, width: '100%', height: '6px' }}
                viewBox="0 0 120 6" fill="none"
              >
                <motion.path
                  d="M2 4 Q30 1 60 4 Q90 7 118 4"
                  stroke="#c8922a" strokeWidth="2.2" strokeLinecap="round" fill="none"
                  initial={{ pathLength: 0 }}
                  animate={inView ? { pathLength: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.7 }}
                />
              </motion.svg>
            </span>
          </h2>
        </motion.div>

        {/* ── 2-col layout ── */}
        <div className="compare-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'22px', alignItems:'stretch' }}>

          {/* ══ COL 1 — Dark green comparison table ══ */}
          <motion.div
            initial={{ opacity:0, x:-44 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ delay:0.1, duration:0.55, ease:'easeOut' }}
            whileHover={{ y:-4, boxShadow:'0 24px 56px rgba(15,61,46,0.38)' }}
            style={{
              background:'linear-gradient(160deg,#0f3d2e 0%,#1a5c42 60%,#0d3326 100%)',
              borderRadius:'24px', padding:'28px 24px',
              position:'relative', overflow:'hidden',
              boxShadow:'0 12px 40px rgba(15,61,46,0.28)',
              display:'flex', flexDirection:'column',
            }}
          >
            <div style={{ position:'absolute',top:'-30px',right:'-30px',width:'150px',height:'150px',borderRadius:'50%',background:'radial-gradient(circle,rgba(255,255,255,0.07) 0%,transparent 70%)',pointerEvents:'none' }}/>

            {/* Best Choice ribbon */}
            <div style={{
              position:'absolute', top:22, right:-30,
              background:'linear-gradient(90deg,#c8922a,#e8b84b)',
              color:'white', fontSize:'9px', fontWeight:900,
              padding:'5px 38px', transform:'rotate(35deg)',
              letterSpacing:'0.8px', textTransform:'uppercase' as const,
              boxShadow:'0 2px 10px rgba(200,146,42,0.45)',
            }}>Best Choice</div>

            <motion.div
              initial={{ opacity:0, y:10 }} animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ delay:0.25 }}
              style={{ marginBottom:'20px' }}
            >
              <div style={{ fontSize:'18px', fontWeight:800, color:'white', lineHeight:1.25 }}>Why Term Insurance</div>
              <div style={{ fontSize:'14px', fontWeight:700, color:'#f5c84a', marginTop:'3px' }}>Wins Over Other Plans</div>
            </motion.div>

            <table className="compare-table" style={{ width:'100%', borderCollapse:'collapse', fontSize:'12px', flex:1 }}>
              <thead>
                <tr>
                  {['Features','Term Insurance','Savings Plan','ULIP','Endowment'].map((h, hi) => (
                    <th key={h} style={{
                      padding:'8px 6px',
                      textAlign: hi === 0 ? 'left' : 'center' as const,
                      color: hi === 1 ? 'white' : 'rgba(255,255,255,0.50)',
                      fontWeight: hi === 1 ? 700 : 600,
                      fontSize:'10.5px',
                      borderBottom:'1px solid rgba(255,255,255,0.10)',
                      background: hi === 1 ? 'rgba(255,255,255,0.08)' : 'transparent',
                      whiteSpace:'nowrap' as const,
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((f, i) => (
                  <motion.tr key={f.label}
                    initial={{ opacity:0, x:-12 }} animate={inView ? { opacity:1, x:0 } : {}}
                    transition={{ delay:0.3 + i*0.07 }}
                    style={{ borderBottom:'1px solid rgba(255,255,255,0.07)' }}
                  >
                    <td style={{ padding:'10px 6px', color:'rgba(255,255,255,0.82)', fontSize:'11.5px', fontWeight:500 }}>{f.label}</td>
                    <td style={{ padding:'10px 6px', background:'rgba(255,255,255,0.05)' }}>{f.term    ? <GreenCheck/> : <RedCross/>}</td>
                    <td style={{ padding:'10px 6px' }}>{f.savings ? <GreenCheck/> : <RedCross/>}</td>
                    <td style={{ padding:'10px 6px' }}>{f.ulip    ? <GreenCheck/> : <RedCross/>}</td>
                    <td style={{ padding:'10px 6px' }}>{f.endow   ? <GreenCheck/> : <RedCross/>}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* ══ COL 2 — White card with Calculator LEFT + Premium Result RIGHT ══ */}
          <motion.div
            className="compare-card"
            initial={{ opacity:0, x:44 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ delay:0.18, duration:0.55, ease:'easeOut' }}
            whileHover={{ y:-4, boxShadow:'0 20px 48px rgba(0,0,0,0.10)' }}
            style={{
              background:'white',
              borderRadius:'24px',
              boxShadow:'0 4px 20px rgba(0,0,0,0.07)',
              border:'1px solid rgba(0,0,0,0.05)',
              overflow:'hidden',
            }}
          >
            {/* Inner grid: form + result side by side on desktop, stacked on mobile */}
            <div className="compare-card-inner" style={{ display:'grid', gridTemplateColumns:'1fr auto' }}>

              {/* ── LEFT: Calculator form ── */}
              <div style={{ padding:'28px 22px', display:'flex', flexDirection:'column', gap:'0' }}>
                <motion.h3
                  className="compare-form-title"
                  initial={{ opacity:0, y:10 }} animate={inView ? { opacity:1, y:0 } : {}}
                  transition={{ delay:0.28 }}
                  style={{ fontSize:'18px', fontWeight:800, color:'#1c2416', margin:'0 0 18px 0', lineHeight:1.2 }}
                >
                  <span style={{ color:'#c8922a' }}>Calculate</span> Your Premium
                </motion.h3>

              <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>

                {/* Age slider */}
                <motion.div
                  initial={{ opacity:0, x:14 }} animate={inView ? { opacity:1, x:0 } : {}}
                  transition={{ delay:0.34 }}
                  style={{ background:'#f7f9f6', borderRadius:'10px', border:'1px solid #e4ebe2', padding:'10px 13px' }}
                >
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
                    <span style={{ fontSize:'12.5px', color:'#5a6b61', fontWeight:500 }}>Age</span>
                    <span style={{ fontSize:'12.5px', fontWeight:700, color:'#0f3d2e' }}>{calc.age} Years</span>
                  </div>
                  <div style={{ position:'relative', height:'4px', background:'#dde6da', borderRadius:'99px', marginBottom:'5px' }}>
                    <div style={{ position:'absolute',left:0,top:0,height:'100%',borderRadius:'99px',width:`${((calc.age-18)/(65-18))*100}%`,background:'linear-gradient(90deg,#0f3d2e,#3b9e7e)',transition:'width 0.2s' }}/>
                  </div>
                  <input type="range" min={18} max={65} value={calc.age}
                    onChange={e => calc.setAge(+e.target.value)}
                    style={{ width:'100%', accentColor:'#0f3d2e', cursor:'pointer', display:'block' }}
                  />
                </motion.div>

                {[
                  { label:'Annual Income', node: <Sel value={calc.income} onChange={v=>calc.setIncome(+v)} opts={[{l:'₹5,00,000',v:500000},{l:'₹7,50,000',v:750000},{l:'₹10,00,000',v:1000000},{l:'₹15,00,000',v:1500000},{l:'₹20,00,000',v:2000000},{l:'₹30,00,000',v:3000000}]}/>, delay:0.38 },
                  { label:'Gender',        node: <Sel value={calc.gender}  onChange={v=>calc.setGender(v)}  opts={[{l:'Male',v:'Male'},{l:'Female',v:'Female'}]}/>,                                                                                                                                                                                                                  delay:0.42 },
                  { label:'Smoking',       node: <Sel value={calc.smoking} onChange={v=>calc.setSmoking(v)} opts={[{l:'Non-Smoker',v:'Non-Smoker'},{l:'Smoker',v:'Smoker'}]}/>,                                                                                                                                                                                                      delay:0.46 },
                  { label:'Coverage Amount',node:<Sel value={calc.cover}  onChange={v=>calc.setCover(+v)}   opts={[{l:'₹50,00,000',v:5000000},{l:'₹1,00,00,000',v:10000000},{l:'₹1,50,00,000',v:15000000},{l:'₹2,00,00,000',v:20000000},{l:'₹5,00,00,000',v:50000000}]}/>,                                                                                                          delay:0.50 },
                ].map(r => (
                  <motion.div key={r.label}
                    initial={{ opacity:0, x:14 }} animate={inView ? { opacity:1, x:0 } : {}}
                    transition={{ delay:r.delay }}
                  >
                    <FormRow label={r.label}>{r.node}</FormRow>
                  </motion.div>
                ))}

              </div>
            </div>

              {/* ── RIGHT: Estimated Premium result card ── */}
            <motion.div
              className="compare-result"
              initial={{ opacity:0, scale:0.92 }} animate={inView ? { opacity:1, scale:1 } : {}}
              transition={{ delay:0.38, duration:0.5 }}
              style={{
                width:'200px',
                background:'linear-gradient(160deg,#0f3d2e 0%,#1a5c42 100%)',
                padding:'28px 20px',
                display:'flex', flexDirection:'column', gap:'14px',
                position:'relative', overflow:'hidden',
              }}
            >
              <div style={{ position:'absolute',bottom:'-30px',right:'-30px',width:'140px',height:'140px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.20) 0%,transparent 70%)',pointerEvents:'none' }}/>

              <p style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.55)', letterSpacing:'0.5px', textTransform:'uppercase' as const, margin:0 }}>
                Your Estimated Premium
              </p>

              {/* animated premium number */}
              <motion.div
                key={calc.monthly}
                initial={{ scale:0.80, opacity:0, y:8 }}
                animate={{ scale:1, opacity:1, y:0 }}
                transition={{ duration:0.38, ease:'easeOut' }}
              >
                <div style={{ display:'flex', alignItems:'flex-start', gap:'1px', lineHeight:1 }}>
                  <span style={{ fontSize:'20px', fontWeight:700, color:'rgba(255,255,255,0.75)', marginTop:'6px' }}>₹</span>
                  <span style={{ fontSize:'44px', fontWeight:900, color:'white' }}>
                    {calc.monthly.toLocaleString('en-IN')}
                  </span>
                </div>
                <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.55)', marginTop:'2px' }}>/month</p>
                <p style={{ fontSize:'11px', color:'rgba(255,255,255,0.40)', marginTop:'5px' }}>
                  ₹{calc.yearly.toLocaleString('en-IN')} /year
                </p>
              </motion.div>

              {/* divider */}
              <div style={{ height:'1px', background:'rgba(255,255,255,0.12)' }}/>

              {/* shield */}
              <div style={{ display:'flex', alignItems:'flex-start', gap:'9px' }}>
                <div style={{ width:30,height:30,borderRadius:'50%',background:'rgba(255,255,255,0.10)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <polyline points="9 12 11 14 15 10"/>
                  </svg>
                </div>
                <p style={{ fontSize:'11px', color:'rgba(255,255,255,0.60)', lineHeight:1.55, margin:0 }}>
                  Secure your family for<br/>
                  <strong style={{ color:'white' }}>less than ₹{calc.perDay}/day</strong>
                </p>
              </div>

              <div style={{ flex:1 }}/>

              {/* CTA */}
              <motion.a
                href="#contact"
                whileHover={{ scale:1.04, y:-2 }}
                whileTap={{ scale:0.97 }}
                style={{
                  display:'flex', alignItems:'center', justifyContent:'center', gap:'6px',
                  background:'linear-gradient(90deg,#c8922a,#e8b84b)',
                  color:'white', fontSize:'12px', fontWeight:800,
                  padding:'12px 14px', borderRadius:'12px',
                  textDecoration:'none',
                  boxShadow:'0 5px 18px rgba(200,146,42,0.40)',
                }}
              >
                Get Exact Quote
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </motion.a>
            </motion.div>

            </div>{/* end compare-card-inner */}
          </motion.div>
          {/* end COL 2 */}

        </div>
      </div>
    </section>
  )
}
