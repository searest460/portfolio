import { motion, useMotionTemplate, useMotionValue, useTransform } from 'framer-motion'
import { useRef } from 'react'

export type ProjectCard = {
  title: string
  subtitle: string
  wireSrc: string
  finalSrc: string
  tags: string[]
  span: string
}

function Card({ project }: { project: ProjectCard; key?: string }) {
  const ref: any = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rotateX = useTransform(my, [-0.5, 0.5], [10, -10])
  const rotateY = useTransform(mx, [-0.5, 0.5], [-12, 12])
  const tilt = useMotionTemplate`perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`

  const glareX = useTransform(mx, [-0.5, 0.5], [100, 0])
  const glareY = useTransform(my, [-0.5, 0.5], [100, 0])
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.15) 0%, transparent 50%)`

  return (
    <motion.div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl border border-line/60 bg-panel/40 backdrop-blur ${project.span}`}
      style={{ transformStyle: 'preserve-3d', transform: tilt }}
      onMouseMove={(e: any) => {
        const el = ref.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        mx.set(x)
        my.set(y)
      }}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 420, damping: 35 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-accent2/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <motion.div 
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 mix-blend-overlay"
        style={{ background: glareBackground }}
      />
      <div className="relative h-full">
        <div className="absolute inset-0">
          <img
            src={project.wireSrc}
            alt=""
            className="h-full w-full object-cover opacity-70 saturate-0 transition duration-300 group-hover:opacity-0"
            loading="lazy"
          />
          <motion.img
            src={project.finalSrc}
            alt=""
            className="h-full w-full object-cover opacity-0 transition duration-300 group-hover:opacity-100"
            initial={false}
            animate={{ filter: 'saturate(1.15) contrast(1.05)' }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/30 to-transparent" />
        </div>

        <div className="relative flex h-full flex-col justify-end p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-lg leading-tight">{project.title}</p>
              <p className="mt-1 text-xs text-muted">{project.subtitle}</p>
            </div>
            <div className="hidden items-center gap-2 md:flex">
              <span className="h-2 w-2 rounded-full bg-accent shadow-neon" />
              <span className="text-[11px] text-muted">hover: render</span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line/60 bg-bg/35 px-2 py-1 text-[10px] text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_hsl(var(--accent)/0.08)]" />
    </motion.div>
  )
}

export function ProjectBento({ projects }: { projects: ProjectCard[] }) {
  return (
    <div className="grid grid-cols-12 gap-4">
      {projects.map((p) => (
        <Card key={p.title} project={p} />
      ))}
    </div>
  )
}
