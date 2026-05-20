import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const NAV_LINKS = [
  { label: 'Translator', href: '#translator' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Proof', href: '#stats' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const obs = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0.1 }
    )
    obs.observe(hero)
    return () => obs.disconnect()
  }, [])

  const useMagnetic = (ref) => {
    useEffect(() => {
      const el = ref.current
      if (!el) return
      const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' })
      }
      const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)
      return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
      }
    }, [ref])
  }

  const ctaRef = useRef(null)
  useMagnetic(ctaRef)

  return (
    <nav
      ref={navRef}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-[9990] transition-all duration-500"
    >
      <div
        className={`flex items-center gap-6 px-5 py-3 rounded-full border transition-all duration-500 ${
          scrolled
            ? 'backdrop-blur-xl bg-void/80 border-white/10 shadow-lg shadow-black/40'
            : 'bg-transparent border-white/5'
        }`}
      >
        {/* Brand */}
        <a href="#hero" className="font-sora font-bold text-sm tracking-wider text-cyan-brand text-glow">
          BRAINROTIFY
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-5">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-cursor="text"
              className="font-sora text-xs text-ghost/60 hover:text-ghost transition-colors duration-200 tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          ref={ctaRef}
          href="#translator"
          id="nav-cta"
          data-cursor="btn"
          className="mag-btn font-sora font-semibold text-xs px-4 py-2 rounded-full bg-cyan-brand text-void hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] transition-all duration-300"
        >
          Start Translating
        </a>
      </div>
    </nav>
  )
}
