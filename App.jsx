import { useState, useEffect, useRef } from 'react'
import imgFounder from './founder.jpg'

/* ═══════════════════════════════════════════════════
   BRAND CONSTANTS
═══════════════════════════════════════════════════ */
const A = '#ED6F19'   // amber
const K = '#0A0A0A'   // ink
const W = '#FFFFFF'   // white
const P = '#F5F2EE'   // paper

/* ═══════════════════════════════════════════════════
   SVG LOGO COMPONENTS — exact designer paths
═══════════════════════════════════════════════════ */
function LogoLight({ h = 26 }) {
  return (
    <svg height={h} viewBox="0 0 800 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block'}} role="img" aria-label="Provara">
      <path fill={K} d="M133.55,75.93a17.35,17.35,0,0,1,7.78,6.47,19.75,19.75,0,0,1,0,20,17.22,17.22,0,0,1-7.78,6.5,29.07,29.07,0,0,1-11.92,2.26H109.74v15.19H100V73.68h21.66A29.24,29.24,0,0,1,133.55,75.93Zm-2.67,24.22a9.45,9.45,0,0,0,3.31-7.75,9.45,9.45,0,0,0-3.31-7.74q-3.32-2.72-9.7-2.71H109.74v20.91h11.44Q127.57,102.86,130.88,100.15Z"/>
      <path fill={K} d="M224.36,126.32,213.6,110.9a17.14,17.14,0,0,1-2,.08H199.69v15.34h-9.78V73.68h21.66a29.17,29.17,0,0,1,11.92,2.25,17.37,17.37,0,0,1,7.79,6.47,18.13,18.13,0,0,1,2.7,10,17.83,17.83,0,0,1-2.89,10.23,17.18,17.18,0,0,1-8.31,6.39l12.11,17.3Zm-3.54-41.66q-3.3-2.72-9.7-2.71H199.69v21h11.43q6.39,0,9.7-2.74a9.55,9.55,0,0,0,3.31-7.79A9.42,9.42,0,0,0,220.82,84.66Z"/>
      <path fill={K} d="M291.06,123.58a26,26,0,0,1-10.15-9.7,28,28,0,0,1,0-27.76,26,26,0,0,1,10.15-9.7,31.93,31.93,0,0,1,29,0,26,26,0,0,1,10.16,9.67,28.13,28.13,0,0,1,0,27.82,26,26,0,0,1-10.16,9.67,31.93,31.93,0,0,1-29,0Zm24-7.45a17.1,17.1,0,0,0,6.61-6.62,20,20,0,0,0,0-19,17.1,17.1,0,0,0-6.61-6.62,20.15,20.15,0,0,0-19,0,17.1,17.1,0,0,0-6.61,6.62,20,20,0,0,0,0,19,17.1,17.1,0,0,0,6.61,6.62,20.15,20.15,0,0,0,19,0Z"/>
      <path fill={A} d="M426.89,73.68,404,126.32h-9.63l-23-52.64h10.6l17.53,40.61,17.67-40.61Z"/>
      <polygon fill={A} points="506.37 126.32 516.53 126.32 492.77 73.68 483.14 73.68 459.45 126.32 469.53 126.32 487.88 83.45 506.37 126.32"/>
      <path fill={K} d="M593.77,126.32,583,110.9a17.24,17.24,0,0,1-2,.08H569.1v15.34h-9.78V73.68H581a29.21,29.21,0,0,1,11.92,2.25,17.37,17.37,0,0,1,7.79,6.47,18.13,18.13,0,0,1,2.7,10,17.83,17.83,0,0,1-2.89,10.23,17.18,17.18,0,0,1-8.31,6.39l12.11,17.3Zm-3.54-41.66q-3.3-2.72-9.7-2.71H569.1v21h11.43q6.39,0,9.7-2.74a9.55,9.55,0,0,0,3.31-7.79A9.42,9.42,0,0,0,590.23,84.66Z"/>
      <polygon fill={K} points="689.87 126.32 700.03 126.32 676.27 73.68 666.64 73.68 642.95 126.32 653.03 126.32 671.38 83.45 689.87 126.32"/>
    </svg>
  )
}
function LogoDark({ h = 26 }) {
  return (
    <svg height={h} viewBox="0 0 600.06 54.15" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block'}} role="img" aria-label="Provara">
      <path fill={W} d="M33.58,3a17.28,17.28,0,0,1,7.78,6.47,18,18,0,0,1,2.71,10,18.08,18.08,0,0,1-2.71,10A17.24,17.24,0,0,1,33.58,36,29.21,29.21,0,0,1,21.66,38.2H9.78V53.4H0V.75H21.66A29,29,0,0,1,33.58,3ZM30.91,27.22a9.4,9.4,0,0,0,3.31-7.74,9.44,9.44,0,0,0-3.31-7.75Q27.6,9,21.21,9H9.78V29.93H21.21Q27.6,29.93,30.91,27.22Z"/>
      <path fill={W} d="M124.39,53.4,113.64,38c-.46.05-1.13.07-2,.07H99.72V53.4H90V.75h21.66A29.07,29.07,0,0,1,123.53,3a17.34,17.34,0,0,1,7.78,6.47,18.11,18.11,0,0,1,2.71,10,17.85,17.85,0,0,1-2.9,10.23,17.24,17.24,0,0,1-8.31,6.39l12.11,17.3Zm-3.53-41.67Q117.55,9,111.15,9H99.72V30h11.43q6.39,0,9.71-2.75a9.55,9.55,0,0,0,3.3-7.78A9.46,9.46,0,0,0,120.86,11.73Z"/>
      <path fill={W} d="M191.1,50.65A25.85,25.85,0,0,1,180.94,41a26.72,26.72,0,0,1-3.68-13.88,26.69,26.69,0,0,1,3.68-13.87A25.85,25.85,0,0,1,191.1,3.5a31.85,31.85,0,0,1,29,0,26,26,0,0,1,10.15,9.66A26.56,26.56,0,0,1,234,27.07,26.57,26.57,0,0,1,230.28,41a26,26,0,0,1-10.15,9.66,31.85,31.85,0,0,1-29,0Zm24-7.44a17.26,17.26,0,0,0,6.62-6.62,19,19,0,0,0,2.4-9.52,19,19,0,0,0-2.4-9.51,17.26,17.26,0,0,0-6.62-6.62,20.13,20.13,0,0,0-19,0,17.12,17.12,0,0,0-6.62,6.62,18.91,18.91,0,0,0-2.41,9.51,18.92,18.92,0,0,0,2.41,9.52,17.12,17.12,0,0,0,6.62,6.62,20.2,20.2,0,0,0,19,0Z"/>
      <path fill={A} d="M326.92.75,304,53.4h-9.63L271.34.75H282l17.52,40.61L317.14.75Z"/>
      <polygon fill={A} points="406.4 53.4 416.56 53.4 392.8 0.75 383.17 0.75 359.48 53.4 369.56 53.4 387.91 10.53 406.4 53.4"/>
      <path fill={W} d="M493.8,53.4,483,38a20.31,20.31,0,0,1-2,.07H469.13V53.4h-9.77V.75H481A29,29,0,0,1,492.93,3a17.31,17.31,0,0,1,7.79,6.47,18.11,18.11,0,0,1,2.71,10,17.85,17.85,0,0,1-2.9,10.23,17.24,17.24,0,0,1-8.31,6.39l12.11,17.3Zm-3.54-41.67Q487,9,480.56,9H469.13V30h11.43q6.39,0,9.7-2.75a9.53,9.53,0,0,0,3.31-7.78A9.44,9.44,0,0,0,490.26,11.73Z"/>
      <polygon fill={W} points="589.9 53.4 600.06 53.4 576.3 0.75 566.67 0.75 542.98 53.4 553.06 53.4 571.41 10.53 589.9 53.4"/>
    </svg>
  )
}
/* VA monogram — amber only, for accents */
function VAMark({ size = 60, color = A }) {
  return (
    <svg width={size * 1.35} height={size} viewBox="450 60 265 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block'}}>
      <path fill={color} d="M426.89,73.68,404,126.32h-9.63l-23-52.64h10.6l17.53,40.61,17.67-40.61Z"/>
      <polygon fill={color} points="506.37 126.32 516.53 126.32 492.77 73.68 483.14 73.68 459.45 126.32 469.53 126.32 487.88 83.45 506.37 126.32"/>
    </svg>
  )
}

