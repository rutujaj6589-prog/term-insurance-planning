import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const stages = [
  {
    id: 0,
    emoji: '💼',
    color: '#c8922a',
    bgFrom: 'rgba(200,146,42,0.18)',
    bgTo:   'rgba(200,146,42,0.04)',
    glow:   'rgba(200,146,42,0.35)',
    label: 'First Job',
    desc: 'Start your protection journey early.',
    detail: 'Your first paycheck is the best time to lock in the lowest premiums. A term plan started at 22 costs up to 3× less than one started at 35.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <line x1="12" y1="12" x2="12" y2="16"/>
        <line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    ),
  },
  {
    id: 1,
    emoji: '💍',
    color: '#e07b9a',
    bgFrom: 'rgba(224,123,154,0.18)',
    bgTo:   'rgba(224,123,154,0.04)',
    glow:   'rgba(224,123,154,0.30)',
    label: 'Marriage',
    desc: 'Build a secure future together.',
    detail: 'Marriage doubles your responsibilities. Enhance your cover to ensure your partner maintains their lifestyle even in your absence.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
  },
  {
    id: 2,
    emoji: '🏠',
    color: '#3b7dd8',
    bgFrom: 'rgba(59,125,216,0.18)',
    bgTo:   'rgba(59,125,216,0.04)',
    glow:   'rgba(59,125,216,0.30)',
    label: 'Buying House',
    desc: 'Protect your biggest investment.',
    detail: 'A home loan is a 20-year commitment. A term plan equal to your outstanding loan ensures your family never loses the roof over their head.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    id: 3,
    emoji: '👶',
    color: '#3b9e7e',
    bgFrom: 'rgba(59,158,126,0.18)',
    bgTo:   'rgba(59,158,126,0.04)',
    glow:   'rgba(59,158,126,0.30)',
    label: 'Children',
    desc: 'Secure their dreams and education.',
    detail: "Children's education costs rise 10% annually. A term plan guarantees their future never pauses, no matter what.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    id: 4,
    emoji: '🧓',
    color: '#0f3d2e',
    bgFrom: 'rgba(15,61,46,0.18)',
    bgTo:   'rgba(15,61,46,0.04)',
    glow:   'rgba(15,61,46,0.28)',
    label: 'Retirement',
    desc: 'Plan for a worry-free retirement.',
    detail: 'As you near retirement, ensure your spouse and dependents are covered. A term plan bridges the gap until your savings fully take over.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7" r="4"/>
        <path d="M5 20v-2a7 7 0 0 1 14 0v2"/>
      </svg>
    ),
  },
  {
    id: 5,
    emoji: '🏆',
    color: '#c8922a',
    bgFrom: 'rgba(200,146,42,0.18)',
    bgTo:   'rgba(200,146,42,0.04)',
    glow:   'rgba(200,146,42,0.35)',
    label: 'Legacy',
    desc: 'Leave a lasting financial legacy.',
    detail: 'Beyond protection, a term plan with return-of-premium lets you leave a meaningful estate for the next generation.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
  },
]

const CIRCLE_D = 68
const HALF = CIRCLE_D / 2  // 34

