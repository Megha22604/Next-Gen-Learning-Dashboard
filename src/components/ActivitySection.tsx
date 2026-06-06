'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Eye, EyeOff, Gauge, Star, Zap } from 'lucide-react'

const activities = [
  {
    icon: CheckCircle2,
    label: 'Completed React Module',
    color: 'text-cyan-300',
  },
  {
    icon: Zap,
    label: 'Started Next.js Course',
    color: 'text-amber-300',
  },
  {
    icon: Star,
    label: 'Finished Tailwind Lesson',
    color: 'text-blue-300',
  },
]

export default function ActivitySection() {
  const [showActivities, setShowActivities] = useState(true)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut', delay: 0.08 }}
      className="rounded-lg border border-cyan-400 bg-stone-950/70 p-5 shadow-2xl shadow-black/25 backdrop-blur"
    >
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
            Activity
          </p>
          <h3 className="mt-1 text-lg font-semibold text-stone-100">
            Learning rhythm
          </h3>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowActivities((current) => !current)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-stone-400 transition hover:border-cyan-300/30 hover:text-cyan-300"
          title={showActivities ? 'Hide activities' : 'Show activities'}
        >
          {showActivities ? (
            <Eye className="h-4 w-4" />
          ) : (
            <EyeOff className="h-4 w-4" />
          )}
        </motion.button>
      </header>

      <div className="mt-5 rounded-lg border border-cyan-300/15 bg-cyan-300/[0.04] p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-stone-400">Weekly focus</p>
            <p className="mt-1 text-3xl font-semibold text-stone-50">78%</p>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
            <Gauge className="h-6 w-6" />
          </span>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '78%' }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.25 }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-400"
          />
        </div>
      </div>

      <div className="mt-5">
        <AnimatePresence mode="wait">
          {showActivities ? (
            <motion.ul
              key="activities"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-2 overflow-hidden"
            >
              {activities.map(({ icon: Icon, label, color }, index) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * index + 0.2 }}
                  className="flex min-h-11 items-center gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-3 text-sm text-stone-300"
                >
                  <Icon className={`h-4 w-4 ${color}`} />
                  <span>{label}</span>
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <motion.p
              key="hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-lg border border-white/5 bg-white/[0.03] py-4 text-center text-sm text-stone-500"
            >
              Activities hidden
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  )
}
