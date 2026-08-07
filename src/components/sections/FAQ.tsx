import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    category: 'Basics',
    color: '#3b7dd8',
    q: 'What is term insurance?',
    a: 'Term insurance is a pure life insurance product that provides a high sum assured at an affordable premium for a fixed period. If the insured passes away during the policy term, the nominee receives the death benefit. Unlike endowment or ULIP plans, there is no maturity benefit — making it the most cost-effective way to protect your family.',
  },
  {
    category: 'Basics',
    color: '#3b7dd8',
    q: 'How much life cover do I actually need?',
    a: 'A common rule of thumb is 10–15× your annual income. But a more accurate method considers your outstanding loans, your family\'s monthly expenses, your children\'s education costs, and inflation over the policy term. For example, if your annual income is ₹10L and you have a ₹30L home loan, you should aim for at least ₹1.5–2 Crore coverage.',
  },
  {
    category: 'Premium',
    color: '#c8922a',
    q: 'Why are term insurance premiums so low compared to other plans?',
    a: 'Term insurance premiums are low because the product provides pure protection — there is no savings or investment component. The insurer only pays out if you pass away during the policy term. This means a ₹1 Crore cover can cost as little as ₹600–700/month for a healthy 30-year-old non-smoker.',
  },
  {
    category: 'Premium',
    color: '#c8922a',
    q: 'Does smoking affect my premium?',
    a: 'Yes, significantly. Smokers typically pay 30–50% higher premiums than non-smokers for the same coverage and term. This is because smoking is directly linked to cardiovascular disease, cancer, and other life-threatening conditions that increase mortality risk.',
  },
  {
    category: 'Premium',
    color: '#c8922a',
    q: 'Can I reduce my premium amount later?',
    a: 'Most term plans do not allow reducing the sum assured once issued. However, you can choose a decreasing term plan from the start, where the cover reduces over time (commonly used to cover reducing home loan balances). Alternatively, you can buy a smaller additional policy later if your needs decrease.',
  },
  {
    category: 'Coverage',
    color: '#3b9e7e',
    q: 'What does term insurance NOT cover?',
    a: 'Standard term plans typically exclude: death due to suicide within the first 12 months, death under the influence of alcohol or drugs, participation in hazardous activities (unless covered by a rider), and undisclosed pre-existing conditions. Always read the policy exclusions carefully before buying.',
  },
  {
    category: 'Coverage',
    color: '#3b9e7e',
    q: 'What is a critical illness rider and should I add it?',
    a: 'A critical illness rider pays a lump sum amount upon diagnosis of specified illnesses like cancer, heart attack, stroke, kidney failure, etc. — even if you survive. It is highly recommended because treatment costs for critical illnesses can be devastating. The additional premium is typically 10–15% of the base premium.',
  },
  {
    category: 'Coverage',
    color: '#3b9e7e',
    q: 'Can I increase my coverage amount after buying a policy?',
    a: 'Yes — many modern term plans offer a "life stage benefit" that allows you to increase your sum assured at key milestones like marriage, first child, or home purchase — without a fresh medical examination. The increase is limited (usually 50% of original sum assured) and the premium is recalculated accordingly.',
  },
  {
    category: 'Claims',
    color: '#e07b9a',
    q: 'What is claim settlement ratio and why does it matter?',
    a: 'Claim Settlement Ratio (CSR) is the percentage of claims settled by an insurer out of total claims received in a year. GuardianLife has a 98% CSR, meaning 98 out of every 100 claims filed are settled. Always choose an insurer with a CSR above 95% for peace of mind.',
  },
  {
    category: 'Claims',
    color: '#e07b9a',
    q: 'How does my nominee file a claim?',
    a: 'Your nominee needs to: (1) Inform the insurer as soon as possible, (2) Submit the claim form, original policy document, death certificate, and KYC documents of the nominee, (3) Submit additional documents if required (medical records, FIR in case of accidental death). GuardianLife processes claims within 7 working days.',
  },
  {
    category: 'Tax',
    color: '#7b5dd8',
    q: 'What are the tax benefits of term insurance?',
    a: 'Term insurance offers dual tax benefits: (1) Premium paid is deductible up to ₹1.5 Lakh per year under Section 80C of the Income Tax Act. (2) Death benefit received by the nominee is completely tax-free under Section 10(10D). Additionally, if you add a critical illness rider, the rider premium qualifies for deduction under Section 80D.',
  },
  {
    category: 'Tax',
    color: '#7b5dd8',
    q: 'Is the death benefit received by my family taxable?',
    a: 'No. Under Section 10(10D) of the Income Tax Act, the death benefit (sum assured) received by your nominee is completely exempt from income tax — regardless of the amount. This makes term insurance one of the most tax-efficient financial instruments available.',
  },
]