/* ── Mobile vertical stepper card ── */
const MobileStageCard = ({
  s, i, active, setActive, inView,
}: {
  s: typeof stages[0]
  i: number
  active: number | null
  setActive: (v: number | null) => void
  inView: boolean
}) => {
  const isActive = active === s.id
  const isLast = i === stages.length - 1
  const lightBg2 = s.bgFrom.replace(/[\d.]+\)$/, '0.12)')
  const lightBorder = s.bgFrom.replace(/[\d.]+\)$/, '0.22)')

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.15 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'flex', gap: '0', position: 'relative' }}
    >
      {/* ── Left: circle + vertical line ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: 64 }}>
        {/* Circle */}
        <motion.div
          onClick={() => setActive(isActive ? null : s.id)}
          whileTap={{ scale: 0.93 }}
          animate={isActive
            ? { scale: 1.08, boxShadow: `0 12px 32px ${s.glow}, 0 0 0 6px ${s.glow.replace(/[\d.]+\)$/, '0.10)')}` }
            : { scale: 1, boxShadow: '0 4px 14px rgba(0,0,0,0.08)' }
          }
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          style={{
            width: 56, height: 56,
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 30%, ${s.bgFrom}, ${s.bgTo})`,
            border: isActive ? `2.5px solid ${s.color}` : '2px solid rgba(200,146,42,0.20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: s.color,
            cursor: 'pointer',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          {/* Icon float */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.8 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          >
            {s.icon}
          </motion.div>

          {/* Active pulse ring */}
          {isActive && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0.7 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 1.1, repeat: Infinity }}
              style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `2px solid ${s.color}`, pointerEvents: 'none' }}
            />
          )}
        </motion.div>

        {/* Vertical dashed line — shown on all except last */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={inView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
            style={{
              flex: 1,
              width: 2,
              minHeight: 32,
              background: `linear-gradient(180deg, ${s.color}90, ${stages[i + 1]?.color ?? s.color}60)`,
              borderRadius: '999px',
              marginTop: 6,
              transformOrigin: 'top',
              /* dashed via repeating-linear-gradient */
              backgroundImage: `repeating-linear-gradient(180deg, ${s.color}80 0px, ${s.color}80 6px, transparent 6px, transparent 12px)`,
            }}
          />
        )}
      </div>

      {/* ── Right: label + detail card ── */}
      <div style={{ flex: 1, paddingLeft: 16, paddingBottom: isLast ? 0 : 24, paddingTop: 4 }}>
        {/* Header row — always visible */}
        <div
          onClick={() => setActive(isActive ? null : s.id)}
          style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 4 }}
        >
          {/* Step number */}
          <span style={{
            fontSize: '10px', fontWeight: 800, letterSpacing: '0.8px',
            color: s.color, background: lightBg2,
            padding: '2px 8px', borderRadius: '999px',
            border: `1px solid ${lightBorder}`,
            textTransform: 'uppercase' as const, flexShrink: 0,
          }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          {/* Emoji */}
          <span style={{ fontSize: '20px', lineHeight: 1 }}>{s.emoji}</span>
          {/* Label */}
          <motion.span
            animate={{ color: isActive ? s.color : '#1c2e25' }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: '15px', fontWeight: 800, lineHeight: 1.2, flex: 1 }}
          >
            {s.label}
          </motion.span>
          {/* Chevron */}
          <motion.div
            animate={{ rotate: isActive ? 180 : 0 }}
            transition={{ duration: 0.28 }}
            style={{ width: 24, height: 24, borderRadius: '50%', background: isActive ? s.color : 'rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#5a6b61'} strokeWidth="2.5" strokeLinecap="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </motion.div>
        </div>

        {/* Short desc — always visible */}
        {!isActive && (
          <p style={{ fontSize: '12.5px', color: '#7a8c82', lineHeight: 1.5, margin: '6px 0 0', paddingRight: 8 }}>
            {s.desc}
          </p>
        )}

        {/* Expanded detail */}
        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              key="detail"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <motion.div
                initial={{ y: -8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.32 }}
                style={{
                  marginTop: 10,
                  borderRadius: 16,
                  padding: '16px',
                  background: `linear-gradient(135deg, ${lightBg2} 0%, rgba(255,255,255,0.95) 60%)`,
                  border: `1.5px solid ${lightBorder}`,
                  boxShadow: `0 8px 28px ${s.glow.replace(/[\d.]+\)$/, '0.14)')}`,
                }}
              >
                <p style={{ fontSize: '13px', color: '#4a5c52', lineHeight: 1.7, margin: '0 0 14px' }}>
                  {s.detail}
                </p>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: s.color, color: 'white',
                    fontSize: '12px', fontWeight: 700,
                    padding: '9px 18px', borderRadius: '999px',
                    textDecoration: 'none',
                    boxShadow: `0 4px 14px ${s.glow.replace(/[\d.]+\)$/, '0.28)')}`,
                  }}
                >
                  Get Covered Now
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </motion.a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function LifeStages() {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="life-stages" ref={ref} style={{
      background: 'linear-gradient(180deg, #faf8f4 0%, #f0ede4 100%)',
      padding: '80px 0 72px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* dot grid */}
      <div style={{ position:'absolute',inset:0,backgroundImage:'radial-gradient(circle,rgba(15,61,46,0.035) 1px,transparent 1px)',backgroundSize:'28px 28px',pointerEvents:'none' }}/>
      {/* blobs */}
      <div style={{ position:'absolute',top:'-80px',left:'-80px',width:'300px',height:'300px',borderRadius:'50%',background:'radial-gradient(circle,rgba(200,146,42,0.07) 0%,transparent 70%)',pointerEvents:'none' }}/>
      <div style={{ position:'absolute',bottom:'-80px',right:'-80px',width:'300px',height:'300px',borderRadius:'50%',background:'radial-gradient(circle,rgba(15,61,46,0.06) 0%,transparent 70%)',pointerEvents:'none' }}/>

      <div className="container" style={{ width:'100%' }}>

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity:0, y:24 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ textAlign:'center', marginBottom:'64px' }}
        >
          <motion.div
            initial={{ opacity:0, scale:0.85 }}
            animate={inView ? { opacity:1, scale:1 } : {}}
            transition={{ delay:0.1, duration:0.4 }}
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
            Life Stages
          </motion.div>

          <h2 style={{ fontSize:'clamp(24px,2.6vw,34px)', fontWeight:800, color:'#1c2416', letterSpacing:'-0.4px', lineHeight:1.2, margin:0 }}>
            Life Stages,{' '}
            <span style={{ color:'#c8922a', position:'relative', display:'inline-block' }}>
              Lifelong Protection
              <motion.svg
                style={{ position:'absolute', bottom:'-7px', left:0, width:'100%', height:'7px' }}
                viewBox="0 0 200 7" fill="none"
              >
                <motion.path
                  d="M2 5 Q50 1 100 5 Q150 9 198 5"
                  stroke="#c8922a" strokeWidth="2.5" strokeLinecap="round" fill="none"
                  initial={{ pathLength:0, opacity:0 }}
                  animate={inView ? { pathLength:1, opacity:1 } : {}}
                  transition={{ delay:0.7, duration:0.9 }}
                />
              </motion.svg>
            </span>
          </h2>
        </motion.div>

        {/* ═══════════════════════════════════
            DESKTOP: horizontal circles + SVG line
            MOBILE:  vertical stepper (one by one)
        ════════════════════════════════════ */}

        {/* ── DESKTOP Layout ── */}
        <div className="life-stages-desktop-view">
          <div style={{ position:'relative' }}>

            {/* SVG connecting line */}
            <svg
              viewBox="0 0 600 88"
              preserveAspectRatio="none"
              style={{
                position:'absolute',
                top:0, left:0, width:'100%', height:`${CIRCLE_D}px`,
                pointerEvents:'none', zIndex:0, overflow:'visible',
              }}
            >
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%"   stopColor="#c8922a" stopOpacity="0.9"/>
                  <stop offset="50%"  stopColor="#e8b84b" stopOpacity="1"/>
                  <stop offset="100%" stopColor="#c8922a" stopOpacity="0.9"/>
                </linearGradient>
                <filter id="lineglow">
                  <feGaussianBlur stdDeviation="2" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {[0,1,2,3,4].map(i => {
                const x1 = (i + 0.5) * 100 + 34
                const x2 = (i + 1.5) * 100 - 34
                const y  = HALF
                return (
                  <motion.line
                    key={i}
                    x1={x1} y1={y} x2={x2} y2={y}
                    stroke="url(#lineGrad)"
                    strokeWidth="2.5"
                    strokeDasharray="6 8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#lineglow)"
                    initial={{ pathLength:0, opacity:0 }}
                    animate={inView ? { pathLength:1, opacity:1 } : {}}
                    transition={{ delay:0.5 + i*0.12, duration:0.5, ease:'easeOut' }}
                  />
                )
              })}

              {inView && (
                <motion.circle
                  r="5" fill="#e8b84b"
                  filter="url(#lineglow)"
                  initial={{ cx: 50 + 34, cy: HALF, opacity:0 }}
                  animate={{
                    cx: [50+34, 150-34, 150+34, 250-34, 250+34, 350-34, 350+34, 450-34, 450+34, 550-34],
                    cy: HALF,
                    opacity:[0,1,1,1,1,1,1,1,1,0],
                  }}
                  transition={{ delay:1.2, duration:2.4, ease:'easeInOut', repeat:Infinity, repeatDelay:3 }}
                />
              )}
            </svg>

            {/* Stage circles grid */}
            <div style={{
              display:'grid', gridTemplateColumns:'repeat(6,1fr)',
              gap:'0', position:'relative', zIndex:1,
            }}>
              {stages.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity:0, y:44, scale:0.85 }}
                  animate={inView ? { opacity:1, y:0, scale:1 } : {}}
                  transition={{ delay:0.28 + i*0.10, duration:0.6, ease:[0.22,1,0.36,1] }}
                  onClick={() => setActive(active === s.id ? null : s.id)}
                  style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'14px', cursor:'pointer' }}
                >
                  <motion.div
                    whileHover={{ scale:1.13, y:-6 }}
                    whileTap={{ scale:0.95 }}
                    animate={active === s.id
                      ? { scale:1.10, y:-8, boxShadow:`0 16px 40px ${s.glow}, 0 0 0 8px ${s.glow.replace(/[\d.]+\)$/,'0.12)')}` }
                      : { scale:1,    y:0,  boxShadow:`0 4px 16px rgba(0,0,0,0.07)` }
                    }
                    transition={{ type:'spring', stiffness:280, damping:22 }}
                    style={{
                      width: CIRCLE_D, height: CIRCLE_D,
                      borderRadius:'50%',
                      background:`radial-gradient(circle at 35% 30%, ${s.bgFrom}, ${s.bgTo})`,
                      border: active === s.id
                        ? `2.5px solid ${s.color}`
                        : '2px solid rgba(200,146,42,0.18)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color: s.color,
                      position:'relative',
                    }}
                  >
                    <motion.div
                      animate={{ y:[0,-4,0] }}
                      transition={{ duration:2.8 + i*0.3, repeat:Infinity, ease:'easeInOut', delay:i*0.4 }}
                    >
                      {s.icon}
                    </motion.div>

                    {active === s.id && (
                      <motion.div
                        initial={{ scale:0.85, opacity:0.7 }}
                        animate={{ scale:1.55, opacity:0 }}
                        transition={{ duration:1.1, repeat:Infinity }}
                        style={{
                          position:'absolute', inset:0, borderRadius:'50%',
                          border:`2px solid ${s.color}`,
                          pointerEvents:'none',
                        }}
                      />
                    )}

                    <motion.div
                      initial={{ x:'-100%', opacity:0 }}
                      whileHover={{ x:'150%', opacity:0.25 }}
                      transition={{ duration:0.5 }}
                      style={{
                        position:'absolute', inset:0, borderRadius:'50%',
                        background:'linear-gradient(105deg,transparent 30%,white 50%,transparent 70%)',
                        pointerEvents:'none',
                      }}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity:0 }}
                    animate={inView ? { opacity:1 } : {}}
                    transition={{ delay:0.5 + i*0.10 }}
                    style={{ textAlign:'center' }}
                  >
                    <motion.div
                      animate={{ color: active === s.id ? s.color : '#1c2e25' }}
                      transition={{ duration:0.25 }}
                      style={{ fontSize:'14px', fontWeight:800, lineHeight:1.2, marginBottom:'5px' }}
                    >
                      {s.label}
                    </motion.div>
                    <div style={{ fontSize:'12px', color:'#7a8c82', lineHeight:1.5, maxWidth:'100px', margin:'0 auto' }}>
                      {s.desc}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Detail card — desktop only */}
            <AnimatePresence mode="wait">
              {active !== null && (() => {
                const s = stages[active]
                const lightBg  = s.bgFrom.replace(/[\d.]+\)$/, '0.07)')
                const lightBg2 = s.bgFrom.replace(/[\d.]+\)$/, '0.13)')
                const lightBorder = s.bgFrom.replace(/[\d.]+\)$/, '0.25)')
                const particles = [
                  { x:'8%',  y:'20%', size:60,  delay:0    },
                  { x:'85%', y:'15%', size:80,  delay:0.15 },
                  { x:'70%', y:'70%', size:50,  delay:0.08 },
                  { x:'20%', y:'75%', size:40,  delay:0.22 },
                  { x:'50%', y:'8%',  size:35,  delay:0.18 },
                ]
                return (
                  <motion.div
                    key={active}
                    className="life-stages-detail"
                    initial={{ opacity:0, y:28, scale:0.95 }}
                    animate={{ opacity:1, y:0,  scale:1    }}
                    exit={{    opacity:0, y:16, scale:0.96  }}
                    transition={{ duration:0.45, ease:[0.22,1,0.36,1] }}
                    style={{
                      marginTop:'36px',
                      borderRadius:'28px',
                      padding:'36px 40px',
                      position:'relative', overflow:'hidden',
                      background:`linear-gradient(135deg, ${lightBg2} 0%, rgba(255,255,255,0.92) 50%, ${lightBg} 100%)`,
                      backdropFilter:'blur(16px)',
                      border:`1.5px solid ${lightBorder}`,
                      boxShadow:`0 20px 60px ${s.glow.replace(/[\d.]+\)$/,'0.18)')}, 0 4px 20px rgba(0,0,0,0.04)`,
                    }}
                  >
                    {particles.map((p, pi) => (
                      <motion.div
                        key={pi}
                        initial={{ scale:0, opacity:0 }}
                        animate={{ scale:[0.8,1.1,0.9,1], opacity:[0,0.6,0.5,0.55] }}
                        transition={{ delay:p.delay, duration:1.2, ease:'easeOut' }}
                        style={{
                          position:'absolute',
                          left:p.x, top:p.y,
                          width:p.size, height:p.size,
                          borderRadius:'50%',
                          background:`radial-gradient(circle, ${s.bgFrom.replace(/[\d.]+\)$/,'0.55)')}, transparent)`,
                          filter:'blur(18px)',
                          pointerEvents:'none',
                          zIndex:0,
                        }}
                      />
                    ))}

                    <motion.div
                      initial={{ x:'-110%', opacity:0 }}
                      animate={{ x:'110%', opacity:[0, 0.18, 0] }}
                      transition={{ delay:0.2, duration:0.9, ease:'easeInOut' }}
                      style={{
                        position:'absolute', top:0, left:0, right:0, bottom:0,
                        background:`linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.55) 50%, transparent 70%)`,
                        pointerEvents:'none', zIndex:1,
                      }}
                    />

                    <div className="life-stages-detail-row" style={{ position:'relative', zIndex:2, display:'flex', alignItems:'center', gap:'28px' }}>
                      <motion.div
                        initial={{ scale:0, rotate:-20, opacity:0 }}
                        animate={{ scale:1,  rotate:0,  opacity:1  }}
                        transition={{ delay:0.1, type:'spring', stiffness:260, damping:16 }}
                        whileHover={{ rotate:[0,8,-8,0], scale:1.08 }}
                        style={{
                          width:80, height:80, borderRadius:'24px', flexShrink:0,
                          background:`linear-gradient(135deg, ${s.bgFrom.replace(/[\d.]+\)$/,'0.35)')}, ${s.bgTo.replace(/[\d.]+\)$/,'0.12)')})`,
                          display:'flex', alignItems:'center', justifyContent:'center',
                          fontSize:'36px',
                          border:`1.5px solid ${lightBorder}`,
                          boxShadow:`0 8px 24px ${s.glow.replace(/[\d.]+\)$/,'0.20)')}`,
                        }}
                      >
                        {s.emoji}
                      </motion.div>

                      <div style={{ flex:1 }}>
                        <motion.div
                          initial={{ opacity:0, x:-16 }}
                          animate={{ opacity:1, x:0 }}
                          transition={{ delay:0.12 }}
                          style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}
                        >
                          <span style={{
                            fontSize:'10px', fontWeight:800, letterSpacing:'1px',
                            textTransform:'uppercase' as const,
                            color:s.color, background:lightBg2,
                            padding:'3px 10px', borderRadius:'999px',
                            border:`1px solid ${lightBorder}`,
                          }}>
                            Stage {active + 1} of {stages.length}
                          </span>
                        </motion.div>

                        <motion.div
                          initial={{ opacity:0, x:-16 }}
                          animate={{ opacity:1, x:0 }}
                          transition={{ delay:0.18 }}
                          style={{ fontSize:'22px', fontWeight:900, color:s.color, marginBottom:'8px', lineHeight:1.15 }}
                        >
                          {s.label}
                        </motion.div>

                        <motion.div
                          initial={{ opacity:0, y:8 }}
                          animate={{ opacity:1, y:0 }}
                          transition={{ delay:0.26, duration:0.45 }}
                          style={{ fontSize:'13.5px', color:'#4a5c52', lineHeight:1.7, maxWidth:'520px' }}
                        >
                          {s.detail}
                        </motion.div>

                        <motion.div
                          initial={{ opacity:0, y:10 }}
                          animate={{ opacity:1, y:0 }}
                          transition={{ delay:0.34 }}
                          style={{ display:'flex', alignItems:'center', gap:'12px', marginTop:'18px' }}
                        >
                          <motion.a
                            href="#contact"
                            whileHover={{ scale:1.04, y:-2, boxShadow:`0 10px 28px ${s.glow}` }}
                            whileTap={{ scale:0.97 }}
                            style={{
                              display:'inline-flex', alignItems:'center', gap:'7px',
                              background:s.color, color:'white',
                              fontSize:'12.5px', fontWeight:700,
                              padding:'10px 20px', borderRadius:'999px',
                              textDecoration:'none',
                              boxShadow:`0 4px 16px ${s.glow.replace(/[\d.]+\)$/,'0.30)')}`,
                            }}
                          >
                            Get Covered Now
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                              <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                          </motion.a>

                          <motion.button
                            whileHover={{ scale:1.04, color:s.color }}
                            onClick={e => { e.stopPropagation(); setActive(null) }}
                            style={{
                              background:'transparent', border:`1px solid ${lightBorder}`,
                              color:'#7a8c82', fontSize:'12px', fontWeight:600,
                              padding:'10px 18px', borderRadius:'999px', cursor:'pointer',
                              display:'flex', alignItems:'center', gap:'6px',
                            }}
                          >
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                            </svg>
                            Close
                          </motion.button>
                        </motion.div>
                      </div>

                      <motion.div
                        className="life-stages-detail-progress"
                        initial={{ opacity:0, x:16 }}
                        animate={{ opacity:1, x:0 }}
                        transition={{ delay:0.2 }}
                        style={{ display:'flex', flexDirection:'column', gap:'8px', alignItems:'center', flexShrink:0 }}
                      >
                        {stages.map((_, di) => (
                          <motion.div
                            key={di}
                            onClick={e => { e.stopPropagation(); setActive(di) }}
                            animate={{
                              width:  di === active ? 28 : 8,
                              background: di === active ? s.color : 'rgba(0,0,0,0.12)',
                            }}
                            transition={{ duration:0.3 }}
                            style={{ height:8, borderRadius:'999px', cursor:'pointer' }}
                          />
                        ))}
                      </motion.div>
                    </div>
                  </motion.div>
                )
              })()}
            </AnimatePresence>
          </div>
        </div>

        {/* ── MOBILE vertical stepper ── */}
        <div className="life-stages-mobile-view" style={{ display: 'flex', flexDirection: 'column' }}>
          {stages.map((s, i) => (
            <MobileStageCard
              key={s.id}
              s={s}
              i={i}
              active={active}
              setActive={setActive}
              inView={inView}
            />
          ))}
        </div>

      </div>

      {/* ── Responsive show/hide ── */}
      <style>{`
        .life-stages-desktop-view { display: block; }
        .life-stages-mobile-view  { display: none;  }

        @media (max-width: 768px) {
          .life-stages-desktop-view { display: none;  }
          .life-stages-mobile-view  { display: flex; flex-direction: column; }
        }

        @media (max-width: 900px) {
          .life-stages-detail { padding: 24px 22px !important; }
          .life-stages-detail-row { gap: 20px !important; }
          .life-stages-detail-progress { display: none !important; }
        }
      `}</style>

    </section>
  )
}
