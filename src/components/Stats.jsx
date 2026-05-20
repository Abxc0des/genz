import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 2400000, display: '2.4M+', label: 'Texts Transformed', suffix: '', prefix: '' },
  { value: 27, display: '27', label: 'Distinct Personalities', suffix: '', prefix: '' },
  { value: 84, display: '84%', label: 'Avg. Share Rate', suffix: '%', prefix: '' },
  { value: 1.8, display: '1.8s', label: 'Avg. Transform Time', suffix: 's', prefix: '' },
]

function Counter({ stat, trigger }) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!trigger || started.current) return
    started.current = true
    const isFloat = stat.value % 1 !== 0
    const isLarge = stat.value > 1000
    const duration = 2000
    const start = performance.now()
    const raf = requestAnimationFrame(function tick(now) {
      const p = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      const current = isFloat
        ? Math.round(stat.value * ease * 10) / 10
        : Math.round(stat.value * ease)
      setCount(current)
      if (p < 1) requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [trigger])

  const formatCount = (n) => {
    if (stat.value >= 1000000) return (n / 1000000).toFixed(1) + 'M+'
    return n + stat.suffix
  }

  return <>{formatCount(count)}</>
}

export default function Stats() {
  const sectionRef = useRef(null)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.stat-item', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.stat-item',
          start: 'top 80%',
          onEnter: () => setTriggered(true),
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="stats" ref={sectionRef} className="relative py-24 px-6 md:px-16">
      {/* Panel background */}
      <div className="absolute inset-0" style={{ background: 'rgba(0,212,255,0.025)', borderTop: '1px solid rgba(0,212,255,0.08)', borderBottom: '1px solid rgba(0,212,255,0.08)' }} />

      <div className="relative max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs text-cyan-brand tracking-[0.25em] uppercase mb-3">The numbers</p>
          <h2 className="font-sora font-bold text-ghost" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }} data-cursor="text">
            Built on evidence, not promises.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="stat-item opacity-0 text-center p-6 rounded-2xl"
              style={{ background: 'rgba(13,13,26,0.8)', border: '1px solid rgba(0,212,255,0.08)' }}>
              {/* Decorative top line */}
              <div className="w-8 h-0.5 mx-auto mb-4 rounded-full"
                style={{ background: i % 2 === 0 ? '#00D4FF' : '#7C3AED', opacity: 0.6 }} />
              <p className="font-sora font-extrabold leading-none"
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                  color: i % 2 === 0 ? '#00D4FF' : '#7C3AED',
                  filter: `drop-shadow(0 0 12px ${i % 2 === 0 ? 'rgba(0,212,255,0.3)' : 'rgba(124,58,237,0.3)'})`,
                }}>
                <Counter stat={stat} trigger={triggered} />
              </p>
              <p className="font-mono text-xs text-ghost/40 tracking-widest uppercase mt-3 leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
