import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

function encode(value: string) {
  return encodeURIComponent(value)
}

export function TerminalContact({ email }: { email: string }) {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [message, setMessage] = useState('')

  const mailto = useMemo(() => {
    const subject = `Portfolio ping from ${name || 'someone'}`
    const body = [
      `Name: ${name || '-'}`,
      `Email: ${from || '-'}`,
      '',
      message || '',
    ].join('\n')
    return `mailto:${email}?subject=${encode(subject)}&body=${encode(body)}`
  }, [email, from, message, name])

  return (
    <div className="rounded-2xl border border-line/60 bg-panel/50 p-5 backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="h-2 w-2 rounded-full bg-accent2" />
          <span className="h-2 w-2 rounded-full bg-muted/40" />
        </div>
        <p className="text-xs text-muted">/contact/terminal</p>
      </div>

      <div className="mt-4 space-y-4 font-mono">
        <p className="text-sm text-muted">
          <span className="text-accent">sys@lab</span>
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
          onSubmit={(e: any) => {
            e.preventDefault()
            window.location.href = mailto
          }}
          className="space-y-3"
        >
          <div className="grid gap-3 md:grid-cols-2">
            <label className="grid gap-1 text-xs text-muted">
              Name
              <input
                value={name}
                onChange={(e: any) => setName(e.target.value)}
                className="rounded-lg border border-line/60 bg-bg/40 px-3 py-2 text-sm text-text outline-none ring-0 transition focus:border-accent/70"
                placeholder="Rahuldev"
              />
            </label>
            <label className="grid gap-1 text-xs text-muted">
              Email
              <input
                value={from}
                onChange={(e: any) => setFrom(e.target.value)}
                className="rounded-lg border border-line/60 bg-bg/40 px-3 py-2 text-sm text-text outline-none ring-0 transition focus:border-accent/70"
                placeholder="you@domain.com"
              />
            </label>
          </div>
          <label className="grid gap-1 text-xs text-muted">
            Message
            <textarea
              value={message}
              onChange={(e: any) => setMessage(e.target.value)}
              className="min-h-32 resize-y rounded-lg border border-line/60 bg-bg/40 px-3 py-2 text-sm text-text outline-none ring-0 transition focus:border-accent/70"
              placeholder="Describe the mission. I’ll calibrate the plan."
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="rounded-full border border-accent/50 bg-accent/15 px-4 py-2 text-sm text-text shadow-neon transition hover:bg-accent/20"
            >
              Send via mailto
            </button>
            <a
              className="text-xs text-muted underline decoration-line/70 underline-offset-4 transition hover:text-text"
              href={`mailto:${email}`}
            >
              {email}
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
