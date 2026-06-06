'use client'

import { motion } from 'framer-motion'
import { BookOpen, FileText, Home, Settings, TrendingUp } from 'lucide-react'

const navItems = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: BookOpen, label: 'Courses' },
  { icon: FileText, label: 'Assignments' },
  { icon: TrendingUp, label: 'Progress' },
]

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="hidden h-fit rounded-lg border border-white/10 bg-stone-950/70 shadow-2xl shadow-black/30 backdrop-blur lg:sticky lg:top-8 lg:flex lg:flex-col"
    >
      <header className="border-b border-white/10 px-5 py-5">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
          Navigation
        </p>
        <h2 className="mt-1 text-sm font-semibold text-stone-100">
          Learning Platform
        </h2>
      </header>

      <nav className="flex flex-1 flex-col gap-2 px-3 py-4" aria-label="Main">
        {navItems.map(({ icon: Icon, label, active }, index) => (
          <motion.button
            key={label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * (index + 1), duration: 0.35 }}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            className={`flex h-11 items-center gap-3 rounded-lg border px-3 text-sm font-medium transition ${
              active
                ? 'border-cyan-300/35 bg-cyan-300/10 text-cyan-100 shadow-lg shadow-cyan-950/30'
                : 'border-transparent text-stone-400 hover:border-white/10 hover:bg-white/[0.04] hover:text-stone-100'
            }`}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span>{label}</span>
          </motion.button>
        ))}

        <div className="mt-4 border-t border-white/10 pt-4">
          <motion.button
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            className="flex h-11 w-full items-center gap-3 rounded-lg border border-transparent px-3 text-sm font-medium text-stone-400 transition hover:border-white/10 hover:bg-white/[0.04] hover:text-stone-100"
          >
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </motion.button>
        </div>
      </nav>

      <footer className="flex items-center gap-3 border-t border-white/10 px-4 py-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-300 to-sky-400 text-xs font-bold text-stone-950">
          M
        </div>
        <div>
          <p className="text-sm font-medium text-stone-100">Meghu</p>
          <p className="text-xs text-stone-500">Comp. Engg.</p>
        </div>
      </footer>
    </motion.aside>
  )
}