/* ═══════════════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════════════ */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); obs.disconnect() }
    }, { threshold: 0.07 })
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return ref
}

/* ═══════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════ */
function Navbar() {
  const [sc, setSc] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setSc(window.scrollY > 80)
    window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn)
  }, [])
  const links = [['Services','#services'],['P6 Scheduling','#scheduling'],
                 ['Sectors','#sectors'],['Leadership','#leadership'],['Contact','#contact']]

  /* Over hero = dark bar with solid opaque bg so logo is always readable */
  const onDark = !sc

  return (
    <header style={{
      position:'fixed', top:0, left:0, right:0, zIndex:200,
      height:'76px',
      padding:'0 clamp(20px,5vw,80px)',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      /* Solid black over hero so white logo is perfectly readable.
         Frosted paper when scrolled into light sections. */
      background: onDark ? 'rgba(10,10,10,.96)' : 'rgba(245,242,238,.97)',
      borderBottom: onDark ? '1px solid rgba(255,255,255,.1)' : '1px solid var(--rule)',
      backdropFilter: 'blur(24px)',
      transition: 'background .4s ease, border-color .4s ease',
    }}>
      <a href="#" style={{textDecoration:'none', display:'flex', alignItems:'center'}}>
        {/* LogoDark = white letters + amber VA, always crisp on dark bg.
            LogoLight = black letters + amber VA, crisp on paper bg. */}
        {onDark ? <LogoDark h={38} /> : <LogoLight h={38} />}
      </a>
      <nav className="hide-m" style={{display:'flex', gap:'36px'}}>
        {links.map(([l,h]) => (
          <a key={l} href={h} className="nav-a"
            style={{color: onDark ? 'rgba(255,255,255,.6)' : undefined}}>
            {l}
          </a>
        ))}
      </nav>
      <a href="#contact" className="btn-primary hide-m" style={{padding:'11px 28px', fontSize:'10px'}}>
        Let's Talk
      </a>
      <button className="show-m" onClick={() => setOpen(!open)}
        style={{background:'none', border:'none', cursor:'pointer', padding:'8px', flexDirection:'column', gap:'5px'}} aria-label="Menu">
        {[0,1,2].map(i => (
          <span key={i} style={{display:'block', width:'22px', height:'1.5px',
            background: onDark ? 'rgba(255,255,255,.85)' : 'var(--ink)',
            transition:'all .3s',
            transform: open && i===0 ? 'rotate(45deg) translate(4px,4px)' : open && i===2 ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
            opacity: open && i===1 ? 0 : 1}} />
        ))}
      </button>
      {open && (
        <div style={{position:'fixed', inset:0, top:'76px', background:'rgba(245,242,238,.99)',
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'28px', zIndex:199}}>
          {links.map(([l,h]) => <a key={l} href={h} className="nav-a" style={{fontSize:'16px'}} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="#contact" className="btn-primary" onClick={() => setOpen(false)}>Let's Talk</a>
        </div>
      )}
    </header>
  )
}

/* ═══════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════ */
function Hero() {
  return (
    <section style={{
      position:'relative',
      minHeight:'100vh',
      background: K,
      display:'flex', flexDirection:'column', justifyContent:'flex-end',
      overflow:'hidden',
      padding:'0 clamp(20px,5vw,80px) clamp(56px,8vw,96px)',
    }}>
      {/* Fine grid lines — blueprint aesthetic */}
      <div style={{position:'absolute', inset:0, pointerEvents:'none',
        backgroundImage:`
          linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)
        `,
        backgroundSize:'60px 60px',
      }} />

      {/* Giant VA watermark — extreme scale */}
      <div className="bg-breathe" style={{
        position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%,-52%)',
        pointerEvents:'none',
        width:'90vw', maxWidth:'1000px',
      }}>
        <VAMark size={400} color="rgba(237,111,25,.18)" />
      </div>

      {/* Amber vertical line — left accent */}
      <div style={{
        position:'absolute', left:'clamp(20px,5vw,80px)', top:0, bottom:0,
        width:'1px', background:`linear-gradient(to bottom, transparent 10%, ${A} 30%, ${A} 70%, transparent 90%)`,
        opacity:.35,
      }} />

      {/* Top bar — coordinates */}
      <div className="h1" style={{
        position:'absolute', top:'clamp(80px,10vw,110px)', left:'clamp(20px,5vw,80px)', right:'clamp(20px,5vw,80px)',
        display:'flex', justifyContent:'space-between', alignItems:'center',
        borderTop:`1px solid rgba(255,255,255,.1)`,
        paddingTop:'16px',
      }}>
        <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.18em', color:'rgba(255,255,255,.3)'}}>
          29°25′N&nbsp;&nbsp;98°29′W&nbsp;&nbsp;SAN ANTONIO, TX
        </span>
        <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.18em', color:'rgba(255,255,255,.3)'}}>
          EST. 2024
        </span>
      </div>

      {/* Main headline — Bebas Neue, cinematic scale */}
      <div style={{position:'relative', zIndex:2}}>
        <div className="h2" style={{marginBottom:'8px'}}>
          <span style={{fontFamily:'var(--mono)', fontSize:'10px', letterSpacing:'.26em',
            color:A, textTransform:'uppercase'}}>
            Construction Management · P6 Scheduling
          </span>
        </div>

        <h1 style={{margin:'0 0 0', lineHeight:.88, letterSpacing:'-.01em'}}>
          <div className="h3" style={{
            fontFamily:'var(--display)',
            fontSize:'clamp(72px,11vw,160px)',
            color:W, display:'block',
          }}>STRATEGIC</div>
          <div className="h4" style={{
            fontFamily:'var(--display)',
            fontSize:'clamp(72px,11vw,160px)',
            color:A, display:'block',
          }}>CONSTRUCTION</div>
          <div className="h5" style={{
            fontFamily:'var(--display)',
            fontSize:'clamp(72px,11vw,160px)',
            color:W, display:'block',
          }}>LEADERSHIP.</div>
        </h1>

        <hr className="hr-dark hL" style={{margin:'32px 0', width:'80px', borderTop:`1px solid ${A}`}} />

        <div className="h6" style={{
          display:'grid', gridTemplateColumns:'1fr 1fr',
          gap:'40px', maxWidth:'780px',
        }}>
          <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'clamp(14px,1.3vw,16px)',
            lineHeight:1.8, color:'rgba(255,255,255,.5)', margin:0}}>
            Owner's representation, CPM/P6 scheduling, and capital project advisory
            for projects across commercial, healthcare, self storage, and industrial sectors.
          </p>
          <div style={{display:'flex', flexDirection:'column', justifyContent:'flex-end', gap:'12px'}}>
            <a href="#contact" className="btn-primary">Schedule a Consultation →</a>
            <a href="#services" className="btn-ghost-light">View Services</a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{position:'absolute', right:'clamp(20px,5vw,80px)', bottom:'clamp(56px,8vw,96px)',
        display:'flex', flexDirection:'column', alignItems:'center', gap:'8px'}}>
        <div style={{width:'1px', height:'60px',
          background:'linear-gradient(to bottom, rgba(237,111,25,.8), transparent)',
          animation:'scrollY 2.4s ease-in-out infinite'}} />
        <span style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.22em',
          color:'rgba(255,255,255,.3)', writingMode:'vertical-rl', transform:'rotate(180deg)'}}>SCROLL</span>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   ABOUT — split editorial
