import { motion } from 'framer-motion'

export type SiteMode = 'engineering' | 'creative'

export function ModeSwitch({
  mode,
  onToggle,
}: {
  mode: SiteMode
  onToggle: () => void
}) {
  const isCreative = mode === 'creative'

  return (
    <button
      type="button"
      onClick={onToggle}
      className="group relative flex items-center gap-3 rounded-full border border-line/60 bg-panel/60 px-3 py-2 backdrop-blur transition hover:border-accent/60"
      aria-label="Toggle between Engineering Mode and Creative Mode"
    >
      <span className="text-xs text-muted">
        {isCreative ? 'Creative Mode' : 'Engineering Mode'}
      </span>
      <span className="relative h-6 w-14 rounded-full bg-bg/60 shadow-[inset_0_0_0_1px_hsl(var(--line)/0.55)]">
        <motion.span
          className="absolute top-1/2 h-5 w-7 -translate-y-1/2 rounded-full bg-text/90 shadow-neon"
          animate={{ x: isCreative ? 28 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        />
        <motion.span
          className="absolute left-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent"
          animate={{ opacity: isCreative ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        />
        <motion.span
          className="absolute right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent2"
          animate={{ opacity: isCreative ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
      </span>
    </button>
  )
}

