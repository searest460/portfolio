import * as React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, ChevronRight, PenTool, Layers } from 'lucide-react'

type TimelineItem = {
  title: string
  company: string
  date: string
  description: string[]
  icon: any
}

const experience: TimelineItem[] = [
  {
    title: 'Creative Executive / Art Director',
    company: '[Insert Company / Studio]',
    date: '2021 - Present',
    description: [
      'Led cross-functional teams bridging 3D art pipelines and engineering logic.',
      'Directed high-fidelity visual campaigns, establishing core design language and aesthetic.',
      'Reduced production friction by implementing structured rendering and modeling workflows.',
    ],
    icon: Briefcase,
  },
  {
    title: 'Lead 3D Generalist',
    company: '[Insert Company / Studio]',
    date: '2018 - 2021',
    description: [
      'Spearheaded modeling, texturing, and rigging for high-profile client projects.',
      'Managed complex hard-surface topologies (gears, robotics) and character rigs (penguins).',
      'Acted as a liaison between the technical and creative teams to deliver optimized assets.',
    ],
    icon: Layers,
  },
]

const education: TimelineItem[] = [
  {
    title: 'M.S. in Robotics / Technical Arts',
    company: '[Insert University]',
    date: 'Graduated: 2018',
    description: [
      'Specialized in complex systems simulation, kinematics, and control theory.',
      'Applied engineering rigor to creative modeling processes.',
    ],
    icon: GraduationCap,
  },
]

function TimelineBlock({ item, index }: { item: TimelineItem; index: number; key?: string | number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 md:pl-0"
    >
      <div className="md:grid md:grid-cols-12 md:gap-8 items-start">
        {/* Timeline Line & Dot (Desktop) */}
        <div className="hidden md:flex flex-col items-center col-span-2 relative h-full">
          <div className="h-full w-px bg-line/60 absolute top-8 bottom-0" />
          <div className="relative z-10 w-10 h-10 rounded-full bg-panel/80 border border-accent/40 flex items-center justify-center shadow-[0_0_15px_hsl(var(--accent)/0.2)] backdrop-blur">
            <item.icon className="w-4 h-4 text-accent" />
          </div>
        </div>

        {/* Timeline Dot (Mobile) */}
        <div className="md:hidden absolute left-0 top-1 w-6 h-6 rounded-full bg-panel/80 border border-accent/40 flex items-center justify-center shadow-[0_0_10px_hsl(var(--accent)/0.2)] backdrop-blur">
          <item.icon className="w-3 h-3 text-accent" />
        </div>

        {/* Content */}
        <div className="md:col-span-10 pb-12">
          <div className="group relative overflow-hidden rounded-2xl border border-line/60 bg-panel/30 p-6 backdrop-blur transition-colors hover:bg-panel/50 hover:border-accent/40">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-display text-xl text-text group-hover:text-accent transition-colors">{item.title}</h3>
                <p className="text-sm font-semibold text-text/80">{item.company}</p>
              </div>
              <span className="inline-flex items-center rounded-full border border-accent2/30 bg-accent2/10 px-3 py-1 text-xs text-accent2">
                {item.date}
              </span>
            </div>
            <ul className="space-y-2">
              {item.description.map((desc, i) => (
                <li key={i} className="flex gap-2 text-sm text-muted">
                  <ChevronRight className="w-4 h-4 shrink-0 text-accent/60 mt-0.5" />
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_hsl(var(--accent)/0.05)] transition-opacity opacity-0 group-hover:opacity-100 rounded-2xl" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ResumeTimeline() {
  return (
    <div className="max-w-4xl mx-auto w-full">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="w-6 h-6 text-accent" />
          <h2 className="font-display text-3xl">Professional Experience</h2>
        </div>
        <div className="relative border-l border-line/60 md:border-transparent md:pl-0 pl-3 ml-3 md:ml-0">
          {experience.map((item, i) => (
            <TimelineBlock key={item.title + i} item={item} index={i} />
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="w-6 h-6 text-accent2" />
          <h2 className="font-display text-3xl">Education & Training</h2>
        </div>
        <div className="relative border-l border-line/60 md:border-transparent md:pl-0 pl-3 ml-3 md:ml-0">
          {education.map((item, i) => (
            <TimelineBlock key={item.title + i} item={item} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
