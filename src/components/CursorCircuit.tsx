import { useEffect, useMemo, useRef } from 'react'

type Particle = {
  hue: number
  seed: number
  vx: number
  vy: number
  x: number
  y: number
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

export function CursorCircuit() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const cursorRef = useRef({ has: false, x: 0, y: 0 })

  const particles = useMemo<Particle[]>(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = reducedMotion ? 48 : 96
    const next: Particle[] = []

    for (let index = 0; index < count; index += 1) {
      next.push({
        hue: Math.random(),
        seed: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.02,
        x: Math.random(),
        y: Math.random(),
      })
    }

    return next
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    let height = 0
    let raf = 0
    let width = 0

    const resize = () => {
      const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (event: PointerEvent) => {
      cursorRef.current = { has: true, x: event.clientX, y: event.clientY }
    }

    const onLeave = () => {
      cursorRef.current.has = false
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)

    const tick = (timeStamp: number) => {
      const time = timeStamp * 0.001
      const cursor = cursorRef.current
      const cx = cursor.has ? cursor.x : width * 0.55
      const cy = cursor.has ? cursor.y : height * 0.3

      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'

      for (const particle of particles) {
        const px = particle.x * width
        const py = particle.y * height
        const dx = cx - px
        const dy = cy - py
        const distance = Math.max(1, Math.hypot(dx, dy))
        const pull = 0.016 * (1 - clamp(distance / (Math.min(width, height) * 0.9), 0, 1))

        particle.vx += (dx / distance) * pull
        particle.vy += (dy / distance) * pull
        particle.vx += Math.sin(time * 0.7 + particle.seed) * 0.0008
        particle.vy += Math.cos(time * 0.9 + particle.seed) * 0.0008
        particle.vx *= 0.928
        particle.vy *= 0.928

        particle.x += particle.vx / width
        particle.y += particle.vy / height

        if (particle.x < -0.05) particle.x = 1.05
        if (particle.x > 1.05) particle.x = -0.05
        if (particle.y < -0.05) particle.y = 1.05
        if (particle.y > 1.05) particle.y = -0.05
      }

      for (let index = 0; index < particles.length; index += 1) {
        const a = particles[index]
        const ax = a.x * width
        const ay = a.y * height

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const b = particles[nextIndex]
          const bx = b.x * width
          const by = b.y * height
          const distance = Math.hypot(ax - bx, ay - by)

          if (distance > 132) continue

          const alpha = (1 - distance / 132) * 0.24
          context.strokeStyle =
            a.hue > 0.5 ? `rgba(87, 214, 255, ${alpha})` : `rgba(255, 161, 87, ${alpha})`
          context.lineWidth = 1
          context.beginPath()
          context.moveTo(ax, ay)
          context.lineTo(bx, by)
          context.stroke()
        }

        const cursorDistance = Math.hypot(ax - cx, ay - cy)
        if (cursorDistance < 180) {
          const alpha = (1 - cursorDistance / 180) * 0.45
          const bend = 16 + (a.seed % 1) * 28
          context.strokeStyle = `rgba(247, 215, 164, ${alpha})`
          context.lineWidth = 1
          context.beginPath()
          context.moveTo(ax, ay)
          context.lineTo(ax + Math.sign(cx - ax) * bend, ay)
          context.lineTo(ax + Math.sign(cx - ax) * bend, ay + Math.sign(cy - ay) * bend)
          context.lineTo(cx, cy)
          context.stroke()
        }

        context.fillStyle = a.hue > 0.5 ? 'rgba(87, 214, 255, 0.68)' : 'rgba(255, 161, 87, 0.52)'
        context.beginPath()
        context.arc(ax, ay, 1.3, 0, Math.PI * 2)
        context.fill()
      }

      context.globalCompositeOperation = 'source-over'
      raf = window.requestAnimationFrame(tick)
    }

    raf = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [particles])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-55" aria-hidden="true" />
}