const categories = ['All', 'Basics', 'Premium', 'Coverage', 'Claims', 'Tax']
const catColors: Record<string, string> = {
  Basics:   '#3b7dd8',
  Premium:  '#c8922a',
  Coverage: '#3b9e7e',
  Claims:   '#e07b9a',
  Tax:      '#7b5dd8',
}

export default function FAQ() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [open,    setOpen]    = useState<number | null>(0)
  const [filter,  setFilter]  = useState('All')

  const filtered = filter === 'All' ? faqs : faqs.filter(f => f.category === filter)

  return (
    <section id="faq" ref={ref} style={{
      background: 'linear-gradient(180deg, #ffffff 0%, #f7f4ee 100%)',
      padding: '80px 0 72px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        @media (max-width: 640px) {
          .faq-pills-row { flex-wrap: nowrap !important; overflow-x: auto !important; justify-content: flex-start !important; padding-bottom: 8px !important; -ms-overflow-style: none; scrollbar-width: none; }
          .faq-pills-row::-webkit-scrollbar { display: none; }
          .faq-pills-row button { flex-shrink: 0; }
          .faq-answer-text { padding: 0 16px 18px 32px !important; font-size: 13px !important; }
          .faq-question-btn { padding: 14px 16px !important; }
          .faq-question-text { font-size: 13.5px !important; }
          .faq-bottom-cta { padding: 24px 20px !important; }
          .faq-bottom-cta h3 { font-size: 17px !important; }
          .faq-bottom-btns { flex-direction: column !important; align-items: stretch !important; }
          .faq-bottom-btns a { text-align: center; justify-content: center; }
        }
      `}</style>

      {/* bg blobs */}
      <div style={{ position:'absolute',top:'-80px',right:'-80px',width:'320px',height:'320px',borderRadius:'50%',background:'radial-gradient(circle,rgba(15,61,46,0.05) 0%,transparent 70%)',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',bottom:'-60px',left:'-60px',width:'280px',height:'280px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.06) 0%,transparent 70%)',pointerEvents:'none' }}/>
      {/* dot grid */}
      <div style={{ position:'absolute',inset:0,backgroundImage:'radial-gradient(circle,rgba(15,61,46,0.03) 1px,transparent 1px)',backgroundSize:'28px 28px',pointerEvents:'none' }}/>

      <div className="container" style={{ width:'100%' }}>

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity:0, y:24 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ textAlign:'center', marginBottom:'48px' }}
        >
          <motion.div
            initial={{ opacity:0, scale:0.85 }}
            animate={inView ? { opacity:1, scale:1 } : {}}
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
              <circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
            </svg>
            FAQ
          </motion.div>

          <h2 style={{ fontSize:'clamp(24px,2.6vw,34px)', fontWeight:800, color:'#1c2416', letterSpacing:'-0.4px', lineHeight:1.2, margin:0 }}>
            Frequently Asked{' '}
            <span style={{ color:'#c8922a', position:'relative', display:'inline-block' }}>
              Questions
              <motion.svg style={{ position:'absolute',bottom:'-7px',left:0,width:'100%',height:'7px' }} viewBox="0 0 140 7" fill="none">
                <motion.path d="M2 5 Q35 1 70 5 Q105 9 138 5" stroke="#c8922a" strokeWidth="2.5" strokeLinecap="round" fill="none"
                  initial={{ pathLength:0, opacity:0 }}
                  animate={inView ? { pathLength:1, opacity:1 } : {}}
                  transition={{ delay:0.7, duration:0.8 }}
                />
              </motion.svg>
            </span>
          </h2>

          <motion.p
            initial={{ opacity:0, y:10 }}
            animate={inView ? { opacity:1, y:0 } : {}}
            transition={{ delay:0.3 }}
            style={{ fontSize:'14px', color:'#7a8c82', marginTop:'14px' }}
          >
            Everything you need to know about term insurance — answered clearly.
          </motion.p>
        </motion.div>

        {/* ── Category filter pills ── */}
        <motion.div
          className="faq-pills-row"
          initial={{ opacity:0, y:16 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ delay:0.25 }}
          style={{ display:'flex', gap:'8px', flexWrap:'wrap', justifyContent:'center', marginBottom:'40px' }}
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => { setFilter(cat); setOpen(null) }}
              whileHover={{ y:-2 }}
              whileTap={{ scale:0.96 }}
              animate={{
                background: filter === cat
                  ? (cat === 'All' ? '#0f3d2e' : catColors[cat])
                  : 'white',
                color: filter === cat ? 'white' : '#5a6b61',
                borderColor: filter === cat
                  ? (cat === 'All' ? '#0f3d2e' : catColors[cat])
                  : 'rgba(0,0,0,0.10)',
              }}
              transition={{ duration:0.2 }}
              style={{
                padding:'7px 18px', borderRadius:'999px',
                border:'1.5px solid rgba(0,0,0,0.10)',
                fontSize:'12.5px', fontWeight:600, cursor:'pointer',
                boxShadow: filter === cat ? '0 4px 14px rgba(0,0,0,0.14)' : 'none',
              }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* ── FAQ list ── */}
        <div style={{ maxWidth:'860px', margin:'0 auto', display:'flex', flexDirection:'column', gap:'10px' }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((faq, i) => {
              const isOpen = open === i
              const catColor = catColors[faq.category] ?? '#0f3d2e'
              return (
                <motion.div
                  key={faq.q}
                  layout
                  initial={{ opacity:0, y:20, scale:0.97 }}
                  animate={{ opacity:1, y:0, scale:1 }}
                  exit={{ opacity:0, y:-10, scale:0.97 }}
                  transition={{ delay: i * 0.04, duration:0.4, ease:[0.22,1,0.36,1] }}
                  style={{
                    borderRadius:'18px',
                    border: isOpen ? `1.5px solid ${catColor}30` : '1.5px solid rgba(0,0,0,0.06)',
                    background: isOpen
                      ? `linear-gradient(135deg,${catColor}08,white)`
                      : 'white',
                    overflow:'hidden',
                    boxShadow: isOpen
                      ? `0 8px 32px ${catColor}18`
                      : '0 2px 10px rgba(0,0,0,0.05)',
                    transition:'background 0.3s, border 0.3s, box-shadow 0.3s',
                  }}
                >
                  {/* question row */}
                  <motion.button
                    onClick={() => setOpen(isOpen ? null : i)}
                    whileHover={{ background: isOpen ? 'transparent' : 'rgba(0,0,0,0.015)' }}
                    className="faq-question-btn"
                    style={{
                      width:'100%', display:'flex', alignItems:'center', gap:'14px',
                      padding:'18px 22px', background:'transparent',
                      border:'none', cursor:'pointer', textAlign:'left',
                    }}
                  >
                    {/* category dot */}
                    <motion.div
                      animate={{ background: catColor, scale: isOpen ? 1.2 : 1 }}
                      transition={{ duration:0.25 }}
                      style={{ width:8, height:8, borderRadius:'50%', flexShrink:0 }}
                    />

                    {/* question text */}
                    <span
                      className="faq-question-text"
                      style={{
                        flex:1, fontSize:'15px', fontWeight:700,
                        color: isOpen ? catColor : '#1c2e25',
                        lineHeight:1.35, transition:'color 0.25s',
                      }}
                    >
                      {faq.q}
                    </span>

                    {/* category pill */}
                    <span style={{
                      fontSize:'10px', fontWeight:700, letterSpacing:'0.5px',
                      textTransform:'uppercase' as const,
                      color: catColor, background:`${catColor}14`,
                      padding:'3px 10px', borderRadius:'999px',
                      flexShrink:0, display:'none',
                    }}
                      className="faq-cat"
                    >
                      {faq.category}
                    </span>

                    {/* chevron */}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration:0.3, ease:'easeInOut' }}
                      style={{
                        width:28, height:28, borderRadius:'50%', flexShrink:0,
                        background: isOpen ? catColor : 'rgba(0,0,0,0.06)',
                        display:'flex', alignItems:'center', justifyContent:'center',
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                        stroke={isOpen ? 'white' : '#5a6b61'} strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </motion.div>
                  </motion.button>

                  {/* answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height:0, opacity:0 }}
                        animate={{ height:'auto', opacity:1 }}
                        exit={{ height:0, opacity:0 }}
                        transition={{ duration:0.38, ease:[0.22,1,0.36,1] }}
                        style={{ overflow:'hidden' }}
                      >
                        <motion.div
                          initial={{ y:-8 }}
                          animate={{ y:0 }}
                          transition={{ duration:0.35 }}
                          className="faq-answer-text"
                          style={{
                            padding:'0 22px 22px 44px',
                            fontSize:'13.5px', color:'#4a5c52',
                            lineHeight:1.78, fontWeight:400,
                            borderTop:`1px solid ${catColor}18`,
                            paddingTop:'16px',
                          }}
                        >
                          {faq.a}
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity:0, y:20 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ delay:0.5 }}
          className="faq-bottom-cta"
          style={{
            textAlign:'center', marginTop:'52px',
            padding:'32px 40px', borderRadius:'24px',
            background:'linear-gradient(135deg,#0f3d2e,#1a5c42)',
            boxShadow:'0 12px 40px rgba(15,61,46,0.25)',
            maxWidth:'640px', margin:'52px auto 0',
            position:'relative', overflow:'hidden',
          }}
        >
          <div style={{ position:'absolute',top:'-30px',right:'-30px',width:'160px',height:'160px',borderRadius:'50%',background:'radial-gradient(circle,rgba(255,255,255,0.06) 0%,transparent 70%)',pointerEvents:'none' }}/>
          <div style={{ position:'absolute',bottom:'-20px',left:'-20px',width:'120px',height:'120px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.12) 0%,transparent 70%)',pointerEvents:'none' }}/>

          <p style={{ fontSize:'11px',fontWeight:700,color:'rgba(255,255,255,0.55)',letterSpacing:'0.8px',textTransform:'uppercase' as const,marginBottom:'8px' }}>
            Still have questions?
          </p>
          <h3 style={{ fontSize:'20px',fontWeight:800,color:'white',margin:'0 0 8px 0',lineHeight:1.25 }}>
            Talk to our expert advisors
          </h3>
          <p style={{ fontSize:'13px',color:'rgba(255,255,255,0.65)',marginBottom:'22px' }}>
            Get personalised answers in under 2 minutes.
          </p>
          <div className="faq-bottom-btns" style={{ display:'flex',gap:'12px',justifyContent:'center',flexWrap:'wrap' }}>
            <motion.a
              href="#contact"
              whileHover={{ scale:1.04, y:-2 }}
              whileTap={{ scale:0.97 }}
              style={{
                display:'inline-flex',alignItems:'center',gap:'7px',
                background:'linear-gradient(90deg,#c8922a,#e8b84b)',
                color:'white',fontSize:'13px',fontWeight:800,
                padding:'11px 24px',borderRadius:'999px',
                textDecoration:'none',
                boxShadow:'0 5px 18px rgba(200,146,42,0.40)',
              }}
            >
              Talk to an Expert →
            </motion.a>
            <motion.a
              href="tel:18001234567"
              whileHover={{ scale:1.04, y:-2 }}
              whileTap={{ scale:0.97 }}
              style={{
                display:'inline-flex',alignItems:'center',gap:'7px',
                background:'rgba(255,255,255,0.10)',
                border:'1.5px solid rgba(255,255,255,0.25)',
                color:'white',fontSize:'13px',fontWeight:700,
                padding:'11px 24px',borderRadius:'999px',
                textDecoration:'none',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/>
              </svg>
              1800 123 4567
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
