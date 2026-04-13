import { animate, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { assets } from './assets'
import { CursorCircuit } from './components/CursorCircuit'
import { ModeSwitch, type SiteMode } from './components/ModeSwitch'
import { HeroGallery3D } from './components/HeroGallery3D'
import { ProjectBento, type ProjectCard } from './components/ProjectBento'
import { RoboticNav, type NavItem } from './components/RoboticNav'
import { ResumeTimeline } from './components/ResumeTimeline'
import { TerminalContact } from './components/TerminalContact'

const CONTACT_EMAIL = 'hello@example.com'

function useMode() {
  const [mode, setMode] = useState<SiteMode>(() => {
    const stored = localStorage.getItem('site-mode')
    return stored === 'creative' ? 'creative' : 'engineering'
  })

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    localStorage.setItem('site-mode', mode)
  }, [mode])

  return { mode, setMode }
}

function springScrollTo(element: HTMLElement) {
  const top = element.getBoundingClientRect().top + window.scrollY
  const from = window.scrollY
  return animate(from, top, {
    type: 'spring',
    stiffness: 160,
    damping: 26,
    mass: 0.9,
    onUpdate: (v: number) => window.scrollTo({ top: v }),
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
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
        if (visible?.target?.id) setActiveId(visible.target.id)
      },
      { root: null, threshold: [0.15, 0.3, 0.5, 0.65] },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

function SectionTitle({
  kicker,
  title,
  subtitle,
}: {
  kicker: string
  title: string
  subtitle?: string
}) {
  return (
    <div>
      <p className="text-xs text-muted">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 max-w-2xl text-sm text-muted">{subtitle}</p> : null}
    </div>
  )
}

function NeonHeadline() {
  return (
    <h1 className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
      <span className="block">
        <span className="text-text">Technical</span>{' '}
        <span className="text-accent drop-shadow-[0_0_18px_hsl(var(--accent)/0.35)]">
          Execution.
        </span>
      </span>
      <span className="mt-2 block">
        <span className="text-text">Creative</span>{' '}
        <span className="text-accent2 drop-shadow-[0_0_18px_hsl(var(--accent2)/0.35)]">
          Direction.
        </span>
      </span>
    </h1>
  )
}

export default function App() {
  const { mode, setMode } = useMode()
  const navItems: NavItem[] = useMemo(
    () => [
      { id: 'hero', label: 'Hero' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'lab', label: 'Passion Lab' },
      { id: 'contact', label: 'Contact' },
    ],
    [],
  )

  const activeId = useActiveSection(navItems.map((n) => n.id))
  const runningScroll = useRef<ReturnType<typeof animate> | null>(null)

  const projects: ProjectCard[] = useMemo(
    () => [
      {
        title: 'Gear Study',
        subtitle: 'CAD logic → hero render',
        wireSrc: assets.gear.gearTop,
        finalSrc: assets.gear.gearOne,
        tags: ['Hard-surface', 'Lighting', 'Detail'],
        span: 'col-span-12 md:col-span-7 md:row-span-2 min-h-[360px]',
      },
      {
        title: 'Penguin Character',
        subtitle: 'Topology → personality',
        wireSrc: assets.penguin.penguinWire,
        finalSrc: assets.penguin.penguinFinal,
        tags: ['Character', 'Look-dev', 'Silhouette'],
        span: 'col-span-12 md:col-span-5 min-h-[220px]',
      },
      {
        title: 'Rig / Mechanism',
        subtitle: 'Engineering constraints → motion-ready',
        wireSrc: assets.c3.c3Rig,
        finalSrc: assets.c3.c3_26,
        tags: ['Rig', 'Robotics mindset', 'Iteration'],
        span: 'col-span-12 md:col-span-5 min-h-[240px]',
      },
      {
        title: 'Product Frames',
        subtitle: 'Wireframe → finish',
        wireSrc: assets.sc.scd,
        finalSrc: assets.sc.sce,
        tags: ['Compositing', 'Shading', 'Mood'],
        span: 'col-span-12 md:col-span-7 min-h-[260px]',
      },
      {
        title: 'Prop Concept',
        subtitle: 'Structure → cinema',
        wireSrc: assets.gun.gunA,
        finalSrc: assets.gun.gunD,
        tags: ['Modeling', 'Material', 'Story'],
        span: 'col-span-12 md:col-span-6 min-h-[260px]',
      },
      {
        title: 'Alt Angles',
        subtitle: 'Systems view → options',
        wireSrc: assets.gear.gearSide,
        finalSrc: assets.gear.gearBottom,
        tags: ['Angles', 'Coverage', 'Delivery'],
        span: 'col-span-12 md:col-span-6 min-h-[260px]',
      },
    ],
    [mode],
  )

  return (
    <div className="relative min-h-screen">
      <CursorCircuit mode={mode} />
      <div
        className={`pointer-events-none fixed inset-0 z-0 opacity-90 ${
          mode === 'engineering' ? 'bg-grid' : ''
        }`}
      />

      <header className="fixed left-0 right-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl border border-line/60 bg-panel/60 shadow-neon" />
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight">Rahuldev Nair</p>
              <p className="text-[11px] text-muted">Electrical & Robotics Engineer</p>
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <RoboticNav
              items={navItems}
              activeId={activeId}
              onSelect={(id) => {
                const el = document.getElementById(id)
                if (!el) return
                runningScroll.current?.stop()
                runningScroll.current = springScrollTo(el)
              }}
            />
            <a
              href={assets.resumePdf}
              className="rounded-full border border-line/60 bg-panel/50 px-4 py-2 text-xs text-muted backdrop-blur transition hover:border-accent/60 hover:text-text"
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
            <ModeSwitch
              mode={mode}
              onToggle={() =>
                setMode((m: SiteMode) => (m === 'engineering' ? 'creative' : 'engineering'))
              }
            />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <a
              href={assets.resumePdf}
              className="rounded-full border border-line/60 bg-panel/50 px-3 py-2 text-xs text-muted backdrop-blur transition hover:border-accent/60 hover:text-text"
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
            <ModeSwitch
              mode={mode}
              onToggle={() =>
                setMode((m: SiteMode) => (m === 'engineering' ? 'creative' : 'engineering'))
              }
            />
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section id="hero" className="relative min-h-screen">
          <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 pt-28 md:grid-cols-12">
            <div className="md:col-span-5">
                  <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
                    Systems <br />
                    Modeling.<br />
                    <span className="text-accent italic opacity-90">Embedded <br />Control.</span>
                  </h1>
                  <p className="text-line text-lg md:text-xl font-mono leading-relaxed mb-12 max-w-xl bg-bg/50 backdrop-blur-sm p-4 rounded-xl border border-line/50">
                    An Electrical Engineer specializing in Automation, Control Systems, and Robotics. I combine deep MATLAB/Simulink simulation expertise with real-world hardware implementation to optimize complex power systems.
                  </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('projects')
                    if (!el) return
                    runningScroll.current?.stop()
                    runningScroll.current = springScrollTo(el)
                  }}
                  className="rounded-full border border-accent/50 bg-accent/15 px-5 py-3 text-sm shadow-neon transition hover:bg-accent/20"
                >
                  Enter the Lab
                </button>
                <a
                  href="#contact"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    e.preventDefault()
                    const el = document.getElementById('contact')
                    if (!el) return
                    runningScroll.current?.stop()
                    runningScroll.current = springScrollTo(el)
                  }}
                  className="rounded-full border border-line/60 bg-panel/40 px-5 py-3 text-sm text-muted backdrop-blur transition hover:border-accent/60 hover:text-text"
                >
                  Ping me
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3">
                {[
                  { k: 'Art Direction', v: 'Pipeline logic' },
                  { k: 'Creative', v: 'Gallery-grade craft' },
                  { k: 'Leadership', v: 'Calm under pressure' },
                  { k: 'Delivery', v: 'Iterate → ship' },
                ].map((m) => (
                  <div
                    key={m.k}
                    className="rounded-2xl border border-line/60 bg-panel/40 p-4 backdrop-blur"
                  >
                    <p className="text-xs text-muted">{m.k}</p>
                    <p className="mt-2 text-sm">{m.v}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 md:flex md:justify-center">
              <div className="relative flex justify-center">
                <HeroGallery3D mode={mode} />
                <motion.div
                  className="pointer-events-none absolute -bottom-6 left-1/2 w-[520px] -translate-x-1/2 rounded-full bg-accent/10 blur-2xl"
                  animate={{ opacity: [0.35, 0.65, 0.35] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center">
            <motion.div
              className="flex items-center gap-3 text-xs text-muted"
              animate={{ y: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>Move your cursor. Feel the system respond.</span>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="relative border-t border-line/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionTitle
              kicker="Bento Grid / hover transforms"
              title="Projects: logic-first builds with gallery finish"
              subtitle="Hover any tile to switch from technical wireframe/CAD views into finished, vibrant work."
            />
            <div className="mt-10">
              <ProjectBento projects={projects} />
            </div>
          </div>
        </section>

        <section id="experience" className="relative border-t border-line/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionTitle
              kicker="Career Timeline"
              title="Creative vision, engineered into output"
              subtitle="I apply technical rigor to creative direction—ensuring complex 3D productions scale reliably without losing their visual spark."
            />

            <div className="mt-10">
              <ResumeTimeline />
            </div>
          </div>
        </section>

        <section id="lab" className="relative border-t border-line/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionTitle
              kicker="Passion Lab"
              title="A gallery of experiments"
              subtitle="Explorations in form, light, and materials—built like a lab, presented like a gallery."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-12">
              {[
                assets.c3.c3_23,
                assets.c3.c3_24,
                assets.c3.c3Rig2,
                assets.penguin.penguinSide,
                assets.penguin.penguinFinal2,
                assets.gear.gearBottom,
                assets.gun.gunB,
                assets.gun.gunC,
                assets.sc.sc,
                assets.sc.scied,
              ].map((src, idx) => (
                <motion.div
                  key={src}
                  className={`group relative overflow-hidden rounded-2xl border border-line/60 bg-panel/40 backdrop-blur ${
                    idx % 6 === 0
                      ? 'md:col-span-7 md:row-span-2 min-h-[360px]'
                      : idx % 6 === 1
                        ? 'md:col-span-5 min-h-[220px]'
                        : 'md:col-span-4 min-h-[220px]'
                  }`}
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_hsl(var(--accent)/0.08)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative border-t border-line/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionTitle
              kicker="Contact"
              title="Terminal-style handshake"
              subtitle="Send a mission brief. I’ll reply with a plan."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <TerminalContact email={CONTACT_EMAIL} />
              </div>
              <div className="rounded-2xl border border-line/60 bg-panel/50 p-6 backdrop-blur md:col-span-5">
                <p className="text-xs text-muted">Quick links</p>
                <div className="mt-4 grid gap-3">
                  <a
                    href={assets.resumePdf}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-line/60 bg-bg/35 px-4 py-3 text-sm text-muted transition hover:border-accent/60 hover:text-text"
                  >
                    Open resume (PDF)
                  </a>
                  <a
                    href="#projects"
                    onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                      e.preventDefault()
                      const el = document.getElementById('projects')
                      if (!el) return
                      runningScroll.current?.stop()
                      runningScroll.current = springScrollTo(el)
                    }}
                    className="rounded-xl border border-line/60 bg-bg/35 px-4 py-3 text-sm text-muted transition hover:border-accent/60 hover:text-text"
                  >
                    Browse projects
                  </a>
                </div>
                <div className="mt-8 rounded-xl border border-line/60 bg-bg/35 p-4">
                  <p className="text-xs text-muted">Portrait</p>
                  <div className="mt-3 overflow-hidden rounded-xl border border-line/60">
                    <img
                      src={assets.portrait}
                      alt=""
                      className="h-56 w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <p className="mt-6 text-xs text-muted">
                  Update {CONTACT_EMAIL} inside src/App.tsx when you’re ready to go live.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-line/40">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-10 text-xs text-muted">
            <span>© {new Date().getFullYear()} Rahuldev Nair</span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>Built with React • Tailwind • Framer Motion • R3F</span>
            </span>
          </div>
        </footer>
      </main>
    </div>
  )
}
