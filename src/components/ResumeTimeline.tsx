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
    title: 'ME Dissertation: PV Modules under Partial Shading',
    company: 'Maharaja Sayajirao University of Baroda',
    date: '2023 - 2024',
    description: [
      'Modeled a 3×3 Total-Cross-Tied (TCT) PV array in MATLAB R2024a, simulating extraction from I-V/P-V characteristics.',
      'Designed 5 MPPT algorithms from scratch including P&O and 4 meta-heuristic optimizers (PSO, GWO, FSSO, DSO).',
      'Applied TOPSIS multi-criteria decision analysis to benchmark algorithms on power vs convergence speed tradeoffs.',
    ],
    icon: Briefcase,
  },
  {
    title: 'AC Power-Control System Firmware & Hardware',
    company: 'Group Project',
    date: '2022 - 2023',
    description: [
      'Designed and assembled an AC power-control system integrating TRIAC circuitry with an AT89C52 (8051) microcontroller.',
      'Authored Embedded C firmware for zero-crossing detection and PWM triggering to control load brightness.',
      'Validated behavior via Proteus Design Suite before final hardware assembly and live testing.',
    ],
    icon: Layers,
  },
  {
    title: 'Engineering Intern',
    company: 'Transformers and Rectifiers (India) Ltd.',
    date: 'Jan 2022 - Apr 2022',
    description: [
      'Developed MATLAB simulation models to benchmark transformer performance across multiple voltage conditions.',
      'Identified and flagged reactor design optimization opportunities prior to physical production.',
      'Executed structured testing protocols on industrial reactors to verify compliance against grid specifications.',
    ],
    icon: Briefcase,
  },
]

const education: TimelineItem[] = [
  {
    title: 'Master of Engineering – Automatic Control & Robotics',
    company: 'Maharaja Sayajirao University of Baroda',
    date: '2022 - 2024',
    description: [
      'Specialized in robotics, automatic control systems, and electronics simulation.',
      'Supervised Machine Learning: Regression and Classification — DeepLearning.AI.',
    ],
    icon: GraduationCap,
  },
  {
    title: 'Bachelor of Engineering – Electrical Engineering',
    company: 'Government Engineering College, Palanpur',
    date: '2018 - 2022',
    description: [
      'CGPA: 8.29 / 10',
      'HPE Aruba Networking Basics and Intel OpenVINO Toolkit for Computer Vision Applications.',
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
