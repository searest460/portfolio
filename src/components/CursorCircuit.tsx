import { useEffect, useMemo, useRef } from 'react'
import type { SiteMode } from './ModeSwitch'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  seed: number
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

export function CursorCircuit({ mode }: { mode: SiteMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const cursorRef = useRef({ x: 0, y: 0, has: false })

  const particleCount = mode === 'engineering' ? 120 : 96
  const particles = useMemo<Particle[]>(() => {
    const arr: Particle[] = []
    for (let i = 0; i < particleCount; i++) {
      arr.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.02,
        seed: Math.random() * 1000,
      })
    }
    return arr
  }, [particleCount])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let w = 0
    let h = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e: PointerEvent) => {
      cursorRef.current.x = e.clientX
      cursorRef.current.y = e.clientY
      cursorRef.current.has = true
    }

    const onLeave = () => {
      cursorRef.current.has = false
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)

    const accent = mode === 'engineering' ? 'hsl(184 100% 55% / ' : 'hsl(290 100% 62% / '
    const accent2 = mode === 'engineering' ? 'hsl(285 100% 60% / ' : 'hsl(46 100% 55% / '
    const maxLinkDist = mode === 'engineering' ? 118 : 132
    const attract = mode === 'engineering' ? 0.018 : 0.014
    const friction = mode === 'engineering' ? 0.93 : 0.92

    const tick = (t: number) => {
      const time = t * 0.001

      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      const cursor = cursorRef.current
      const cx = cursor.has ? cursor.x : w * 0.5
      const cy = cursor.has ? cursor.y : h * 0.34

      for (const p of particles) {
        const px = p.x * w
        const py = p.y * h
        const dx = cx - px
        const dy = cy - py
        const dist = Math.max(1, Math.hypot(dx, dy))
        const pull = attract * (1 - clamp(dist / (Math.min(w, h) * 0.9), 0, 1))

        p.vx += (dx / dist) * pull
        p.vy += (dy / dist) * pull
        p.vx += Math.sin(time * 0.8 + p.seed) * 0.0008
        p.vy += Math.cos(time * 0.7 + p.seed) * 0.0008
        p.vx *= friction
        p.vy *= friction

        p.x += p.vx / w
        p.y += p.vy / h

        if (p.x < -0.05) p.x = 1.05
        if (p.x > 1.05) p.x = -0.05
        if (p.y < -0.05) p.y = 1.05
        if (p.y > 1.05) p.y = -0.05
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        const ax = a.x * w
        const ay = a.y * h

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const bx = b.x * w
          const by = b.y * h
          const dist = Math.hypot(ax - bx, ay - by)
          if (dist > maxLinkDist) continue
          const alpha = (1 - dist / maxLinkDist) * (mode === 'engineering' ? 0.42 : 0.33)
          ctx.strokeStyle = `${accent}${alpha})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(ax, ay)
          ctx.lineTo(bx, by)
          ctx.stroke()
        }

        const cd = Math.hypot(ax - cx, ay - cy)
        if (cd < 180) {
          const alpha = (1 - cd / 180) * 0.7
          const bend = 16 + (a.seed % 1) * 28
          ctx.strokeStyle = `${accent2}${alpha})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(ax, ay)
          ctx.lineTo(ax + Math.sign(cx - ax) * bend, ay)
          ctx.lineTo(ax + Math.sign(cx - ax) * bend, ay + Math.sign(cy - ay) * bend)
          ctx.lineTo(cx, cy)
          ctx.stroke()
        }

        ctx.fillStyle = `${accent}${0.65})`
        ctx.beginPath()
        ctx.arc(ax, ay, mode === 'engineering' ? 1.2 : 1.4, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalCompositeOperation = 'source-over'
      raf = window.requestAnimationFrame(tick)
    }

    raf = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [mode, particles])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-60"
      aria-hidden="true"
    />
  )
}
