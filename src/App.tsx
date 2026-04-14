import { animate, motion } from 'framer-motion'
import {
  ArrowUpRight,
  BadgeCheck,
  FileText,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Microscope,
  Phone,
  Radar,
  Sparkles,
} from 'lucide-react'
import { type MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from 'react'
import { assets } from './assets'
import {
  CERTIFICATIONS,
  CONTACT_EMAIL,
  CORE_STACK,
  HERO_METRICS,
  IMPACT_PILLARS,
  LAB_GALLERY,
  LINKEDIN_URL,
  NAV_ITEMS,
  PHONE_NUMBER,
  TIMELINE_GROUPS,
  VISUAL_PROJECTS,
} from './content'
import { CursorCircuit } from './components/CursorCircuit'
import { HeroGallery3D } from './components/HeroGallery3D'
import { ProjectBento } from './components/ProjectBento'
import { ResumeTimeline } from './components/ResumeTimeline'
import { RoboticNav } from './components/RoboticNav'
import { TerminalContact } from './components/TerminalContact'

function springScrollTo(element: HTMLElement) {
  const top = element.getBoundingClientRect().top + window.scrollY
  const from = window.scrollY
  return animate(from, top, {
    type: 'spring',
    stiffness: 180,
    damping: 28,
    mass: 0.85,
    onUpdate: (value: number) => window.scrollTo({ top: value }),
  })
}

function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]

        if (visibleEntry?.target?.id) setActiveId(visibleEntry.target.id)
      },
      { threshold: [0.2, 0.35, 0.5, 0.7], rootMargin: '-10% 0px -30% 0px' },
    )

    for (const element of elements) observer.observe(element)
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string
  title: string
  subtitle: string
}) {
  return (
    <div className="max-w-3xl">
      <p className="section-label">{kicker}</p>
      <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] text-text sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      <p className="mt-5 text-sm leading-7 text-muted sm:text-base">{subtitle}</p>
    </div>
  )
}

