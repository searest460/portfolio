import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'

export type ProjectCard = {
  category: string
  metric: string
  title: string
  summary: string
  wireSrc: string
  finalSrc: string
  tags: string[]
  span: string
}

const SPRING = { damping: 24, stiffness: 240, mass: 0.4 }

function Card({ project, index }: { project: ProjectCard; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), SPRING)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), SPRING)
  const imageX = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), SPRING)
  const imageY = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), SPRING)
  const thumbX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), SPRING)
  const thumbY = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), SPRING)
  const glareX = useTransform(mx, [-0.5, 0.5], [16, 84])
  const glareY = useTransform(my, [-0.5, 0.5], [10, 88])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 14%, transparent 44%)`

  return (
    <motion.div
      ref={ref}
      className={`glass-panel group relative overflow-hidden rounded-[30px] ${project.span}`}
      style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onMouseMove={(event) => {
        const element = ref.current
        if (!element) return
        const rect = element.getBoundingClientRect()
        mx.set((event.clientX - rect.left) / rect.width - 0.5)
        my.set((event.clientY - rect.top) / rect.height - 0.5)
      }}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      whileHover={{ scale: 1.01, y: -8 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(89,199,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,159,87,0.18),transparent_28%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-screen transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: glare }}
      />

      <div className="relative flex h-full flex-col justify-between overflow-hidden p-5 md:p-6">
        <div className="absolute inset-0">
          <motion.img
            src={project.finalSrc}
            alt={project.title}
            className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-[1.03]"
            style={{ x: imageX, y: imageY }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/10" />
        </div>

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="space-y-3">
            <p className="section-label">{project.category}</p>
            <p className="micro-pill w-fit border-accent/30 text-[hsl(var(--accent3))]">
              {project.metric}
            </p>
          </div>

          <motion.div
            className="hidden w-[112px] shrink-0 overflow-hidden rounded-[18px] border border-line/60 bg-bg/50 shadow-[0_18px_45px_rgba(0,0,0,0.28)] md:block"
            style={{ x: thumbX, y: thumbY, rotate: rotateY }}
          >
            <img
              src={project.wireSrc}
              alt={`${project.title} alternate view`}
              className="h-[132px] w-full object-cover saturate-0 transition duration-500 group-hover:saturate-100"
              loading="lazy"
            />
          </motion.div>
        </div>

        <div className="relative z-10 mt-auto">
          <div className="max-w-[26rem]">
            <p className="font-display text-3xl uppercase leading-[0.96] text-text sm:text-[2.3rem]">
              {project.title}
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">{project.summary}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="micro-pill bg-[rgba(8,10,14,0.62)]">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-5 bottom-5 z-0 h-24 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-80 md:inset-x-12 md:bottom-8" />
      </div>
    </motion.div>
  )
}

export function ProjectBento({ projects }: { projects: ProjectCard[] }) {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-5">
      {projects.map((project, index) => (
        <Card key={project.title} project={project} index={index} />
      ))}
    </div>
  )
}
