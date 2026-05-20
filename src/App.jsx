import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Philosophy from './components/Philosophy'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import FinalCTA from './components/FinalCTA'
import Translator from './components/Translator'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const appRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    // ── Lenis smooth scroll ──
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) lenis.scrollTo(value)
        return lenis.scroll
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
      },
    })
    lenis.on('scroll', ScrollTrigger.update)

    // ── Page Load Sequence ──
    const letters = overlayRef.current?.querySelectorAll('.overlay-letter') || []
    const tl = gsap.timeline()

    // Letters stagger in
    tl.to(letters, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: 'power3.out',
    })
    // Brief hold
    .to({}, { duration: 0.35 })
    // Overlay wipes up
    .to(overlayRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete: () => {
        if (overlayRef.current) overlayRef.current.style.display = 'none'
      },
    })

    return () => {
      lenis.destroy()
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
    }
  }, [])

  return (
    <>
      {/* Page Load Overlay */}
      <div id="page-overlay" ref={overlayRef}>
        <div>
          {'BRAINROTIFY'.split('').map((l, i) => (
            <span key={i} className="overlay-letter">{l}</span>
          ))}
        </div>
        <p className="font-mono text-xs text-cyan-brand/40 tracking-widest mt-2">TEXT WITH PERSONALITY</p>
      </div>

      <CustomCursor />
      <Navbar />

      <main ref={appRef}>
        <Hero />
        <Translator />
        <Features />
        <HowItWorks />
        <Philosophy />
        <Stats />
        <Testimonials />
        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}