export default function App() {
  const navItems = [...NAV_ITEMS]
  const activeId = useActiveSection(navItems.map((item) => item.id))
  const runningScroll = useRef<ReturnType<typeof animate> | null>(null)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (!element) return
    runningScroll.current?.stop()
    runningScroll.current = springScrollTo(element)
  }

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CursorCircuit />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(87,214,255,0.12),transparent_30%),radial-gradient(circle_at_top_right,rgba(255,161,87,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_18%)]" />

      <header className="fixed inset-x-0 top-0 z-30">
        <div className="section-shell py-5">
          <div className="glass-panel flex items-center justify-between gap-4 rounded-full px-4 py-3 sm:px-5">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="flex min-w-0 items-center gap-3 text-left"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line/70 bg-[rgba(255,255,255,0.04)]">
                <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-neon" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-lg uppercase tracking-[0.08em]">
                  Rahuldev Nair
                </span>
                <span className="block truncate text-[11px] uppercase tracking-[0.22em] text-muted">
                  Creative executive portfolio
                </span>
              </span>
            </button>

            <div className="hidden lg:block">
              <RoboticNav items={navItems} activeId={activeId} onSelect={scrollToSection} />
            </div>

            <div className="flex items-center gap-2">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-full border border-line/70 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-muted transition hover:border-accent/60 hover:text-text sm:inline-flex"
              >
                LinkedIn
              </a>
              <a
                href={assets.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-text transition hover:bg-accent/15"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section id="hero" className="relative pt-28">
          <div className="section-shell pb-20 pt-10 lg:pb-24">
            <div className="grid items-center gap-10 xl:grid-cols-[1.05fr_0.95fr]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <p className="section-label">Systems-led creative direction</p>
                <h1 className="mt-6 max-w-4xl font-display text-[3.6rem] uppercase leading-[0.9] text-text sm:text-[4.8rem] lg:text-[6.5rem]">
                  I translate complex systems into cinematic, executive-ready stories.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
                  Built from a real resume in automatic control, robotics, and electrical
                  engineering, this portfolio reframes the work for a creative-executive path:
                  rigorous thinking, polished communication, immersive presentation, and strong
                  visual instinct.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('work')}
                    className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-5 py-3 text-sm uppercase tracking-[0.16em] text-text transition hover:bg-accent/15"
                  >
                    Enter visual lab
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#resume"
                    onClick={(event: ReactMouseEvent<HTMLAnchorElement>) => {
                      event.preventDefault()
                      scrollToSection('resume')
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-line/70 px-5 py-3 text-sm uppercase tracking-[0.16em] text-muted transition hover:border-accent/40 hover:text-text"
                  >
                    Resume proof
                    <FileText className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  {[
                    'ME in Automatic Control and Robotics',
                    'Engineering intern with plant-level exposure',
                    '3D hard-surface, character, and prop studies',
                    'Comfortable with reports, proposals, and technical decks',
                  ].map((item) => (
                    <div key={item} className="micro-pill justify-start">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.1, ease: 'easeOut' }}
              >
                <HeroGallery3D />

                <motion.div
                  className="glass-panel absolute -left-2 top-6 hidden max-w-[220px] rounded-[24px] px-4 py-4 xl:block"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Positioning note
                  </p>
                  <p className="mt-3 text-sm leading-6 text-text">
                    Engineering credibility up front, creative ambition all around it.
                  </p>
                </motion.div>

                <motion.div
                  className="glass-panel absolute -bottom-4 right-0 hidden max-w-[250px] rounded-[24px] px-4 py-4 lg:block"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Executive signal
                  </p>
                  <p className="mt-3 text-sm leading-6 text-text">
                    Technical fluency, visual presentation, and a calm report-writing voice.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-4">
              {HERO_METRICS.map((item, index) => (
                <motion.article
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="glass-panel rounded-[28px] p-5"
                >
                  <p className="font-display text-3xl uppercase leading-none text-text">
                    {item.value}
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-[hsl(var(--accent3))]">
                    {item.label}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-muted">{item.note}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="proof" className="border-t border-line/50 py-20 lg:py-24">
          <div className="section-shell">
            <SectionHeading
              kicker="Creative-executive framing"
              title="The portfolio tells a stronger story when the resume and visuals work together."
              subtitle="Instead of pretending there is years of agency leadership on the CV, the site positions the real strengths honestly: strong systems thinking, premium presentation instincts, technical credibility, and visual ambition."
            />

            <div className="mt-12 grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
              <motion.article
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className="glass-panel overflow-hidden rounded-[32px]"
              >
                <div className="relative">
                  <img
                    src={assets.portrait}
                    alt="Rahuldev Nair portrait"
                    className="h-[360px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="section-label">Executive profile</p>
                  <h3 className="mt-5 font-display text-3xl uppercase leading-none">
                    Calm under complexity.
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Electrical engineer, simulation specialist, and self-driven visual builder with
                    a profile that already leans toward creative technology, design communication,
                    and technical storytelling.
                  </p>
                  <div className="mt-6 grid gap-3 text-sm text-muted">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-3 transition hover:text-text">
                      <Mail className="h-4 w-4 text-accent" />
                      {CONTACT_EMAIL}
                    </a>
                    <a href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`} className="inline-flex items-center gap-3 transition hover:text-text">
                      <Phone className="h-4 w-4 text-accent" />
                      {PHONE_NUMBER}
                    </a>
                    <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 transition hover:text-text">
                      <Linkedin className="h-4 w-4 text-accent" />
                      linkedin.com/in/rahuldevnair
                    </a>
                  </div>
                </div>
              </motion.article>

              <div className="grid gap-4 md:grid-cols-2">
                {[Sparkles, Layers3, Microscope, Radar].map((Icon, index) => (
                  <motion.article
                    key={IMPACT_PILLARS[index].title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="glass-panel rounded-[30px] p-6"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="section-label">{IMPACT_PILLARS[index].title}</p>
                      <Icon className="h-5 w-5 text-accent2" />
                    </div>
                    <p className="mt-5 text-sm leading-7 text-muted">{IMPACT_PILLARS[index].body}</p>
                  </motion.article>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: 'What makes the portfolio credible',
                  body:
                    'Every headline is anchored to the actual resume, then elevated with clearer hierarchy and a more premium visual language.',
                },
                {
                  title: 'What makes it attractive',
                  body:
                    'The 3D work adds personality, range, and cinematic tone so the site feels creative rather than academic.',
                },
                {
                  title: 'What makes it useful',
                  body:
                    'Recruiters and collaborators can quickly read skills, see taste, review proof, and contact you without digging.',
                },
              ].map((card) => (
                <div key={card.title} className="glass-panel rounded-[26px] p-5">
                  <p className="text-sm uppercase tracking-[0.2em] text-[hsl(var(--accent3))]">
                    {card.title}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="border-t border-line/50 py-20 lg:py-24">
          <div className="section-shell">
            <SectionHeading
              kicker="Visual lab"
              title="3D studies that sharpen the creative-executive signal."
              subtitle="These are not resume bullets, but they matter. They show visual taste, surface sensitivity, framing discipline, and the ability to build a memorable presence around technical subject matter."
            />

            <div className="mt-12">
              <ProjectBento projects={VISUAL_PROJECTS} />
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-12">
              {LAB_GALLERY.map((item, index) => (
                <motion.article
                  key={item.src}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`glass-panel group relative overflow-hidden rounded-[28px] ${item.span}`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="micro-pill w-fit">{item.title}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="border-t border-line/50 py-20 lg:py-24">
          <div className="section-shell">
            <SectionHeading
              kicker="Resume engine"
              title="A sharper portfolio still needs hard proof underneath it."
              subtitle="Everything in this section comes directly from your resume and is organized for easy scanning: experience, major projects, education, certifications, and the stack that supports your positioning."
            />

            <div className="mt-12 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <ResumeTimeline groups={TIMELINE_GROUPS} />

              <div className="space-y-6">
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5 }}
                  className="glass-panel rounded-[30px] p-6"
                >
                  <div className="flex items-center gap-3">
                    <BadgeCheck className="h-5 w-5 text-accent2" />
                    <p className="section-label">Core stack</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {CORE_STACK.map((item) => (
                      <span key={item} className="micro-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="glass-panel rounded-[30px] p-6"
                >
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-5 w-5 text-accent2" />
                    <p className="section-label">Certifications and development</p>
                  </div>
                  <div className="mt-5 space-y-4">
                    {CERTIFICATIONS.map((item) => (
                      <div key={item.title} className="rounded-[22px] border border-line/60 p-4">
                        <p className="text-sm leading-6 text-text">{item.title}</p>
                        <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted">
                          {item.meta}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                  className="glass-panel rounded-[30px] p-6"
                >
                  <p className="section-label">Positioning takeaway</p>
                  <p className="mt-5 text-base leading-8 text-muted">
                    The strongest version of your portfolio is not "pure creative" or "pure engineer." It is the bridge: a person who can understand technical systems, present them beautifully, and communicate with enough confidence to grow into a creative-executive role.
                  </p>
                </motion.article>
              </div>
            </div>
          </div>
        </section>

        <section id="reach" className="border-t border-line/50 py-20 lg:py-24">
          <div className="section-shell">
            <SectionHeading
              kicker="Reach out"
              title="Ready for roles, collaborations, and more ambitious visual storytelling."
              subtitle="The form below opens a prepared email, while the side rail keeps your direct contact details and resume accessible for recruiters, studios, and technical teams."
            />

            <div className="mt-12 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
              <TerminalContact
                email={CONTACT_EMAIL}
                phone={PHONE_NUMBER}
                linkedinUrl={LINKEDIN_URL}
                resumeHref={assets.resumePdf}
              />

              <div className="space-y-4">
                <div className="glass-panel rounded-[30px] p-6">
                  <p className="section-label">Best fit</p>
                  <p className="mt-5 text-sm leading-7 text-muted">
                    Creative technology teams, motion-heavy portfolios, technical storytelling roles, visualization projects, and early-career creative-executive tracks in engineering-led industries.
                  </p>
                </div>

                <div className="glass-panel rounded-[30px] p-6">
                  <p className="section-label">Direct links</p>
                  <div className="mt-5 grid gap-3 text-sm">
                    <a
                      href={assets.resumePdf}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between rounded-[20px] border border-line/60 px-4 py-4 text-muted transition hover:border-accent/50 hover:text-text"
                    >
                      <span>Open PDF resume</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between rounded-[20px] border border-line/60 px-4 py-4 text-muted transition hover:border-accent/50 hover:text-text"
                    >
                      <span>Visit LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex items-center justify-between rounded-[20px] border border-line/60 px-4 py-4 text-muted transition hover:border-accent/50 hover:text-text"
                    >
                      <span>Email directly</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line/50">
        <div className="section-shell flex flex-col gap-3 py-8 text-xs uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Rahuldev Nair portfolio system</span>
          <span>React, Three.js, Framer Motion, Tailwind</span>
        </div>
      </footer>
    </div>
  )
}