═══════════════════════════════════════════════════ */
function About() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="about" style={{background:P, padding:'0'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr'}} className="col-2">
        {/* Left — statement */}
        <div ref={r1} className="rv" style={{
          padding:'clamp(64px,8vw,120px) clamp(20px,5vw,80px)',
          borderRight:'1px solid var(--rule)',
        }}>
          <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'36px'}}>
            <span className="amber-rule" />
            <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:'var(--amber)'}}>
              ABOUT PROVARA
            </span>
          </div>
          <h2 style={{
            fontFamily:'var(--display)',
            fontSize:'clamp(48px,6vw,88px)',
            lineHeight:.9, letterSpacing:'-.01em',
            color:'var(--ink)', marginBottom:'40px',
          }}>
            WHERE<br />VISION<br />MEETS<br /><span style={{color:A}}>EXECUTION.</span>
          </h2>
          <blockquote style={{
            borderLeft:`3px solid ${A}`,
            paddingLeft:'20px',
            marginTop:'48px',
          }}>
            <p style={{fontFamily:'var(--body)', fontStyle:'italic', fontWeight:300,
              fontSize:'clamp(15px,1.4vw,18px)', lineHeight:1.75, color:'var(--ink)', margin:'0 0 12px'}}>
              "Projects fail in the gaps between responsibility and accountability.
              We close those gaps."
            </p>
            <cite style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.14em',
              color:'var(--ghost)', fontStyle:'normal'}}>— MITHUL YELDANDI, FOUNDER</cite>
          </blockquote>
        </div>

        {/* Right — copy + credentials */}
        <div ref={r2} className="rv d2" style={{
          padding:'clamp(64px,8vw,120px) clamp(20px,5vw,80px)',
          background:'var(--paper2)',
        }}>
          <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'16px',
            lineHeight:2, color:'var(--mid)', marginBottom:'24px'}}>
            Provara was founded to fill the gap between owners who need results
            and construction teams that need direction. We bring owner-side leadership,
            systems thinking, and field-level accountability to every engagement.
          </p>
          <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'16px',
            lineHeight:2, color:'var(--mid)', marginBottom:'48px'}}>
            Our framework combines rigorous CPM/P6 scheduling with proactive risk management
            and documentation that protects the owner's position at every decision point —
            from pre-development through final closeout.
          </p>

          {/* Credential table */}
          <div style={{borderTop:'1px solid var(--rule)'}}>
            <div style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em',
              color:'var(--ghost)', padding:'12px 0', borderBottom:'1px solid var(--rule)'}}>
              CREDENTIALS & AFFILIATIONS
            </div>
            {[
              ['PMP', 'Project Management Professional — PMI'],
              ['CCM', 'Certified Construction Manager — CMAA'],
              ['MCM', 'Master of Construction Mgmt — UT Arlington'],
              ['CMAA','Program Chair, South Central Texas Chapter'],
              ['ABET','Program Evaluator — Engineering Accreditation'],
            ].map(([code, desc]) => (
              <div key={code} style={{display:'flex', alignItems:'center', gap:'16px',
                padding:'12px 0', borderBottom:'1px solid var(--rule)'}}>
                <span style={{
                  fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.1em',
                  color:A, minWidth:'40px', fontWeight:700,
                }}>{code}</span>
                <span style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'13px', color:'var(--mid)'}}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SERVICES — numbered list, editorial grid
═══════════════════════════════════════════════════ */
const SVCS = [
  ["Owner's Representation", "Independent owner-side advocacy through design, procurement, and construction. Your interests protected at every decision point — not your contractor's."],
  ["Construction Management", "Full program oversight from groundbreaking through closeout: contractor coordination, schedule control, quality assurance, and cost management."],
  ["Capital Project Advisory", "Strategic guidance on delivery methods, budget structuring, procurement strategy, and risk allocation for major capital investments."],
  ["Development Consulting", "Pre-development advisory covering feasibility, entitlement strategy, design management, and delivery planning for ground-up development."],
  ["Facilities & Asset Strategy", "Long-range planning, operational readiness, and asset management frameworks that protect the value of built environments over time."],
  ["Due Diligence & Risk Oversight", "Independent technical review, project audits, and risk assessments for investors, lenders, and acquirers evaluating construction exposure."],
  ["Program Management", "Multi-site, multi-phase program oversight with standardized reporting, governance, and controls from a single accountable point of contact."],
  ["Contractor Coordination", "Structured RFI and submittal management, interface coordination across trades, and documentation frameworks that prevent disputes."],
]

function Services() {
  const rH = useReveal()
  return (
    <section id="services" style={{background:K, padding:'clamp(64px,8vw,120px) clamp(20px,5vw,80px)'}}>
      <div style={{maxWidth:'1280px', margin:'0 auto'}}>
        {/* Header row */}
        <div ref={rH} className="rv" style={{
          display:'flex', justifyContent:'space-between', alignItems:'flex-end',
          paddingBottom:'32px', borderBottom:`1px solid rgba(255,255,255,.1)`,
          marginBottom:'0',
        }}>
          <div>
            <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px'}}>
              <span className="amber-rule" />
              <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:A}}>WHAT WE DO</span>
            </div>
            <h2 style={{fontFamily:'var(--display)', fontSize:'clamp(40px,5vw,72px)',
              color:W, lineHeight:.9, letterSpacing:'-.01em', margin:0}}>
              SERVICES BUILT<br />FOR OWNERS.
            </h2>
          </div>
          <a href="#contact" className="btn-primary">Request Consultation →</a>
        </div>

        {/* Service rows — table-style */}
        {SVCS.map(([title, body], i) => {
          const r = useReveal()
          return (
            <div key={title} ref={r} className={`rv d${Math.min((i%4)+1,5)}`}
              style={{
                display:'grid', gridTemplateColumns:'64px 1fr 1fr',
                gap:'0', padding:'28px 0',
                borderBottom:'1px solid rgba(255,255,255,.07)',
                transition:'background .3s',
                cursor:'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(237,111,25,.04)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{fontFamily:'var(--mono)', fontSize:'11px', color:'var(--amber-dim)',
                letterSpacing:'.06em', paddingTop:'2px'}}>
                {String(i+1).padStart(2,'0')}
              </span>
              <h3 style={{fontFamily:'var(--body)', fontWeight:500,
                fontSize:'clamp(15px,1.5vw,18px)', color:W, lineHeight:1.3, paddingRight:'40px'}}>
                {title}
              </h3>
              <p style={{fontFamily:'var(--body)', fontWeight:300,
                fontSize:'14px', lineHeight:1.85, color:'rgba(255,255,255,.45)', margin:0}}>
                {body}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   P6 SCHEDULING — hero feature section
═══════════════════════════════════════════════════ */
const SCHED = [
  ['CPM SCHEDULES', 'CPM Schedule Development', "Baseline schedules built to Critical Path Method standards — activity-sequenced, resource-loaded, and structured to withstand owner, lender, and contractor scrutiny."],
  ['PRIMAVERA P6', 'P6 & MS Project Expert Delivery', "Expert scheduling in Primavera P6 and MS Project. Schedules your field team can actually execute and your PM can defend in any review meeting."],
  ['UPDATES', 'Schedule Updates & Maintenance', "Systematic updates with variance analysis, look-ahead windows, and clear narrative reporting — written in plain English, not just Gantt charts."],
  ['FORENSICS', 'Delay Analysis & Claims Support', "Forensic schedule analysis, time impact assessments, and contemporaneous documentation that protects your position in disputes and claims."],
  ['RECOVERY', 'Recovery Scheduling', "When a project falls behind: identify critical path bottlenecks, model recovery scenarios, build executable acceleration plans."],
  ['REVIEW', "Owner's Schedule Review", "Independent audit of contractor-submitted schedules — finding gaps, logic errors, and unrealistic durations before they become cost issues."],
]

function Scheduling() {
  const rH = useReveal()
  const [active, setActive] = useState(0)
  return (
    <section id="scheduling" style={{background:P, padding:'0', overflow:'hidden'}}>
      {/* Top bar — bold statement */}
      <div ref={rH} className="rv" style={{
        padding:'clamp(64px,8vw,96px) clamp(20px,5vw,80px) 0',
        borderBottom:'1px solid var(--rule)',
        paddingBottom:'48px',
      }}>
        <div style={{maxWidth:'1280px', margin:'0 auto',
          display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(32px,5vw,80px)', alignItems:'end'}} className="col-2">
          <div>
            <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px'}}>
              <span className="amber-rule" />
              <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:A}}>
                PRIMAVERA P6 · CPM · MS PROJECT
              </span>
            </div>
            <h2 style={{fontFamily:'var(--display)', fontSize:'clamp(40px,5.5vw,80px)',
              color:K, lineHeight:.9, letterSpacing:'-.01em', margin:0}}>
              SCHEDULING<br />THAT SURVIVES<br /><span style={{color:A}}>SCRUTINY.</span>
            </h2>
          </div>
          <div>
            <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'16px',
              lineHeight:2, color:'var(--mid)', marginBottom:'28px'}}>
              Most schedules are built to satisfy a contract requirement, not to manage
              a project. Provara builds CPM and P6 schedules that are field-executable,
              legally defensible, and genuinely useful — from bid phase through closeout.
            </p>
            <div style={{background:K, padding:'20px 24px',
              display:'flex', alignItems:'center', gap:'16px'}}>
              <VAMark size={20} color={A} />
              <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'13px',
                color:'rgba(255,255,255,.6)', margin:0, lineHeight:1.7}}>
                Every schedule includes a written narrative, logic summary,
                and critical path explanation in plain English.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive schedule items */}
      <div style={{maxWidth:'1280px', margin:'0 auto',
        padding:'0 clamp(20px,5vw,80px) clamp(64px,8vw,96px)'}}>
        {SCHED.map(([code, title, body], i) => {
          const r = useReveal()
          const isActive = active === i
          return (
            <div key={code} ref={r} className={`rv d${Math.min((i%3)+1,5)}`}
              onClick={() => setActive(i)}
              style={{
                display:'grid',
                gridTemplateColumns: isActive ? '120px 1fr 1fr' : '120px 1fr 0',
                gap:'0',
                padding:'24px 0',
                borderBottom:'1px solid var(--rule)',
                cursor:'pointer',
                transition:'all .4s cubic-bezier(.16,1,.3,1)',
                overflow:'hidden',
              }}
            >
              <div style={{display:'flex', flexDirection:'column', gap:'4px'}}>
                <span style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.18em',
                  color: isActive ? A : 'var(--ghost)',
                  transition:'color .3s'}}>
                  {String(i+1).padStart(2,'0')}
                </span>
                <span style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.14em',
                  color: isActive ? A : 'var(--ghost)', transition:'color .3s'}}>
                  {code}
                </span>
              </div>
              <h3 style={{
                fontFamily:'var(--body)', fontWeight: isActive ? 500 : 400,
                fontSize:'clamp(15px,1.5vw,18px)',
                color: isActive ? K : 'var(--mid)',
                lineHeight:1.3, paddingRight:'24px',
                transition:'color .3s',
              }}>
                {title}
                {!isActive && (
                  <span style={{display:'block', fontFamily:'var(--mono)', fontSize:'8px',
                    letterSpacing:'.1em', color:'var(--ghost)', marginTop:'4px', fontWeight:400}}>
                    CLICK TO EXPAND
                  </span>
                )}
              </h3>
              <div style={{
                overflow:'hidden',
                maxHeight: isActive ? '200px' : '0',
                opacity: isActive ? 1 : 0,
                transition:'max-height .5s cubic-bezier(.16,1,.3,1), opacity .4s',
              }}>
                <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'14px',
                  lineHeight:1.85, color:'var(--mid)', margin:0, paddingRight:'20px'}}>
                  {body}
                </p>
                <a href="#contact" style={{
                  display:'inline-flex', alignItems:'center', gap:'6px',
                  fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.14em',
                  color:A, textDecoration:'none', marginTop:'16px',
                  textTransform:'uppercase',
                }}>
                  Get a Quote →
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTORS — dark, bold
═══════════════════════════════════════════════════ */
const SECTORS = [
  ['01', 'Commercial Construction',    'Office, retail, and mixed-use'],
  ['02', 'Self Storage Development',   'Ground-up and conversion'],
  ['03', 'Healthcare Facilities',      'Complex regulated environments'],
  ['04', 'Capital Projects',           'Institutional & government scale'],
  ['05', 'Industrial & Logistics',     'Warehouse, distribution, manufacturing'],
  ['06', 'Mixed-Use Development',      'Phased, multi-stakeholder programs'],
  ['07', 'Institutional & Education',  'Campus and civic programs'],
  ['08', 'Investment Due Diligence',   'Lender and acquirer review'],
]

