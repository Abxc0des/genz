import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const TESTIMONIALS = [
  {
    quote: 'I pasted my resignation letter and ran it through Villain Mode. My boss laughed. I still quit. 10 out of 10, no notes.',
    name: 'Kira Mendez',
    role: 'Content Creator',
    handle: '@chaotic.kira',
    tone: 'Villain Mode',
  },
  {
    quote: 'My entire marketing team uses this to gut-check whether our copy sounds too corporate. If Brainrotify makes it hilarious, we scrap it and start over.',
    name: 'Jordan Vance',
    role: 'Brand Strategist',
    handle: 'Fable Studio',
    tone: 'Corporate Mode',
  },
  {
    quote: 'Gen Z filter hit different. My engagement went up 340% after I started writing captions this way. The algorithm noticed before my manager did.',
    name: 'Priya Mehta',
    role: 'Social Media Manager',
    handle: '@priyaposting',
    tone: 'Gen Z Mode',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const quoteRef = useRef(null)
  const sectionRef = useRef(null)

  const navigate = (dir) => {
    if (animating) return
    setAnimating(true)
    const next = (current + dir + TESTIMONIALS.length) % TESTIMONIALS.length
    gsap.to(quoteRef.current, {
      x: dir < 0 ? 60 : -60, opacity: 0, duration: 0.4, ease: 'power2.in',
      onComplete: () => {
        setCurrent(next)
        gsap.fromTo(quoteRef.current,
          { x: dir < 0 ? -60 : 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, ease: 'power2.out', onComplete: () => setAnimating(false) }
        )
      },
    })
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.testimonial-section', { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: '.testimonial-section', start: 'top 80%', toggleActions: 'play none none none' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const t = TESTIMONIALS[current]

  return (
    <section ref={sectionRef} className="relative py-28 px-6 md:px-16 overflow-hidden">
      {/* Glow bg */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(255,0,110,0.05) 0%, transparent 70%)' }} />

      <div className="relative max-w-4xl mx-auto testimonial-section opacity-0">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-magenta-brand tracking-[0.25em] uppercase mb-3">What people say</p>
          <h2 className="font-sora font-bold text-ghost" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)' }} data-cursor="text">
            Real outputs. Real reactions.
          </h2>
        </div>

        {/* Testimonial card */}
        <div className="relative">
          <div ref={quoteRef} className="text-center px-4 md:px-12">
            {/* Tone badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8"
              style={{ background: 'rgba(255,0,110,0.08)', border: '1px solid rgba(255,0,110,0.2)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-magenta-brand" />
              <span className="font-mono text-[10px] text-magenta-brand tracking-widest uppercase">{t.tone}</span>
            </div>

            {/* Quote mark */}
            <div className="font-serif italic leading-none mb-6 select-none text-cyan-brand/20"
              style={{ fontSize: '7rem', lineHeight: 0.7 }}>"</div>

            {/* Quote */}
            <blockquote className="font-sora text-ghost/90 leading-relaxed mb-8"
              style={{ fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', maxWidth: '680px', margin: '0 auto 2rem' }}
              data-cursor="text">
              {t.quote}
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center gap-1">
              <p className="font-sora font-semibold text-ghost text-base">{t.name}</p>
              <p className="font-mono text-xs text-ghost/40">{t.role} · {t.handle}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              id="testimonial-prev"
              onClick={() => navigate(-1)}
              data-cursor="btn"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ghost/40 hover:border-cyan-brand/40 hover:text-cyan-brand transition-all duration-200"
            >←</button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => { if (i !== current) navigate(i > current ? 1 : -1) }}
                  className="transition-all duration-300 rounded-full"
                  style={{ width: i === current ? 20 : 6, height: 6, background: i === current ? '#00D4FF' : 'rgba(255,255,255,0.15)' }} />
              ))}
            </div>

            <button
              id="testimonial-next"
              onClick={() => navigate(1)}
              data-cursor="btn"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ghost/40 hover:border-cyan-brand/40 hover:text-cyan-brand transition-all duration-200"
            >→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
