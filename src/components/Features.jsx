import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// ── Card 1: Tone Shuffler ──
const TONES = [
  { label: 'Gen Z', status: 'ACTIVE', color: '#00D4FF' },
  { label: 'Villain', status: 'ACTIVE', color: '#FF006E' },
  { label: 'Corporate', status: 'ACTIVE', color: '#7C3AED' },
  { label: 'NPC Mode', status: 'ACTIVE', color: '#00D4FF' },
  { label: 'Uwu Soft', status: 'ACTIVE', color: '#FF006E' },
  { label: 'Dark Academia', status: 'ACTIVE', color: '#7C3AED' },
]

function ToneShuffler() {
  const [idx, setIdx] = useState(0)
  const [flipping, setFlipping] = useState(false)
  useEffect(() => {
    const iv = setInterval(() => {
      setFlipping(true)
      setTimeout(() => { setIdx(i => (i+1)%TONES.length); setFlipping(false) }, 350)
    }, 2800)
    return () => clearInterval(iv)
  }, [])
  const tone = TONES[idx]
  return (
    <div className="card-base p-6 flex flex-col gap-5 h-full">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-ghost/40 tracking-widest uppercase">Tone Engine</span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-brand">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-brand pulse-dot" />SYS ONLINE
        </span>
      </div>
      <div className="space-y-2.5">
        {['Active Tone','Intensity','Output Ready'].map((row, ri) => (
          <div key={row} className="flex items-center justify-between py-2 border-b border-white/5">
            <span className="font-mono text-xs text-ghost/40">{row}</span>
            {ri === 0 ? (
              <span
                className="font-mono text-sm font-medium transition-all duration-300"
                style={{
                  color: tone.color,
                  filter: `drop-shadow(0 0 6px ${tone.color}80)`,
                  transform: flipping ? 'rotateX(20deg)' : 'rotateX(0deg)',
                  display:'inline-block',
                  perspective:'800px',
                }}
              >{tone.label}</span>
            ) : ri === 1 ? (
              <div className="flex gap-1">
                {[1,2,3].map(b=>(
                  <div key={b} className="w-4 h-1.5 rounded-full" style={{background: b<=2?tone.color:'rgba(255,255,255,0.1)'}} />
                ))}
              </div>
            ) : (
              <span className="font-mono text-xs" style={{color:tone.color}}>✓ READY</span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-auto pt-4 border-t border-white/5">
        <p className="font-sora font-semibold text-sm text-ghost/90 leading-snug">
          Instantly rewrite text into wildly different internet tones.
        </p>
        <p className="font-sora text-xs text-ghost/40 mt-1">27 personalities and counting.</p>
      </div>
    </div>
  )
}

// ── Card 2: Telemetry Typewriter ──
const MESSAGES = [
  { from: '"Can you please review my PR?"', to: 'bestie can u like... look at my PR??? it\'s giving 🙏✨' },
  { from: '"I resign effective immediately."', to: 'You have NOT seen the last of me. This is NOT over. I will RETURN.' },
  { from: '"Meeting moved to 3pm."', to: 'Per my last email, synergizing our bandwidth, the meeting cadence has been optimized to 15:00 hours.' },
]

function TelemetryTypewriter() {
  const [msgIdx, setMsgIdx] = useState(0)
  const [display, setDisplay] = useState('')
  const [phase, setPhase] = useState('typing') // typing | scramble | done
  const intervalRef = useRef(null)
  const scrambleRef = useRef(null)
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'

  useEffect(() => {
    let charIdx = 0
    const target = MESSAGES[msgIdx].to
    setDisplay('')
    setPhase('typing')
    intervalRef.current = setInterval(() => {
      charIdx++
      setDisplay(target.slice(0, charIdx))
      if (charIdx >= target.length) {
        clearInterval(intervalRef.current)
        setPhase('done')
        setTimeout(() => {
          setPhase('scramble')
          let sc = 0
          scrambleRef.current = setInterval(() => {
            setDisplay(Array.from({length: target.length}, () => CHARS[Math.floor(Math.random()*CHARS.length)]).join(''))
            sc++
            if (sc > 14) {
              clearInterval(scrambleRef.current)
              setMsgIdx(i => (i+1) % MESSAGES.length)
            }
          }, 30)
        }, 2200)
      }
    }, 22)
    return () => { clearInterval(intervalRef.current); clearInterval(scrambleRef.current) }
  }, [msgIdx])

  const msg = MESSAGES[msgIdx]
  return (
    <div className="card-base p-6 flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-ghost/40 tracking-widest uppercase">Transform Feed</span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-magenta-brand">
          <span className="w-1.5 h-1.5 rounded-full bg-magenta-brand pulse-dot" />LIVE
        </span>
      </div>
      <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
        <p className="font-mono text-[10px] text-ghost/30 mb-1 uppercase tracking-widest">Input</p>
        <p className="font-mono text-xs text-ghost/50 italic">{msg.from}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-px bg-gradient-to-r from-cyan-brand/30 via-magenta-brand/30 to-transparent" />
        <span className="font-mono text-[9px] text-ghost/30 uppercase tracking-widest">Translating</span>
        <div className="flex-1 h-px bg-gradient-to-l from-magenta-brand/30 via-cyan-brand/30 to-transparent" />
      </div>
      <div className="rounded-xl bg-cyan-brand/[0.05] border border-cyan-brand/10 p-3 min-h-[5rem] flex-1">
        <p className="font-mono text-[10px] text-cyan-brand/60 mb-1 uppercase tracking-widest">Output</p>
        <p className="font-mono text-xs text-ghost/90 leading-relaxed break-words">
          {display}<span className="text-cyan-brand blink">|</span>
        </p>
      </div>
      <div className="mt-auto pt-4 border-t border-white/5">
        <p className="font-sora font-semibold text-sm text-ghost/90 leading-snug">
          Shareable outputs built for social and viral engagement.
        </p>
        <p className="font-sora text-xs text-ghost/40 mt-1">Screenshot it. Post it. Watch the replies pile up.</p>
      </div>
    </div>
  )
}

// ── Card 3: Signal Graph ──
const DATA = [18, 29, 41, 55, 67, 79, 84]
const LABELS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const W = 260, H = 110, PAD = 10
function toX(i) { return PAD + (i/(DATA.length-1))*(W-PAD*2) }
function toY(v) { const min=15, max=90; return H - PAD - ((v-min)/(max-min))*(H-PAD*2) }
const pathD = DATA.map((v,i)=>`${i===0?'M':'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ')
const totalLen = 320 // approximate

function SignalGraph() {
  const pathRef = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [drawn, setDrawn] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e])=>{ if(e.isIntersecting){ setDrawn(true); obs.disconnect() }},{threshold:0.3})
    if(sectionRef.current) obs.observe(sectionRef.current)
    return ()=>obs.disconnect()
  },[])

  useEffect(()=>{
    const path = pathRef.current; if(!path||!drawn) return
    path.style.strokeDasharray = totalLen
    path.style.strokeDashoffset = totalLen
    const start = performance.now()
    const dur = 1600
    const raf = requestAnimationFrame(function tick(now){
      const p = Math.min((now-start)/dur, 1)
      const ease = 1 - Math.pow(1-p, 3)
      path.style.strokeDashoffset = totalLen*(1-ease)
      if(p<1) requestAnimationFrame(tick)
    })
    return ()=>cancelAnimationFrame(raf)
  },[drawn])

  return (
    <div ref={sectionRef} className="card-base p-6 flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-ghost/40 tracking-widest uppercase">Engagement Signal</span>
        <span className="font-mono text-xs text-purple-brand">7-day avg</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="font-sora font-bold text-3xl text-ghost">84%</span>
        <span className="font-mono text-xs text-cyan-brand">↑ share rate</span>
      </div>
      <div className="relative overflow-visible">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{height:H}}>
          <defs>
            <filter id="glow-path">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED"/>
              <stop offset="100%" stopColor="#00D4FF"/>
            </linearGradient>
          </defs>
          {/* Grid lines */}
          {[30,50,70,90].map(v=>(
            <line key={v} x1={PAD} y1={toY(v)} x2={W-PAD} y2={toY(v)} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
          ))}
          {/* Main path */}
          <path ref={pathRef} d={pathD} fill="none" stroke="url(#line-grad)" strokeWidth="2.5" filter="url(#glow-path)" style={{strokeLinecap:'round',strokeLinejoin:'round'}}/>
          {/* Data points */}
          {DATA.map((v,i)=>(
            <g key={i} onMouseEnter={()=>setHovered(i)} onMouseLeave={()=>setHovered(null)}>
              <circle cx={toX(i)} cy={toY(v)} r={hovered===i?6:3.5}
                fill={hovered===i?'#00D4FF':'#05050F'} stroke="#00D4FF" strokeWidth="2"
                style={{transition:'r 0.2s, fill 0.2s', filter: hovered===i?'drop-shadow(0 0 6px #00D4FF)':''}}/>
              {hovered===i&&(
                <g>
                  <rect x={toX(i)-22} y={toY(v)-28} width="44" height="20" rx="4" fill="#0D0D1A" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
                  <text x={toX(i)} y={toY(v)-14} textAnchor="middle" fill="#00D4FF" fontSize="10" fontFamily="Fira Code">{v}%</text>
                </g>
              )}
            </g>
          ))}
        </svg>
        <div className="flex justify-between mt-1">
          {LABELS.map(l=><span key={l} className="font-mono text-[9px] text-ghost/25">{l}</span>)}
        </div>
      </div>
      <div className="mt-auto pt-4 border-t border-white/5">
        <p className="font-sora font-semibold text-sm text-ghost/90 leading-snug">
          Premium, fast, polished AI — with fun customization controls.
        </p>
        <p className="font-sora text-xs text-ghost/40 mt-1">Results arrive in under 2 seconds.</p>
      </div>
    </div>
  )
}

// ── Features Section ──
export default function Features() {
  const sectionRef = useRef(null)
  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.fromTo('.feat-card', {opacity:0,y:60},{
        opacity:1,y:0,duration:.9,stagger:.15,ease:'power2.out',
        scrollTrigger:{trigger:'.feat-card',start:'top 80%',toggleActions:'play none none none'}
      })
    }, sectionRef)
    return ()=>ctx.revert()
  },[])
  return (
    <section id="features" ref={sectionRef} className="relative py-28 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="font-mono text-xs text-cyan-brand tracking-[0.25em] uppercase mb-3">What it does</p>
          <h2 className="font-sora font-bold text-ghost leading-tight" style={{fontSize:'clamp(2rem,4vw,3rem)'}} data-cursor="text">
            Three things, done right.
          </h2>
          <p className="font-sora text-ghost/50 mt-3 max-w-lg" style={{fontSize:'clamp(0.9rem,1.5vw,1rem)'}}>
            No feature bloat. No settings you'll never use. Just the three things that make your writing actually interesting.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="feat-card opacity-0 h-full"><ToneShuffler /></div>
          <div className="feat-card opacity-0 h-full"><TelemetryTypewriter /></div>
          <div className="feat-card opacity-0 h-full"><SignalGraph /></div>
        </div>
      </div>
    </section>
  )
}