function Sectors() {
  const rH = useReveal()
  return (
    <section id="sectors" style={{background:K, padding:'clamp(64px,8vw,120px) clamp(20px,5vw,80px)'}}>
      <div style={{maxWidth:'1280px', margin:'0 auto'}}>
        <div ref={rH} className="rv" style={{
          display:'flex', justifyContent:'space-between', alignItems:'flex-end',
          marginBottom:'56px',
        }}>
          <div>
            <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px'}}>
              <span className="amber-rule" />
              <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:A}}>SECTORS</span>
            </div>
            <h2 style={{fontFamily:'var(--display)', fontSize:'clamp(40px,5vw,72px)',
              color:W, lineHeight:.9, letterSpacing:'-.01em', margin:0}}>
              WHO WE SERVE.
            </h2>
          </div>
          <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'14px',
            lineHeight:1.9, color:'rgba(255,255,255,.4)', maxWidth:'320px', margin:0}}>
            Owners, developers, GCs, subcontractors, and institutional investors
            across complex project types and geographies.
          </p>
        </div>

        {/* Sector grid — 4 columns */}
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:'1px',
          background:'rgba(255,255,255,.06)'}}>
          {SECTORS.map(([num, name, sub], i) => {
            const r = useReveal()
            return (
              <div key={num} ref={r} className={`rv d${(i%4)+1}`}
                style={{
                  padding:'36px 28px',
                  background:K,
                  borderTop:`2px solid transparent`,
                  transition:'border-color .3s, background .3s',
                  cursor:'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor = A; e.currentTarget.style.background = 'rgba(237,111,25,.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor = 'transparent'; e.currentTarget.style.background = K; }}
              >
                <div style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.14em',
                  color:'var(--amber-dim)', marginBottom:'20px'}}>{num}</div>
                <h3 style={{fontFamily:'var(--body)', fontWeight:500, fontSize:'16px',
                  color:W, lineHeight:1.3, marginBottom:'8px'}}>{name}</h3>
                <p style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.1em',
                  color:'rgba(255,255,255,.3)', margin:0}}>{sub}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   LEADERSHIP — full-bleed photo, editorial
═══════════════════════════════════════════════════ */
function Leadership() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="leadership" style={{background:P, overflow:'hidden'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', minHeight:'90vh'}} className="col-2">

        {/* Photo side */}
        <div ref={r1} className="rv" style={{position:'relative', minHeight:'600px'}}>
          <img src={imgFounder} alt="Mithul Yeldandi"
            style={{
              position:'absolute', inset:0,
              width:'100%', height:'100%',
              objectFit:'cover',
              objectPosition:'center 10%',
              filter:'grayscale(15%) contrast(1.05)',
            }} />
          {/* Amber overlay corner */}
          <div style={{
            position:'absolute', top:0, left:0,
            width:'6px', height:'80px',
            background:A,
          }} />
          <div style={{
            position:'absolute', top:0, left:0,
            width:'80px', height:'6px',
            background:A,
          }} />
          {/* Name plate — bottom */}
          <div style={{
            position:'absolute', bottom:0, left:0, right:0,
            background:'linear-gradient(to top, rgba(10,10,10,.95) 0%, transparent 100%)',
            padding:'80px 40px 36px',
          }}>
            <div style={{fontFamily:'var(--display)', fontSize:'clamp(32px,4vw,52px)',
              color:W, lineHeight:.9, letterSpacing:'-.01em', marginBottom:'8px'}}>
              MITHUL YELDANDI
            </div>
            <div style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:A}}>
              FOUNDER & PRINCIPAL · PMP · CCM
            </div>
          </div>
        </div>

        {/* Bio side */}
        <div ref={r2} className="rv d2"
          style={{padding:'clamp(56px,7vw,96px) clamp(20px,5vw,72px)', background:'var(--paper2)'}}>
          <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'32px'}}>
            <span className="amber-rule" />
            <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:A}}>LEADERSHIP</span>
          </div>

          <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'15px',
            lineHeight:2, color:'var(--mid)', marginBottom:'20px'}}>
            Mithul Yeldandi founded Provara with a clear conviction: owners deserve the
            same caliber of strategic construction leadership that major institutions
            take for granted. His career sits at the intersection of owner representation,
            capital project delivery, and construction management.
          </p>
          <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'15px',
            lineHeight:2, color:'var(--mid)', marginBottom:'20px'}}>
            He has led construction and facilities operations at the director level for
            complex real estate portfolios, managed projects for one of the nation's
            top-ranked ENR general contractors, and completed graduate study in
            construction management at the University of Texas at Arlington.
          </p>
          <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'15px',
            lineHeight:2, color:'var(--mid)', marginBottom:'40px'}}>
            Mithul serves as Program Chair for the CMAA South Central Texas Chapter
            and as a Program Evaluator for ABET — investing in the next generation
            of construction management professionals.
          </p>

          {/* Stats row */}
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'1px',
            background:'var(--rule)', border:'1px solid var(--rule)', marginBottom:'36px'}}>
            {[
              ['PMP', 'Project Mgmt Prof.'],
              ['CCM', 'Certified CM'],
              ['MCM', 'UT Arlington'],
            ].map(([code, label]) => (
              <div key={code} style={{background:P, padding:'20px 16px', textAlign:'center'}}>
                <div style={{fontFamily:'var(--display)', fontSize:'28px', color:A, lineHeight:1}}>{code}</div>
                <div style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.12em',
                  color:'var(--ghost)', marginTop:'6px'}}>{label}</div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div style={{borderTop:'1px solid var(--rule)'}}>
            {[
              ['SCHEDULING', 'CPM · Primavera P6 · Delay Analysis'],
              ['INDUSTRY',   'CMAA Program Chair · ABET Evaluator'],
              ['SECTORS',    'Commercial · Healthcare · Self Storage'],
              ['LOCATION',   'San Antonio, TX · Multi-state'],
            ].map(([lbl, detail], i) => (
              <div key={lbl} style={{display:'flex', gap:'20px', padding:'12px 0',
                borderBottom:'1px solid var(--rule)'}}>
                <span style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.16em',
                  color:A, minWidth:'80px', paddingTop:'2px', flexShrink:0}}>{lbl}</span>
                <span style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'13px', color:'var(--mid)'}}>{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   APPROACH — dark, numbered
═══════════════════════════════════════════════════ */
function Approach() {
  const rH = useReveal()
  const steps = [
    ['01', 'ALIGN BEFORE YOU BUILD',       'Every engagement begins with a deep diagnostic — scope, risk, team capability, owner objectives. Misalignment at the start compounds exponentially through construction.'],
    ['02', 'BUILD DEFENSIBLE SYSTEMS',     'We install the reporting structures, documentation standards, and decision protocols that give owners real-time visibility and legal defensibility throughout.'],
    ['03', 'CLOSE THE GAPS',               'Most projects fail in the white space between contracts. We identify those gaps early and assign ownership before they become disputes.'],
    ['04', 'DELIVER WITH ACCOUNTABILITY',  'We measure success against your objectives — not industry averages. On-budget, on-schedule, and operationally ready is the baseline, not the ceiling.'],
  ]
  return (
    <section id="approach" style={{background:K, padding:'clamp(64px,8vw,120px) clamp(20px,5vw,80px)'}}>
      <div style={{maxWidth:'1280px', margin:'0 auto'}}>
        <div ref={rH} className="rv" style={{marginBottom:'64px'}}>
          <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'20px'}}>
            <span className="amber-rule" />
            <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:A}}>OUR APPROACH</span>
          </div>
          <h2 style={{fontFamily:'var(--display)', fontSize:'clamp(40px,5.5vw,80px)',
            color:W, lineHeight:.9, letterSpacing:'-.01em', margin:0}}>
            EXECUTION<br />WITHOUT<br /><span style={{color:A}}>BLIND SPOTS.</span>
          </h2>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1px',
          background:'rgba(255,255,255,.05)'}} className="col-2">
          {steps.map(([num, title, body], i) => {
            const r = useReveal()
            return (
              <div key={num} ref={r} className={`rv d${i+1}`}
                style={{background:K, padding:'48px 40px', borderTop:`2px solid transparent`,
                  transition:'border-color .3s, background .3s'}}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor=A; e.currentTarget.style.background='rgba(237,111,25,.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor='transparent'; e.currentTarget.style.background=K; }}
              >
                <div style={{fontFamily:'var(--display)', fontSize:'72px',
                  color:'rgba(237,111,25,.1)', lineHeight:1, marginBottom:'24px',
                  letterSpacing:'-.02em'}}>{num}</div>
                <h3 style={{fontFamily:'var(--display)', fontSize:'clamp(20px,2.2vw,28px)',
                  color:W, letterSpacing:'.02em', marginBottom:'16px', lineHeight:1.1}}>{title}</h3>
                <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'14px',
                  lineHeight:1.9, color:'rgba(255,255,255,.45)', margin:0}}>{body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   CONTACT — split, dark/paper
═══════════════════════════════════════════════════ */
function Contact() {
  const r1 = useReveal(), r2 = useReveal()
  const [form, setForm] = useState({name:'',company:'',service:'',message:''})
  const [sent, setSent] = useState(false)
  const submit = e => {
    e.preventDefault()
    const sub  = encodeURIComponent(`Provara Inquiry — ${form.name}${form.company ? ' · '+form.company : ''}`)
    const body = encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`)
    window.open(`mailto:info@provarausa.com?subject=${sub}&body=${body}`)
    setSent(true)
  }
  const fi = {
    width:'100%',
    border:'none', borderBottom:'1px solid rgba(255,255,255,.15)',
    padding:'12px 0', fontFamily:'var(--body)', fontWeight:300,
    fontSize:'14px', color:W, outline:'none', background:'transparent',
    transition:'border-color .25s',
  }
  const lb = {fontFamily:'var(--mono)', fontWeight:400, fontSize:'9px',
    letterSpacing:'.18em', textTransform:'uppercase',
    color:'rgba(255,255,255,.3)', display:'block', marginBottom:'8px'}

  return (
    <section id="contact" style={{background:K}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr'}} className="col-2">

        {/* Left */}
        <div ref={r1} className="rv" style={{
          padding:'clamp(64px,8vw,120px) clamp(20px,5vw,80px)',
          borderRight:'1px solid rgba(255,255,255,.06)',
          display:'flex', flexDirection:'column', justifyContent:'space-between',
        }}>
          <div>
            <div style={{display:'flex', alignItems:'center', gap:'12px', marginBottom:'32px'}}>
              <span className="amber-rule" />
              <span style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.2em', color:A}}>CONTACT</span>
            </div>
            <h2 style={{fontFamily:'var(--display)', fontSize:'clamp(48px,6vw,92px)',
              color:W, lineHeight:.88, letterSpacing:'-.01em', marginBottom:'40px'}}>
              BRING<br />CONTROL<br />BACK TO<br /><span style={{color:A}}>THE PROJECT.</span>
            </h2>
            <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'15px',
              lineHeight:2, color:'rgba(255,255,255,.42)', marginBottom:'48px', maxWidth:'420px'}}>
              Tell us about your project. We respond within one business day
              with an honest assessment of where we can add value.
            </p>
          </div>
          <div>
            <div style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.18em',
              color:A, marginBottom:'8px'}}>EMAIL</div>
            <a href="mailto:info@provarausa.com"
              style={{fontFamily:'var(--display)', fontSize:'clamp(18px,2.5vw,32px)',
                color:W, textDecoration:'none', letterSpacing:'-.01em', transition:'color .25s',
                display:'block', marginBottom:'40px'}}
              onMouseEnter={e => e.currentTarget.style.color=A}
              onMouseLeave={e => e.currentTarget.style.color=W}>
              INFO@PROVARAUSA.COM
            </a>
            <div style={{borderTop:'1px solid rgba(255,255,255,.1)', paddingTop:'32px'}}>
              <LogoDark h={18} />
              <p style={{fontFamily:'var(--body)', fontStyle:'italic', fontWeight:300,
                fontSize:'13px', color:'rgba(255,255,255,.25)', marginTop:'10px', lineHeight:1.6}}>
                Vision Aligned. Value Assured.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div ref={r2} className="rv d2"
          style={{padding:'clamp(64px,8vw,120px) clamp(20px,5vw,80px)', background:'var(--ink2)'}}>
          {sent ? (
            <div style={{display:'flex', flexDirection:'column', alignItems:'center',
              justifyContent:'center', height:'100%', textAlign:'center', gap:'24px'}}>
              <VAMark size={48} color={A} />
              <h3 style={{fontFamily:'var(--display)', fontSize:'40px', color:W, letterSpacing:'-.01em'}}>
                EMAIL DRAFT READY.
              </h3>
              <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'14px',
                color:'rgba(255,255,255,.4)', maxWidth:'320px', lineHeight:1.8}}>
                Your email client has opened. Send when ready — we respond within one business day.
              </p>
              <button onClick={() => setSent(false)}
                style={{fontFamily:'var(--mono)', fontSize:'9px', letterSpacing:'.16em',
                  color:A, background:'none', border:'none', cursor:'pointer', textTransform:'uppercase'}}>
                ← Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} style={{display:'flex', flexDirection:'column', gap:'0'}}>
              <div style={{fontFamily:'var(--display)', fontSize:'clamp(24px,3vw,40px)',
                color:W, letterSpacing:'-.01em', marginBottom:'48px', lineHeight:.9}}>
                TELL US ABOUT<br />YOUR PROJECT.
              </div>

              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'32px', marginBottom:'32px'}}>
                <div>
                  <label style={lb}>Name *</label>
                  <input required type="text" placeholder="Jane Smith" value={form.name}
                    onChange={e => setForm({...form, name:e.target.value})} style={fi}
                    onFocus={e => e.target.style.borderBottomColor=A}
                    onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.15)'} />
                </div>
                <div>
                  <label style={lb}>Company</label>
                  <input type="text" placeholder="Organization" value={form.company}
                    onChange={e => setForm({...form, company:e.target.value})} style={fi}
                    onFocus={e => e.target.style.borderBottomColor=A}
                    onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.15)'} />
                </div>
              </div>

              <div style={{marginBottom:'32px'}}>
                <label style={lb}>Service Interest</label>
                <select value={form.service} onChange={e => setForm({...form, service:e.target.value})}
                  style={{...fi, appearance:'none', cursor:'pointer',
                    background:'transparent', color: form.service ? W : 'rgba(255,255,255,.3)'}}
                  onFocus={e => e.target.style.borderBottomColor=A}
                  onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.15)'}>
                  <option value="" style={{background:'#1a1a1a'}}>Select a service...</option>
                  <option style={{background:'#1a1a1a'}}>CPM / P6 Scheduling</option>
                  <option style={{background:'#1a1a1a'}}>Owner's Representation</option>
                  <option style={{background:'#1a1a1a'}}>Construction Management</option>
                  <option style={{background:'#1a1a1a'}}>Capital Project Advisory</option>
                  <option style={{background:'#1a1a1a'}}>Development Consulting</option>
                  <option style={{background:'#1a1a1a'}}>Due Diligence & Risk Oversight</option>
                  <option style={{background:'#1a1a1a'}}>Program Management</option>
                  <option style={{background:'#1a1a1a'}}>Delay Analysis & Claims</option>
                  <option style={{background:'#1a1a1a'}}>Other / Multiple</option>
                </select>
              </div>

              <div style={{marginBottom:'48px'}}>
                <label style={lb}>Project Description *</label>
                <textarea required rows={5}
                  placeholder="Project type, location, timeline, and where you need support..."
                  value={form.message} onChange={e => setForm({...form, message:e.target.value})}
                  style={{...fi, resize:'none', lineHeight:1.8}}
                  onFocus={e => e.target.style.borderBottomColor=A}
                  onBlur={e => e.target.style.borderBottomColor='rgba(255,255,255,.15)'} />
              </div>

              <button type="submit" className="btn-primary"
                style={{alignSelf:'flex-start', fontSize:'11px'}}>
                Send Inquiry →
              </button>
              <p style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.12em',
                color:'rgba(255,255,255,.2)', marginTop:'16px'}}>
                OPENS EMAIL CLIENT · RESPONSE WITHIN ONE BUSINESS DAY
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{background:'var(--ink2)', borderTop:'1px solid rgba(255,255,255,.06)',
      padding:'clamp(40px,5vw,64px) clamp(20px,5vw,80px)'}}>
      <div style={{maxWidth:'1280px', margin:'0 auto'}}>
        <div style={{display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr',
          gap:'40px', marginBottom:'48px'}} className="col-2">
          <div>
            <LogoDark h={20} />
            <p style={{fontFamily:'var(--body)', fontWeight:300, fontSize:'13px',
              color:'rgba(255,255,255,.25)', marginTop:'14px', lineHeight:1.8, maxWidth:'260px'}}>
              Construction management, P6 scheduling,
              and owner's representation for projects that
              cannot afford failure.
            </p>
            <div style={{marginTop:'16px', fontFamily:'var(--mono)', fontSize:'9px',
              letterSpacing:'.14em', color:'rgba(255,255,255,.2)', lineHeight:1.8}}>
              SAN ANTONIO, TX<br />INFO@PROVARAUSA.COM
            </div>
          </div>
          {[
            {h:'COMPANY',  items:[['About','#about'],['Leadership','#leadership'],['Our Approach','#approach']]},
            {h:'SERVICES', items:[['P6 Scheduling','#scheduling'],["Owner's Rep",'#services'],['Construction Mgmt','#services'],['Due Diligence','#services']]},
            {h:'CONNECT',  items:[['Email Us','mailto:info@provarausa.com'],['LinkedIn','https://www.linkedin.com/in/yeldandi/'],['Schedule a Call','#contact']]},
          ].map(col => (
            <div key={col.h}>
              <div style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.22em',
                color:A, marginBottom:'16px'}}>{col.h}</div>
              {col.items.map(([lbl, href]) => (
                <a key={lbl} href={href}
                  style={{display:'block', fontFamily:'var(--body)', fontWeight:300,
                    fontSize:'13px', color:'rgba(255,255,255,.3)', textDecoration:'none',
                    marginBottom:'9px', transition:'color .25s'}}
                  onMouseEnter={e => e.currentTarget.style.color='rgba(255,255,255,.8)'}
                  onMouseLeave={e => e.currentTarget.style.color='rgba(255,255,255,.3)'}
                  {...(href.startsWith('http') ? {target:'_blank', rel:'noopener noreferrer'} : {})}>
                  {lbl}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div style={{borderTop:'1px solid rgba(255,255,255,.06)', paddingTop:'20px',
          display:'flex', justifyContent:'space-between', alignItems:'center',
          flexWrap:'wrap', gap:'12px'}}>
          <p style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.14em',
            color:'rgba(255,255,255,.18)', margin:0}}>
            © {new Date().getFullYear()} PROVARA. ALL RIGHTS RESERVED.
          </p>
          <p style={{fontFamily:'var(--mono)', fontSize:'8px', letterSpacing:'.14em',
            color:'rgba(255,255,255,.18)', margin:0}}>
            VISION ALIGNED. VALUE ASSURED.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════ */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Scheduling />
      <Sectors />
      <Leadership />
      <Approach />
      <Contact />
      <Footer />
    </>
  )
}
