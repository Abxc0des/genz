import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    num: '01',
    title: 'Paste your text',
    desc: 'Drop in anything. An email draft, a tweet, your bio, a passive-aggressive Slack message. If it\'s words, it works.',
    icon: '⌨',
  },
  {
    num: '02',
    title: 'Pick a personality',
    desc: '27 tones and counting. Gen Z, CEO Speak, Villain Monologue, NPC Mode, Dark Academia, Uwu Soft — choose your chaos.',
    icon: '🎭',
  },
  {
    num: '03',
    title: 'Transform and share',
    desc: 'Your rewritten text arrives in under 2 seconds. Screenshot it. Post it. Watch the replies pile up.',
    icon: '⚡',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hiw-step', { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out',
        scrollTrigger: { trigger: '.hiw-step', start: 'top 80%', toggleActions: 'play none none none' },
      })
      // Draw connecting line
      if (lineRef.current) {
        gsap.fromTo(lineRef.current, { strokeDashoffset: 600 }, {
          strokeDashoffset: 0, duration: 1.4, ease: 'power2.out',
          scrollTrigger: { trigger: lineRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-28 px-6 md:px-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="font-mono text-xs text-purple-brand tracking-[0.25em] uppercase mb-3">How it works</p>
          <h2 className="font-sora font-bold text-ghost leading-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }} data-cursor="text">
            Three steps. No tutorial needed.
          </h2>
        </div>

        {/* Steps grid */}
        <div className="relative">
          {/* SVG connecting line — desktop only */}
          <div className="hidden md:block absolute top-14 left-0 right-0 px-24 pointer-events-none" style={{ zIndex: 0 }}>
            <svg width="100%" height="4" viewBox="0 0 700 4" preserveAspectRatio="none">
              <line x1="0" y1="2" x2="700" y2="2"
                ref={lineRef}
                stroke="url(#dash-grad)" strokeWidth="1.5"
                strokeDasharray="8 6" strokeDashoffset="600"
                style={{ strokeDasharray: '8 6' }}
              />
              <defs>
                <linearGradient id="dash-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#FF006E" stopOpacity="0.5" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative" style={{ zIndex: 1 }}>
            {STEPS.map((step, i) => (
              <div key={step.num} className="hiw-step opacity-0 flex flex-col items-start md:items-center md:text-center">
                {/* Step number circle */}
                <div className="relative flex items-center justify-center w-[4.5rem] h-[4.5rem] rounded-full mb-6"
                  style={{
                    background: 'rgba(0,212,255,0.06)',
                    border: '1px solid rgba(0,212,255,0.15)',
                    boxShadow: i === 1 ? '0 0 30px rgba(124,58,237,0.2)' : 'none',
                  }}>
                  <span className="font-mono font-bold text-lg"
                    style={{ color: i === 0 ? '#00D4FF' : i === 1 ? '#7C3AED' : '#FF006E' }}>
                    {step.num}
                  </span>
                </div>

                {/* Icon */}
                <div className="text-3xl mb-4">{step.icon}</div>

                <h3 className="font-sora font-bold text-ghost text-lg mb-3" data-cursor="text">
                  {step.title}
                </h3>
                <p className="font-sora text-ghost/50 text-sm leading-relaxed max-w-xs">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom stat strip */}
        <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { val: '<2s', label: 'per transform' },
            { val: '27', label: 'available tones' },
            { val: '100%', label: 'browser-based' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="font-sora font-extrabold text-cyan-brand" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>{s.val}</p>
              <p className="font-mono text-xs text-ghost/40 tracking-widest uppercase mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
