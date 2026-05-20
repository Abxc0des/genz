import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const MANIFESTO = [
  { text: 'Most writing tools make your words', muted: true },
  { text: 'sound more professional.', muted: true },
  { text: 'We make them sound', muted: false },
  { text: 'more alive.', muted: false, accent: true },
]

const CONTRAST_LINE = 'The internet has its own language. Your words should speak it.'

export default function Philosophy() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background
      gsap.to(bgRef.current, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Word-by-word reveal
      const allWords = sectionRef.current.querySelectorAll('.word-reveal')
      gsap.fromTo(allWords, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0,
        stagger: 0.04,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.manifesto-text',
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })

      // Contrast line reveal
      const contrastWords = sectionRef.current.querySelectorAll('.contrast-word')
      gsap.fromTo(contrastWords, { opacity: 0, y: 15 }, {
        opacity: 1, y: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.contrast-line',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-36 px-6 md:px-16 overflow-hidden"
      style={{ background: '#080812' }}
    >
      {/* Parallax texture */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.05,
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #080812 0%, transparent 30%, transparent 70%, #080812 100%)' }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 70%)' }} />

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Tag */}
        <p className="font-mono text-xs text-cyan-brand/60 tracking-[0.3em] uppercase mb-12">Our position</p>

        {/* Main manifesto */}
        <div className="manifesto-text mb-6">
          {MANIFESTO.map((line, li) => (
            <p
              key={li}
              className="leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
            >
              {line.text.split(' ').map((word, wi) => (
                <span
                  key={wi}
                  className="word-reveal inline-block mr-[0.3em] opacity-0"
                  style={{
                    fontFamily: line.accent ? '"Instrument Serif"' : 'Sora, sans-serif',
                    fontStyle: line.accent ? 'italic' : 'normal',
                    fontWeight: line.accent ? 400 : 700,
                    color: line.accent ? '#00D4FF' : line.muted ? 'rgba(240,238,248,0.35)' : 'rgba(240,238,248,0.95)',
                    filter: line.accent ? 'drop-shadow(0 0 20px rgba(0,212,255,0.4))' : 'none',
                  }}
                >
                  {word}
                </span>
              ))}
            </p>
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 my-12">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-cyan-brand/30" />
          <div className="w-2 h-2 rounded-full bg-cyan-brand/40" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-cyan-brand/30" />
        </div>

        {/* Contrast line */}
        <p className="contrast-line font-sora text-ghost/40 leading-relaxed"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', maxWidth: '560px', margin: '0 auto' }}>
          {CONTRAST_LINE.split(' ').map((word, i) => (
            <span key={i} className="contrast-word inline-block mr-2 opacity-0">{word}</span>
          ))}
        </p>

        {/* Bottom decoration */}
        <div className="mt-20 flex justify-center">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-cyan-brand/15 bg-cyan-brand/5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-brand pulse-dot" />
            <span className="font-mono text-xs text-ghost/50 tracking-widest">27 TONES ACTIVE AND EXPANDING</span>
          </div>
        </div>
      </div>
    </section>
  )
}
