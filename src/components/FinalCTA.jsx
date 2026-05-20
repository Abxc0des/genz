import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function FinalCTA() {
  const sectionRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-content', { opacity: 0, scale: 0.95 }, {
        opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: '.cta-content', start: 'top 80%', toggleActions: 'play none none none' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const el = ctaRef.current; if (!el) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      gsap.to(el, { x: (e.clientX-r.left-r.width/2)*.25, y: (e.clientY-r.top-r.height/2)*.25, duration:.4, ease:'power2.out' })
    }
    const onLeave = () => gsap.to(el, { x:0, y:0, duration:.6, ease:'elastic.out(1,0.4)' })
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      className="relative py-32 px-6 md:px-16 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #00D4FF10 0%, #05050F 40%, #05050F 60%, #7C3AED10 100%)' }}
    >
      {/* Grid bg */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)' }} />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)' }} />

      <div className="relative max-w-4xl mx-auto text-center cta-content opacity-0">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-10"
          style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-brand pulse-dot" />
          <span className="font-mono text-[10px] text-cyan-brand tracking-widest uppercase">Free to start. No card required.</span>
        </div>

        {/* Headline */}
        <h2 className="font-sora font-extrabold text-ghost leading-tight mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }} data-cursor="text">
          Your words deserve
        </h2>
        <p className="font-serif italic text-cyan-brand text-glow leading-tight mb-6"
          style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)', lineHeight: 1 }}>
          a personality.
        </p>

        {/* Subline */}
        <p className="font-sora text-ghost/50 mb-12 max-w-md mx-auto" style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)' }}>
          27 tones. Zero boring. One click. Join 2.4 million people who stopped writing like robots.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            ref={ctaRef}
            href="#"
            id="final-cta-btn"
            data-cursor="btn"
            className="mag-btn inline-flex items-center gap-3 font-sora font-bold px-10 py-5 rounded-full text-void hover:shadow-[0_0_60px_rgba(0,212,255,0.4)] transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #7C3AED 100%)', fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)' }}
          >
            Start Translating — It's Free
            <span className="text-xl">→</span>
          </a>
          <p className="font-mono text-xs text-ghost/25">No signup. No credit card. No nonsense.</p>
        </div>

        {/* Tone ticker */}
        <div className="mt-16 overflow-hidden ticker-fade">
          <div className="ticker-track flex gap-6 whitespace-nowrap" style={{ width: 'max-content' }}>
            {['Gen Z', 'Villain', 'Corporate', 'NPC Mode', 'Dark Academia', 'Uwu Soft', 'Poet', 'Therapist', 'Sports Commentator', 'Pirate', 'Shakespearean', 'Conspiracy Theorist',
              'Gen Z', 'Villain', 'Corporate', 'NPC Mode', 'Dark Academia', 'Uwu Soft', 'Poet', 'Therapist', 'Sports Commentator', 'Pirate', 'Shakespearean', 'Conspiracy Theorist'
            ].map((tone, i) => (
              <span key={i} className="font-mono text-xs text-ghost/20 tracking-widest uppercase">
                {tone} <span className="text-cyan-brand/20 mx-2">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
