'use client'

import { motion } from 'framer-motion'
import { Flame, Sparkles } from 'lucide-react'

export default function WelcomeCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="relative min-h-[260px] overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(9,12,16,0.94),rgba(2,6,12,0.98))] p-6 shadow-2xl shadow-black/30 md:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(34,211,238,0.16),transparent_18rem)]" />

      <div className="relative flex h-full border border-cyan-400 min-h-[210px] flex-col justify-between">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-3 flex items-center gap-2 text-cyan-300"
          >
            <Sparkles className="h-5 w-5" />
            <span className="text-xs font-medium uppercase tracking-[0.22em]">
              🎊 Welcome back
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-4xl font-semibold text-stone-50 md:text-5xl"
          >
            Leophile 💫
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-4 max-w-2xl text-sm leading-6 text-stone-300 md:text-base"
          >
            Keep your learning rhythm steady. Review your current courses,
            track progress, and protect the streak you have already built.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-6 flex w-fit items-center gap-2 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-amber-200"
        >
          <Flame className="h-4 w-4" />
          <span className="text-sm font-semibold">12 day streak</span>
        </motion.div>
      </div>
    </motion.article>
  )
}
