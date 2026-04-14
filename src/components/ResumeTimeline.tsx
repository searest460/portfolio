import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export type TimelineItem = {
  title: string
  organization: string
  period: string
  summary: string
  bullets: string[]
  tag: string
}

export type TimelineGroup = {
  label: string
  title: string
  intro: string
  items: TimelineItem[]
}

function TimelineBlock({ item, index }: { item: TimelineItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative pl-7 md:pl-0"
    >
      <div className="grid items-start gap-4 md:grid-cols-[auto_1fr] md:gap-6">
        <div className="absolute left-0 top-2 h-full w-px bg-line/60 md:hidden" />
        <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-panel/85 text-sm font-semibold text-accent shadow-[0_0_20px_hsl(var(--accent)/0.15)]">
          {String(index + 1).padStart(2, '0')}
        </div>

        <article className="glass-panel rounded-[28px] p-5 md:p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="section-label">{item.tag}</p>
              <h4 className="mt-4 font-display text-2xl uppercase leading-[0.98] text-text">
                {item.title}
              </h4>
              <p className="mt-2 text-sm font-medium text-text/85">{item.organization}</p>
            </div>
            <span className="micro-pill w-fit border-accent2/30 text-[hsl(var(--accent3))]">
              {item.period}
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-muted">{item.summary}</p>
          <ul className="mt-5 space-y-3">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-sm leading-7 text-muted">
                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-accent/70" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </motion.div>
  )
}

export function ResumeTimeline({ groups }: { groups: TimelineGroup[] }) {
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.title} className="glass-panel rounded-[32px] p-6 md:p-7">
          <div className="max-w-2xl">
            <p className="section-label">{group.label}</p>
            <h3 className="mt-5 font-display text-3xl uppercase leading-[0.96] text-text">
              {group.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted">{group.intro}</p>
          </div>

          <div className="mt-8 space-y-6">
            {group.items.map((item, index) => (
              <TimelineBlock key={`${group.title}-${item.title}`} item={item} index={index} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
