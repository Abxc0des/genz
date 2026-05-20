import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import * as THREE from 'three'

export default function Hero() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(70, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000)
    camera.position.z = 38
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1 : 1.5))
    const COUNT = window.innerWidth < 768 ? 90 : 180
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)
    const velocities = []
    const palette = [new THREE.Color('#00D4FF'), new THREE.Color('#00D4FF'), new THREE.Color('#00D4FF'), new THREE.Color('#FF006E'), new THREE.Color('#7C3AED')]
    for (let i = 0; i < COUNT; i++) {
      positions[i*3] = (Math.random()-.5)*70; positions[i*3+1] = (Math.random()-.5)*45; positions[i*3+2] = (Math.random()-.5)*25
      velocities.push({ x: (Math.random()-.5)*.018, y: (Math.random()-.5)*.012 })
      const c = palette[Math.floor(Math.random()*palette.length)]
      colors[i*3]=c.r; colors[i*3+1]=c.g; colors[i*3+2]=c.b
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions,3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors,3))
    const mat = new THREE.PointsMaterial({ size:.22, vertexColors:true, transparent:true, opacity:.85 })
    scene.add(new THREE.Points(geo, mat))
    const MAX_CONN = COUNT*3
    const linePos = new Float32Array(MAX_CONN*6)
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos,3))
    const lineMat = new THREE.LineBasicMaterial({ color:0x00D4FF, transparent:true, opacity:.08 })
    const lineSegs = new THREE.LineSegments(lineGeo, lineMat)
    scene.add(lineSegs)
    let mx=0, my=0
    const onMouse = (e) => { mx=(e.clientX/window.innerWidth-.5)*2; my=-(e.clientY/window.innerHeight-.5)*2 }
    window.addEventListener('mousemove', onMouse)
    const onResize = () => { camera.aspect=canvas.offsetWidth/canvas.offsetHeight; camera.updateProjectionMatrix(); renderer.setSize(canvas.offsetWidth,canvas.offsetHeight) }
    window.addEventListener('resize', onResize)
    const clock = new THREE.Clock(); let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime(); const pos = geo.attributes.position.array
      for (let i=0; i<COUNT; i++) {
        pos[i*3]   += velocities[i].x + Math.sin(t*.3+i*.7)*.004
        pos[i*3+1] += velocities[i].y + Math.cos(t*.25+i*.5)*.003
        if (pos[i*3]>35) pos[i*3]=-35; if (pos[i*3]<-35) pos[i*3]=35
        if (pos[i*3+1]>23) pos[i*3+1]=-23; if (pos[i*3+1]<-23) pos[i*3+1]=23
      }
      geo.attributes.position.needsUpdate = true
      let li=0
      for (let i=0; i<COUNT && li<MAX_CONN; i++) for (let j=i+1; j<COUNT && li<MAX_CONN; j++) {
        const dx=pos[i*3]-pos[j*3], dy=pos[i*3+1]-pos[j*3+1], dz=pos[i*3+2]-pos[j*3+2]
        if (Math.sqrt(dx*dx+dy*dy+dz*dz)<12) {
          linePos[li*6]=pos[i*3]; linePos[li*6+1]=pos[i*3+1]; linePos[li*6+2]=pos[i*3+2]
          linePos[li*6+3]=pos[j*3]; linePos[li*6+4]=pos[j*3+1]; linePos[li*6+5]=pos[j*3+2]
          li++
        }
      }
      lineGeo.attributes.position.needsUpdate=true; lineGeo.setDrawRange(0,li*2)
      camera.position.x+=(mx*4-camera.position.x)*.025; camera.position.y+=(my*3-camera.position.y)*.025; camera.lookAt(scene.position)
      renderer.render(scene, camera)
    }
    animate()
    gsap.fromTo(canvas, { opacity:0 }, { opacity:1, duration:1.5, delay:0.3 })
    return () => { cancelAnimationFrame(animId); window.removeEventListener('mousemove',onMouse); window.removeEventListener('resize',onResize); renderer.dispose() }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-el', { opacity:0, y:50 }, { opacity:1, y:0, duration:1, stagger:.12, ease:'power3.out', delay:1.8 })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const el = ctaRef.current; if (!el) return
    const onMove = (e) => { const r=el.getBoundingClientRect(); gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.25,duration:.4,ease:'power2.out'}) }
    const onLeave = () => gsap.to(el,{x:0,y:0,duration:.6,ease:'elastic.out(1,0.4)'})
    el.addEventListener('mousemove',onMove); el.addEventListener('mouseleave',onLeave)
    return () => { el.removeEventListener('mousemove',onMove); el.removeEventListener('mouseleave',onLeave) }
  }, [])

  return (
    <section id="hero" ref={containerRef} className="relative w-full h-[100dvh] overflow-hidden flex items-end">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-0" style={{zIndex:0}} />
      <div className="absolute inset-0" style={{zIndex:1,background:'linear-gradient(to top, #05050F 0%, #05050F 20%, rgba(5,5,15,0.7) 60%, transparent 100%)'}} />
      <div className="absolute inset-0" style={{zIndex:1,background:'linear-gradient(to right, rgba(0,212,255,0.03) 0%, transparent 60%)'}} />
      <div className="relative w-full pb-20 pl-8 md:pl-16 pr-8 max-w-5xl" style={{zIndex:2}}>
        <div className="hero-el flex items-center gap-2 mb-5 opacity-0">
          <span className="font-mono text-xs text-cyan-brand tracking-[0.25em] uppercase">27 Personalities. Zero boring text.</span>
          <span className="w-8 h-px bg-cyan-brand/50" />
        </div>
        <h1 className="hero-el font-sora font-extrabold leading-none tracking-tight opacity-0" style={{fontSize:'clamp(2.8rem, 7vw, 5.5rem)'}} data-cursor="text">
          BRAINROTIFY
        </h1>
        <p className="hero-el font-serif italic leading-none opacity-0" style={{fontSize:'clamp(3.5rem, 10vw, 8rem)',lineHeight:1.0}} data-cursor="text">
          Your text, <span className="text-cyan-brand text-glow">unhinged.</span>
        </p>
        <p className="hero-el font-sora text-ghost/60 mt-5 leading-relaxed opacity-0" style={{fontSize:'clamp(0.95rem, 2vw, 1.1rem)',maxWidth:'480px'}} data-cursor="text">
          Paste any text. Pick a tone. Watch it transform into Gen Z slang, villain monologue, corporate speak — or 24 other internet personalities.
        </p>
        <div className="hero-el mt-8 opacity-0 flex items-center gap-5 flex-wrap">
          <a ref={ctaRef} href="#translator" id="hero-cta" data-cursor="btn"
            className="mag-btn inline-flex items-center gap-3 font-sora font-semibold text-sm px-8 py-4 rounded-full bg-cyan-brand text-void hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300">
            Start Translating <span className="text-lg">→</span>
          </a>
          <span className="font-mono text-xs text-ghost/30">Free. No signup required.</span>
        </div>
      </div>
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 z-10">
        <span className="font-mono text-[10px] text-ghost/30 tracking-widest" style={{writingMode:'vertical-lr'}}>SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-cyan-brand/40 to-transparent" />
      </div>
    </section>
  )
}
