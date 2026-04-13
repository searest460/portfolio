import { motion } from 'framer-motion'

export type NavItem = { id: string; label: string }

export function RoboticNav({
  items,
  activeId,
  onSelect,
}: {
  items: NavItem[]
  activeId: string
  onSelect: (id: string) => void
}) {
  return (
    <nav className="relative flex items-center gap-1 rounded-full border border-line/60 bg-panel/50 p-1 backdrop-blur">
      {items.map((item) => {
        const isActive = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className="relative rounded-full px-3 py-2 text-xs text-muted transition hover:text-text"
          >
            {isActive ? (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-accent/15 shadow-[inset_0_0_0_1px_hsl(var(--accent)/0.35)]"
                transition={{ type: 'spring', stiffness: 600, damping: 40 }}
              />
            ) : null}
            <span className="relative">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

