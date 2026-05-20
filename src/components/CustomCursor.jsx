import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const ringPos = useRef({ x: 0, y: 0 })
  const mouse = useRef({ x: 0, y: 0 })
  const rafId = useRef(null)
  const [hoverState, setHoverState] = useState('')

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      dot.style.left = e.clientX + 'px'
      dot.style.top = e.clientY + 'px'

      const target = e.target
      if (target.closest('[data-cursor="btn"]')) setHoverState('btn')
      else if (target.closest('[data-cursor="text"]')) setHoverState('text')
      else setHoverState('')
    }

    const onDown = () => {
      dot.style.transform = 'translate(-50%,-50%) scale(0.6)'
    }
    const onUp = () => {
      dot.style.transform = 'translate(-50%,-50%) scale(1)'
    }

    const lerp = (a, b, t) => a + (b - a) * t

    const loop = () => {
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.12)
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.12)
      ring.style.left = ringPos.current.x + 'px'
      ring.style.top = ringPos.current.y + 'px'
      rafId.current = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    rafId.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div
        ref={ringRef}
        className={`cursor-ring ${hoverState === 'btn' ? 'hovering-btn' : hoverState === 'text' ? 'hovering-text' : ''}`}
      />
    </>
  )
}
