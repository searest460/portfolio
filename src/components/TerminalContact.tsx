import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

function encode(value: string) {
  return encodeURIComponent(value)
}

export function TerminalContact({
  email,
  phone,
  linkedinUrl,
  resumeHref,
}: {
  email: string
  phone: string
  linkedinUrl: string
  resumeHref: string
}) {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [message, setMessage] = useState('')

  const prompts = [
    'Creative role inquiry',
    'Portfolio collaboration',
    'Technical storytelling project',
    '3D visualization opportunity',
  ]

  const mailto = useMemo(() => {
    const subject = `Portfolio ping from ${name || 'someone'}`
    const body = [`Name: ${name || '-'}`, `Email: ${from || '-'}`, '', message || ''].join('\n')
    return `mailto:${email}?subject=${encode(subject)}&body=${encode(body)}`
  }, [email, from, message, name])

  return (
    <div className="glass-panel overflow-hidden rounded-[32px]">
      <div className="flex items-center justify-between gap-3 border-b border-line/60 px-5 py-4 md:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent2" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">/contact/terminal</p>
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[1.08fr_0.92fr] md:p-6">
        <div className="space-y-5 font-mono">
          <p className="text-sm text-muted">
            <span className="text-accent">sys@portfolio</span>
            <span className="text-muted">:</span>
            <span className="text-accent2">~</span>
            <span className="text-muted">$</span> compose_message
            <motion.span
              className="ml-1 inline-block h-4 w-2 bg-accent align-[-2px]"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              window.location.href = mailto
            }}
            className="space-y-4"
          >
            <div className="grid gap-3 md:grid-cols-2">
              <label className="grid gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
                Name
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="rounded-[18px] border border-line/60 bg-bg/55 px-4 py-3 text-sm text-text outline-none transition focus:border-accent/70"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
                Email
                <input
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  className="rounded-[18px] border border-line/60 bg-bg/55 px-4 py-3 text-sm text-text outline-none transition focus:border-accent/70"
                  placeholder="you@domain.com"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() =>
                    setMessage((current) => (current ? `${current}\n${prompt}` : `${prompt}\n`))
                  }
                  className="micro-pill transition hover:border-accent/50 hover:text-text"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <label className="grid gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
              Message
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="min-h-40 resize-y rounded-[20px] border border-line/60 bg-bg/55 px-4 py-3 text-sm leading-7 text-text outline-none transition focus:border-accent/70"
                placeholder="Describe the brief, role, or collaboration."
              />
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="rounded-full border border-accent/50 bg-accent/12 px-5 py-3 text-sm uppercase tracking-[0.16em] text-text transition hover:bg-accent/18"
              >
                Send via mailto
              </button>
              <a
                className="text-xs uppercase tracking-[0.16em] text-muted underline decoration-line/70 underline-offset-4 transition hover:text-text"
                href={`mailto:${email}`}
              >
                {email}
              </a>
            </div>
          </form>
        </div>

        <div className="space-y-4">
          <div className="rounded-[24px] border border-line/60 bg-bg/35 p-5">
            <p className="section-label">Direct contact</p>
            <div className="mt-5 grid gap-3 text-sm text-muted">
              <a href={`mailto:${email}`} className="transition hover:text-text">
                {email}
              </a>
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="transition hover:text-text">
                {phone}
              </a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer" className="transition hover:text-text">
                linkedin.com/in/rahuldevnair
              </a>
            </div>
          </div>

          <div className="rounded-[24px] border border-line/60 bg-bg/35 p-5">
            <p className="section-label">Useful links</p>
            <div className="mt-5 grid gap-3 text-sm">
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="rounded-[18px] border border-line/60 px-4 py-3 text-muted transition hover:border-accent/50 hover:text-text"
              >
                Open resume PDF
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-[18px] border border-line/60 px-4 py-3 text-muted transition hover:border-accent/50 hover:text-text"
              >
                View LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
