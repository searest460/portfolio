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
    <nav className="relative flex items-center gap-1 rounded-full border border-line/70 bg-panel/70 p-1.5 backdrop-blur-xl">
      {items.map((item) => {
        const isActive = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className="relative rounded-full px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-muted transition hover:text-text"
          >
            {isActive ? (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,rgba(87,214,255,0.18),rgba(255,159,87,0.18))] shadow-[inset_0_0_0_1px_hsl(var(--accent)/0.35)]"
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
